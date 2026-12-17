import 'server-only';
import { existsSync, readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { parseEdl, type Edl, type Word } from '@valeria/core/edl';
import { getClips, getProject, projectDir } from '@valeria/core';

const ID = /^[a-z0-9-]{4,64}$/;
export const validId = (id: string) => ID.test(id);

async function readJson<T>(file: string): Promise<T | null> {
  try { return JSON.parse(await readFile(file, 'utf8')) as T; } catch { return null; }
}

/** Todo lo que el editor necesita del disco para un proyecto. */
export async function loadProjectFiles(id: string) {
  const dir = projectDir(id);
  const rawEdl = await readJson<unknown>(path.join(dir, 'edl.json'));
  let edl: Edl | null = null;
  try { edl = rawEdl ? parseEdl(rawEdl) : null; } catch { edl = null; }
  const transcript = await readJson<{ language: string; words: Word[] }>(path.join(dir, 'transcript.json'));
  let context = '';
  try { context = await readFile(path.join(dir, 'context.md'), 'utf8'); } catch { /* aún no existe */ }
  return {
    edl, words: transcript?.words ?? [], language: transcript?.language ?? null, context,
    prevEdl: await readJson<Edl>(path.join(dir, 'edl.prev.json')),
    hasOutput: existsSync(path.join(dir, 'output.mp4')), hasProposal: existsSync(path.join(dir, 'edl.prev.json')),
  };
}

export function requireProject(id: string) {
  if (!validId(id)) return null;
  return getProject(id) ?? null;
}

export type ProjectState = 'editing' | 'rendering' | 'ready' | 'failed';

/** Estado resumido para tarjetas y filtros. */
export function summarize(stages: { name: string; status: string; progress: number; detail: string }[]) {
  const failed = stages.find((s) => s.status === 'error');
  const render = stages.find((s) => s.name === 'render');
  const current = failed ?? stages.find((s) => s.status === 'running') ?? stages.find((s) => s.status !== 'done') ?? stages[stages.length - 1];
  const state: ProjectState = failed ? 'failed' : render?.status === 'done' ? 'ready' : render?.status === 'running' ? 'rendering' : 'editing';
  return { state, current, renderProgress: render?.status === 'running' ? render.progress : null };
}

/** node:sqlite devuelve filas con prototipo nulo; React no las acepta como props de cliente. */
export const plain = <T,>(x: T): T => JSON.parse(JSON.stringify(x)) as T;

/** Video largo de Highlight Shorts: momentos propuestos y barras de energía (energy.json, si ya existe). */
export function sourceState(id: string) {
  let bars: number[] = [];
  try { bars = (JSON.parse(readFileSync(path.join(projectDir(id), 'energy.json'), 'utf8')) as { bars: number[] }).bars; } catch { /* aún no medido */ }
  return { clips: getClips(id), bars };
}
