import 'server-only';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { parseEdl, type Edl, type Word } from '@valeria/core/edl';
import { getProject, projectDir } from '@valeria/core';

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
    hasOutput: existsSync(path.join(dir, 'output.mp4')), hasProposal: existsSync(path.join(dir, 'edl.prev.json')),
  };
}

export function requireProject(id: string) {
  if (!validId(id)) return null;
  return getProject(id) ?? null;
}
