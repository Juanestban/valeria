// Muapi.ai: la API de modelos que usa Open Generative AI (Anil-matcha/Open-Generative-AI, MIT).
// Esquemas verificados en https://api.muapi.ai/openapi.json (2026-12-17): POST /api/v1/<modelo>, GET /api/v1/predictions/<id>/result.
import { writeFile } from 'node:fs/promises';

const BASE = 'https://api.muapi.ai/api/v1';
export const MUAPI_MODEL = process.env.MUAPI_VIDEO_MODEL ?? 'kling-v2.5-turbo-pro-t2v'; // acepta aspect_ratio 9:16 y duration 5|10
export const muapiKey = () => process.env.MUAPI_API_KEY?.trim() || null;

/** Estado de una predicción; la respuesta no tiene esquema publicado, así que se lee con tolerancia. */
export function readResult(j: Record<string, unknown>): { state: 'done' | 'failed' | 'running'; url?: string; error?: string } {
  const d = (j.data && typeof j.data === 'object' ? j.data : j) as Record<string, unknown>;
  const status = String(d.status ?? '').toLowerCase();
  const outputs = d.outputs as unknown[] | undefined;
  const url = (outputs?.[0] as string | undefined) ?? (d.url as string | undefined) ?? ((d.output as { url?: string } | undefined)?.url);
  if (/fail|error|cancel/.test(status)) return { state: 'failed', error: String(d.error ?? status) };
  if (url && (/complete|succe|done/.test(status) || !status)) return { state: 'done', url };
  return { state: 'running' };
}

/** Texto a video vertical de 5 s; descarga el MP4 en `out`. Lanza si no hay clave, si falla o si tarda más de 10 min. */
export async function generateBroll(prompt: string, out: string, onLog: (m: string) => void): Promise<void> {
  const key = muapiKey();
  if (!key) throw new Error('falta MUAPI_API_KEY en .env.local');
  const headers = { 'x-api-key': key, 'Content-Type': 'application/json' };
  const submit = await fetch(`${BASE}/${MUAPI_MODEL}`, { method: 'POST', headers, body: JSON.stringify({ prompt, aspect_ratio: '9:16', duration: 5 }) });
  const sj = await submit.json().catch(() => ({})) as Record<string, unknown>;
  if (!submit.ok) throw new Error(`Muapi ${submit.status}: ${String(sj.detail ?? sj.error ?? 'rechazado')}`.slice(0, 200));
  const id = String(sj.request_id ?? sj.id ?? (sj.data as Record<string, unknown> | undefined)?.request_id ?? '');
  if (!id) throw new Error('Muapi no devolvió request_id');
  onLog(`Muapi · ${MUAPI_MODEL} · ${id}`);
  const until = Date.now() + 10 * 60_000;
  while (Date.now() < until) {
    await new Promise((r) => setTimeout(r, 3000));
    const r = await fetch(`${BASE}/predictions/${id}/result`, { headers });
    if (!r.ok) continue; // 404 mientras la cola la registra
    const res = readResult(await r.json() as Record<string, unknown>);
    if (res.state === 'failed') throw new Error(`Muapi: ${res.error}`);
    if (res.state === 'done') {
      const v = await fetch(res.url!);
      if (!v.ok) throw new Error(`no pude descargar la toma (${v.status})`);
      await writeFile(out, Buffer.from(await v.arrayBuffer()));
      return;
    }
  }
  throw new Error('Muapi tardó más de 10 min');
}
