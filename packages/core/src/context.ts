// context.md: el archivo que Valeria (Claude) lee una y otra vez en lugar de re-transcribir (ADR 0003).
import type { Range, Word } from './edl.ts';

export const FILLERS = ['e', 'eh', 'em', 'mm', 'mmm', 'este', 'osea', 'o sea', 'bueno', 'pues', 'ehm', 'uh', 'um', 'like'];

export const fmt = (ms: number) => {
  const t = Math.max(0, Math.round(ms));
  const h = Math.floor(t / 3_600_000), m = Math.floor((t % 3_600_000) / 60_000), s = Math.floor((t % 60_000) / 1000), x = t % 1000;
  const p = (n: number, w = 2) => String(n).padStart(w, '0');
  return `${h ? p(h) + ':' : ''}${p(m)}:${p(s)}.${p(x, 3)}`;
};

const norm = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').trim();

/** Frases: corta en puntuación final, pausas largas o 14 palabras. */
export function toSentences(words: Word[], pauseMs = 700, maxWords = 14): { startMs: number; endMs: number; text: string }[] {
  const out: { startMs: number; endMs: number; text: string }[] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (!cur.length) return;
    out.push({ startMs: cur[0].startMs, endMs: cur[cur.length - 1].endMs, text: cur.map((w) => w.text.trim()).join(' ').replace(/\s+([,.!?;:])/g, '$1') });
    cur = [];
  };
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (cur.length && w.startMs - cur[cur.length - 1].endMs > pauseMs) flush();
    cur.push(w);
    if (/[.!?…]$/.test(w.text.trim()) || cur.length >= maxWords) flush();
  }
  flush();
  return out;
}

export function findFillers(words: Word[]): (Range & { text: string })[] {
  return words.filter((w) => FILLERS.includes(norm(w.text))).map((w) => ({ startMs: w.startMs, endMs: w.endMs, text: w.text.trim() }));
}

/** Cambia el pedido del usuario en un context.md ya escrito (al aceptar la Idea), sin tocar la transcripción. */
export const withPrompt = (md: string, prompt: string) =>
  md.replace(/(## Pedido del usuario\n)[\s\S]*?(\n\n## Transcripción)/, (_m, a: string, b: string) => `${a}${prompt.trim() || '(sin indicaciones)'}${b}`);

export function buildContext(i: {
  title: string; prompt: string; platform: string; language: string;
  durationMs: number; width: number; height: number; fps: number;
  words: Word[]; silences: Range[];
}): string {
  const sentences = toSentences(i.words);
  const fillers = findFillers(i.words);
  const silentMs = i.silences.reduce((t, s) => t + s.endMs - s.startMs, 0);
  return [
    `# ${i.title}`,
    '',
    `- duración: ${fmt(i.durationMs)} · ${i.width}×${i.height} · ${i.fps} fps`,
    `- idioma: ${i.language} · palabras: ${i.words.length}`,
    `- plataforma destino: ${i.platform}`,
    `- tiempos en mm:ss.mmm del video ORIGINAL; transcript.json tiene cada palabra en ms`,
    '',
    '## Pedido del usuario',
    i.prompt.trim() || '(sin indicaciones)',
    '',
    '## Transcripción',
    ...sentences.map((s) => `[${fmt(s.startMs)}–${fmt(s.endMs)}] ${s.text}`),
    '',
    `## Silencios (${i.silences.length} · ${(silentMs / 1000).toFixed(1)} s)`,
    ...i.silences.map((s) => `[${fmt(s.startMs)}–${fmt(s.endMs)}] ${((s.endMs - s.startMs) / 1000).toFixed(1)} s`),
    '',
    `## Posibles muletillas (${fillers.length})`,
    ...fillers.map((f) => `[${fmt(f.startMs)}–${fmt(f.endMs)}] "${f.text}"`),
    '',
  ].join('\n');
}
