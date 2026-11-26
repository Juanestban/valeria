// Prueba de humo sin LLM: prepare (whisper + silencios + context.md) → EDL base → render.
// Uso: pnpm --filter @valeria/worker smoke <video.mp4> [--keep]  (sin --keep borra el proyecto al terminar)
import { copyFile, mkdir } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { createProject, deleteProject, getDb, projectDir } from '@valeria/core';
import { prepare } from '../src/prepare.ts';
import { ensureBaseEdl } from '../src/agent.ts';
import { render } from '../src/render.ts';

const input = process.argv[2];
if (!input) throw new Error('Falta la ruta del video');
const id = `smoke-${randomUUID().slice(0, 8)}`;
await mkdir(projectDir(id), { recursive: true });
try {
  await copyFile(path.resolve(input), path.join(projectDir(id), 'source.mp4'));
  createProject({ id, title: 'Smoke', platform: 'shorts', prompt: 'prueba', options: {}, sourceFile: 'source.mp4' });
  await prepare(id);
  getDb().prepare("DELETE FROM jobs WHERE project_id=? AND kind='plan'").run(id); // sin LLM en la prueba
  const edl = await ensureBaseEdl(id);
  console.log('keep', edl.keep);
  await render(id);
  console.log('OK', projectDir(id));
} finally {
  if (!process.argv.includes('--keep')) deleteProject(id); // también si falló: no dejar proyectos a medias
}
