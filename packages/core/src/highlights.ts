// Highlight Shorts: lógica pura (sin LLM ni ffmpeg) para validar y preparar los momentos que propone Claude.
import type { Word } from './edl.ts';

export const CLIP_MIN_MS = 10_000;
export const CLIP_MAX_MS = 90_000;
export const MAX_CLIPS = 12;

export interface RawClip { startMs: number; endMs: number; score: number; hook: string; why?: string; caption?: string }
export type ValidClip = Required<RawClip>;

/** Primer objeto/arreglo JSON de un texto de modelo (tolera ```json y texto alrededor). */
export function extractJson(text: string): unknown {
  const start = text.search(/[[{]/);
  const end = Math.max(text.lastIndexOf(']'), text.lastIndexOf('}'));
  if (start < 0 || end < start) throw new Error('la respuesta no trae JSON');
  return JSON.parse(text.slice(start, end + 1));
}

const clean = (s: unknown, max: number) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

/**
 * Valida lo que propuso el modelo y lo ajusta a bordes de palabra (nunca corta una palabra a la mitad).
 * Descarta duraciones fuera de [10 s, 90 s] y solapes (gana el de mayor puntaje). Devuelve por puntaje.
 */
export function snapClips(raw: unknown, words: Word[], durationMs: number): ValidClip[] {
  const list = (Array.isArray(raw) ? raw : (raw as { clips?: unknown })?.clips) as RawClip[] | undefined;
  if (!Array.isArray(list)) throw new Error('se esperaba una lista de momentos');
  const out: ValidClip[] = [];
  const cands = list
    .filter((c) => c && Number.isFinite(c.startMs) && Number.isFinite(c.endMs))
    .map((c) => ({ ...c, score: Math.max(0, Math.min(100, Math.round(Number(c.score) || 0))) }))
    .sort((a, b) => b.score - a.score);
  for (const c of cands) {
    // Arranca en la primera palabra que empieza dentro del rango (con 300 ms de tolerancia) y termina en la última.
    const inside = words.filter((w) => w.startMs >= c.startMs - 300 && w.endMs <= c.endMs + 300);
    if (!inside.length) continue;
    const startMs = Math.max(0, inside[0].startMs - 150);
    const endMs = Math.min(durationMs, inside[inside.length - 1].endMs + 250);
    const len = endMs - startMs;
    if (len < CLIP_MIN_MS || len > CLIP_MAX_MS) continue;
    if (out.some((o) => startMs < o.endMs && endMs > o.startMs)) continue;
    const hook = clean(c.hook, 80);
    if (!hook) continue;
    out.push({ startMs, endMs, score: c.score, hook, why: clean(c.why, 160), caption: clean(c.caption, 40) });
    if (out.length >= MAX_CLIPS) break;
  }
  return out;
}

/** Palabras de [startMs, endMs) con tiempos relativos al inicio del recorte: el transcript.json del short. */
export const sliceWords = (words: Word[], startMs: number, endMs: number): Word[] =>
  words.filter((w) => w.startMs >= startMs && w.endMs <= endMs)
    .map((w) => ({ text: w.text, startMs: w.startMs - startMs, endMs: w.endMs - startMs }));

/** RMS en dB por segundo (salida de ffmpeg astats + ametadata=print). -100 para silencio digital. */
export function parseEnergy(stderrOrStdout: string): number[] {
  const out: number[] = [];
  for (const m of stderrOrStdout.matchAll(/lavfi\.astats\.Overall\.RMS_level=(-?[\d.]+|-inf)/g)) out.push(m[1] === '-inf' ? -100 : Number(m[1]));
  return out;
}

/** Los n segundos con más energía, separados al menos `gapS` entre sí: pistas para el modelo. */
export function energyPeaks(db: number[], n = 20, gapS = 30): { atS: number; db: number }[] {
  const order = db.map((v, i) => ({ atS: i, db: v })).sort((a, b) => b.db - a.db);
  const picked: { atS: number; db: number }[] = [];
  for (const p of order) {
    if (picked.length >= n) break;
    if (picked.every((q) => Math.abs(q.atS - p.atS) >= gapS)) picked.push(p);
  }
  return picked.sort((a, b) => a.atS - b.atS);
}

/** Reduce la energía a `buckets` barras 0..1 para dibujar la línea de tiempo. */
export function energyBars(db: number[], buckets = 96): number[] {
  if (!db.length) return [];
  const size = db.length / buckets;
  const avg = Array.from({ length: Math.min(buckets, db.length) }, (_, i) => {
    const part = db.slice(Math.floor(i * size), Math.max(Math.floor(i * size) + 1, Math.floor((i + 1) * size)));
    return part.reduce((a, b) => a + b, 0) / part.length;
  });
  const lo = Math.min(...avg), hi = Math.max(...avg);
  return avg.map((v) => (hi > lo ? Number(((v - lo) / (hi - lo)).toFixed(3)) : 0));
}
