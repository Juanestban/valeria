// EDL: el plan de edición que escribe Fable y que Remotion ejecuta (ADR 0002).
// Todos los tiempos en milisegundos del video ORIGINAL salvo que se diga lo contrario.

export type Platform = 'shorts' | 'reels' | 'tiktok';
export type CaptionPreset = 'pop' | 'frase' | 'clasico' | 'karaoke';
export type TransitionKind = 'punch' | 'flash' | 'whip' | 'fade';
export const TRANSITIONS: TransitionKind[] = ['punch', 'flash', 'whip', 'fade'];
export type Look = 'none' | 'film' | 'teal-orange' | 'vintage' | 'bw';
export const LOOKS: Look[] = ['none', 'film', 'teal-orange', 'vintage', 'bw'];

export interface Range { startMs: number; endMs: number }

export interface Word { text: string; startMs: number; endMs: number }

export interface Edl {
  version: 1;
  platform: Platform;
  source: { file: string; durationMs: number; width: number; height: number; fps: number };
  keep: Range[];
  captions: {
    preset: CaptionPreset;
    size: number; // px a 1080 de ancho
    color: string;
    highlight: string;
    wordsPerPage: number;
  };
  zooms: { atMs: number; durationMs: number; scale: number }[];
  titles: { atMs: number; durationMs: number; text: string }[];
  /** Efecto de entrada al tramo keep[index] (index ≥ 1); no cambia la duración. */
  transitions: { index: number; kind: TransitionKind; durationMs: number }[];
  grade: { brightness: number; contrast: number; saturate: number; warmth: number; look?: Look; vignette?: number };
  /** Motion graphics de HyperFrames ya renderizados (WebM con alpha) en gfx-<name>.webm; fuente en gfx/<name>/index.html. */
  graphics?: { atMs: number; name: string; durationMs?: number }[];
  /** Tomas de apoyo generadas con IA (Muapi, ADR 0023) en broll-<name>.mp4; tapan el video a pantalla completa, el audio sigue. */
  broll?: { atMs: number; durationMs: number; name: string; prompt: string }[];
  /** Encuadre al recortar un video horizontal a 9:16: 0 = borde izquierdo, 0.5 = centro, 1 = borde derecho. */
  reframe?: { x: number; track?: { atMs: number; x: number }[] }; // track: encuadre por tiempo del original (cara detectada)
  /** Zona segura elegida por el usuario para este video; sin ella vale la de la plataforma. */
  safe?: Safe;
}

/** Márgenes de la zona segura en fracción de la altura (top/bottom) y del ancho (side, igual a cada lado: queda centrada). */
export interface Safe { top: number; bottom: number; side: number }

export const PLATFORMS: Record<Platform, { label: string; maxMs: number; safe: Safe }> = {
  // shortcut: zonas seguras aproximadas (fracción de la altura/ancho); medir contra la UI real de cada app.
  shorts: { label: 'YouTube Shorts', maxMs: 180_000, safe: { top: 0.07, bottom: 0.16, side: 0.05 } },
  reels: { label: 'Instagram Reels', maxMs: 180_000, safe: { top: 0.08, bottom: 0.18, side: 0.05 } },
  tiktok: { label: 'TikTok', maxMs: 600_000, safe: { top: 0.07, bottom: 0.18, side: 0.06 } },
};

export const SAFE_MAX = 0.4;
/** Cada toma generada cuesta créditos de Muapi: tope por video. */
export const BROLL_MAX = 3;
export const isSafe = (v: Safe) => (['top', 'bottom', 'side'] as const).every((k) => typeof v[k] === 'number' && v[k] >= 0 && v[k] <= SAFE_MAX);
export const safeOf = (e: Pick<Edl, 'platform' | 'safe'>): Safe => e.safe ?? PLATFORMS[e.platform].safe;

/** Lo que queda al quitar los silencios, con un margen para no cortar sílabas. */
export function keepFromSilences(durationMs: number, silences: Range[], padMs = 120, minKeepMs = 200): Range[] {
  const keep: Range[] = [];
  let cursor = 0;
  for (const s of [...silences].sort((a, b) => a.startMs - b.startMs)) {
    const end = Math.min(durationMs, s.startMs + padMs);
    if (end - cursor >= minKeepMs) keep.push({ startMs: cursor, endMs: end });
    cursor = Math.max(cursor, s.endMs - padMs);
  }
  if (durationMs - cursor >= minKeepMs) keep.push({ startMs: cursor, endMs: durationMs });
  return keep;
}

export const outputDurationMs = (keep: Range[]) => keep.reduce((t, r) => t + (r.endMs - r.startMs), 0);

/** Tiempo del original → tiempo del video editado; null si ese instante se cortó. */
export function toOutputMs(keep: Range[], sourceMs: number): number | null {
  let offset = 0;
  for (const r of keep) {
    if (sourceMs < r.startMs) return null;
    if (sourceMs < r.endMs) return offset + (sourceMs - r.startMs);
    offset += r.endMs - r.startMs;
  }
  return null;
}

/** Palabras que sobreviven a los cortes, con tiempos ya en el video editado. */
export function remapWords(keep: Range[], words: Word[]): Word[] {
  const out: Word[] = [];
  for (const w of words) {
    const start = toOutputMs(keep, w.startMs);
    if (start === null) continue;
    const end = toOutputMs(keep, Math.max(w.startMs, w.endMs - 1));
    out.push({ text: w.text, startMs: start, endMs: (end ?? start) + 1 });
  }
  return out;
}

/**
 * objectPosition x (0..1) que centra en 9:16 un punto `fx` (fracción del ancho) de un video w×h con object-fit: cover.
 * Con cover a 1080×1920 la ventana visible mide 1080 de un ancho escalado W; left = p·(W−1080).
 */
export function reframeFor(fx: number, w: number, h: number): number {
  const W = (w * 1920) / h;
  if (W <= 1080) return 0.5; // ya es vertical o más estrecho: no hay nada que mover
  return Math.min(1, Math.max(0, (fx * W - 540) / (W - 1080)));
}

/** Encuadre de un tramo que empieza en `atMs`: el punto del track más cercano en el tiempo, o el x general. */
export function reframeAt(r: NonNullable<Edl['reframe']>, atMs: number): number {
  let best = r.x, dist = Infinity;
  for (const p of r.track ?? []) if (Math.abs(p.atMs - atMs) < dist) { dist = Math.abs(p.atMs - atMs); best = p.x; }
  return best;
}

export function defaultEdl(source: Edl['source'], platform: Platform, keep: Range[]): Edl {
  return {
    version: 1,
    platform,
    source,
    keep,
    captions: { preset: 'pop', size: 78, color: '#FFFFFF', highlight: '#D4FF3F', wordsPerPage: 3 },
    zooms: [],
    titles: [],
    transitions: [],
    grade: { brightness: 1, contrast: 1, saturate: 1, warmth: 0 },
  };
}

/** Validación en la frontera: el EDL viene de un modelo, no confiar en su forma. */
export function parseEdl(json: unknown): Edl {
  const e = json as Edl;
  const fail = (m: string): never => { throw new Error(`EDL inválido: ${m}`); };
  if (!e || e.version !== 1) fail('version');
  if (!(e.platform in PLATFORMS)) fail('platform');
  if (!Array.isArray(e.keep) || e.keep.length === 0) fail('keep vacío');
  let last = -1;
  for (const r of e.keep) {
    if (!(Number.isFinite(r.startMs) && Number.isFinite(r.endMs) && r.endMs > r.startMs && r.startMs >= last)) fail(`rango ${JSON.stringify(r)}`);
    if (r.endMs > e.source.durationMs + 1) fail('rango fuera del video');
    last = r.endMs;
  }
  if (!['pop', 'frase', 'clasico', 'karaoke'].includes(e.captions?.preset)) fail('captions.preset');
  for (const k of ['zooms', 'titles'] as const) if (!Array.isArray(e[k])) fail(k);
  e.transitions ??= []; // EDL anteriores a la fase 2
  if (!Array.isArray(e.transitions)) fail('transitions');
  for (const t of e.transitions) {
    if (!(Number.isInteger(t.index) && t.index >= 1 && t.index < e.keep.length)) fail(`transitions.index ${t.index}`);
    if (!TRANSITIONS.includes(t.kind)) fail(`transitions.kind ${t.kind}`);
    if (!(t.durationMs > 0 && t.durationMs <= 1000)) fail('transitions.durationMs');
  }
  if (!e.grade) fail('grade');
  if (e.grade.look && !LOOKS.includes(e.grade.look)) fail(`grade.look ${e.grade.look}`);
  if (e.grade.vignette !== undefined && !(e.grade.vignette >= 0 && e.grade.vignette <= 1)) fail('grade.vignette');
  if (e.reframe && !(e.reframe.x >= 0 && e.reframe.x <= 1)) fail('reframe.x');
  for (const p of e.reframe?.track ?? []) if (!(p.x >= 0 && p.x <= 1 && Number.isFinite(p.atMs))) fail('reframe.track');
  for (const g of e.graphics ?? []) if (!(Number.isFinite(g.atMs) && /^[a-z0-9-]{1,40}$/.test(g.name))) fail(`graphics ${JSON.stringify(g)}`);
  for (const b of e.broll ?? []) {
    if (!(Number.isFinite(b.atMs) && /^[a-z0-9-]{1,40}$/.test(b.name) && b.durationMs >= 1000 && b.durationMs <= 5000 && typeof b.prompt === 'string' && b.prompt.trim() && b.prompt.length <= 600)) fail(`broll ${b.name}`);
  }
  if ((e.broll?.length ?? 0) > BROLL_MAX) fail(`máximo ${BROLL_MAX} tomas de apoyo`);
  if (e.safe && !isSafe(e.safe)) fail('safe');
  return e;
}

/** Resumen legible de lo que cambió entre dos EDL (para "Te propongo esto"). */
export function diffEdl(a: Edl, b: Edl): { sign: '+' | '-'; text: string }[] {
  const out: { sign: '+' | '-'; text: string }[] = [];
  for (const group of ['captions', 'grade'] as const) {
    for (const k of Object.keys(b[group]) as (keyof Edl[typeof group])[]) {
      if (a[group][k] !== b[group][k]) out.push({ sign: '-', text: `${group}.${String(k)}: ${a[group][k]}` }, { sign: '+', text: `${group}.${String(k)}: ${b[group][k]}` });
    }
  }
  const key = (r: object) => JSON.stringify(r);
  for (const list of ['keep', 'zooms', 'titles', 'transitions', 'graphics', 'broll'] as const) {
    const la = (a[list] ?? []) as object[], lb = (b[list] ?? []) as object[];
    const before = new Set(la.map(key)), after = new Set(lb.map(key));
    for (const r of la) if (!after.has(key(r))) out.push({ sign: '-', text: `${list}: ${key(r)}` });
    for (const r of lb) if (!before.has(key(r))) out.push({ sign: '+', text: `${list}: ${key(r)}` });
  }
  if ((a.reframe?.x ?? 0.5) !== (b.reframe?.x ?? 0.5)) {
    out.push({ sign: '-', text: `reframe.x: ${a.reframe?.x ?? 0.5}` }, { sign: '+', text: `reframe.x: ${b.reframe?.x ?? 0.5}` });
  }
  const da = outputDurationMs(a.keep), db = outputDurationMs(b.keep);
  if (da !== db) out.push({ sign: '-', text: `duración: ${(da / 1000).toFixed(1)} s` }, { sign: '+', text: `duración: ${(db / 1000).toFixed(1)} s` });
  return out;
}
