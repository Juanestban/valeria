import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createProject, enqueue, log, projectDir, setStage } from '@valeria/core';
import { PLATFORMS, type Platform } from '@valeria/core/edl';

const EXT = new Set(['.mp4', '.mov', '.webm', '.m4v', '.mkv']);

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get('file');
  if (!(file instanceof File) || file.size === 0) return Response.json({ error: 'no-file' }, { status: 400 });
  const ext = path.extname(file.name).toLowerCase();
  if (!EXT.has(ext)) return Response.json({ error: 'bad-ext' }, { status: 400 });
  const platform = String(form.get('platform') ?? 'shorts') as Platform;
  if (!(platform in PLATFORMS)) return Response.json({ error: 'bad-platform' }, { status: 400 });
  let options: object = {};
  try { options = JSON.parse(String(form.get('options') ?? '{}')); } catch { return Response.json({ error: 'bad-options' }, { status: 400 }); }

  const id = randomUUID().slice(0, 12);
  const dir = projectDir(id);
  await mkdir(dir, { recursive: true });
  const sourceFile = `source${ext}`;
  // shortcut: el archivo entero pasa por memoria; streamear a disco si subimos videos de varios GB.
  await writeFile(path.join(dir, sourceFile), Buffer.from(await file.arrayBuffer()));
  const title = String(form.get('title') ?? '').trim() || file.name.replace(/\.[^.]+$/, '');
  createProject({ id, title, platform, prompt: String(form.get('prompt') ?? ''), options, sourceFile });
  setStage(id, 'upload', 'done', `${(file.size / 1e6).toFixed(0)} MB`, 1);
  log(id, `subido ${file.name}`, 'ok');
  enqueue(id, 'prepare');
  return Response.json({ id });
}
