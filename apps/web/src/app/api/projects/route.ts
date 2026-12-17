import { randomUUID } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { mkdir, rm, stat } from 'node:fs/promises';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import path from 'node:path';
import { createProject, enqueue, log, projectDir, setStage } from '@valeria/core';
import { PLATFORMS, type Platform } from '@valeria/core/edl';

const EXT = new Set(['.mp4', '.mov', '.webm', '.m4v', '.mkv']);

/**
 * Subida en streaming: el cuerpo es el video crudo y los metadatos van en `x-valeria-meta` (JSON URI-encoded).
 * Nada pasa entero por memoria, así que sirve para videos de varios GB.
 */
export async function POST(req: Request) {
  let meta: { name?: string; title?: string; prompt?: string; platform?: string; options?: object; kind?: string };
  try { meta = JSON.parse(decodeURIComponent(req.headers.get('x-valeria-meta') ?? '')); } catch { return Response.json({ error: 'bad-meta' }, { status: 400 }); }
  const ext = path.extname(meta.name ?? '').toLowerCase();
  if (!EXT.has(ext)) return Response.json({ error: 'bad-ext' }, { status: 400 });
  const platform = String(meta.platform ?? 'shorts') as Platform;
  if (!(platform in PLATFORMS)) return Response.json({ error: 'bad-platform' }, { status: 400 });
  const options = meta.options && typeof meta.options === 'object' ? meta.options : {};
  if (!req.body) return Response.json({ error: 'no-file' }, { status: 400 });

  const id = randomUUID().slice(0, 12);
  const dir = projectDir(id);
  await mkdir(dir, { recursive: true });
  const sourceFile = `source${ext}`;
  const dest = path.join(dir, sourceFile);
  try {
    await pipeline(Readable.fromWeb(req.body as never), createWriteStream(dest));
  } catch {
    await rm(dir, { recursive: true, force: true }); // subida cortada: no dejar un proyecto a medias
    return Response.json({ error: 'upload-aborted' }, { status: 400 });
  }
  const { size } = await stat(dest);
  if (size === 0) { await rm(dir, { recursive: true, force: true }); return Response.json({ error: 'no-file' }, { status: 400 }); }
  const title = String(meta.title ?? '').trim() || String(meta.name).replace(/\.[^.]+$/, '');
  createProject({ id, title, platform, prompt: String(meta.prompt ?? ''), options, sourceFile, kind: meta.kind === 'source' ? 'source' : 'short' });
  setStage(id, 'upload', 'done', `${(size / 1e6).toFixed(0)} MB`, 1);
  log(id, `subido ${meta.name}`, 'ok');
  enqueue(id, 'prepare');
  return Response.json({ id });
}
