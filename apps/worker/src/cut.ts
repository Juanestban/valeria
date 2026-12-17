import { randomUUID } from 'node:crypto';
import { execFile } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import {
  createProject, enqueue, getClips, getProject, linkClip, log, projectDir, setStage, sliceWords, type Platform, type Word,
} from '@valeria/core';

const run = promisify(execFile);

export interface CutOptions { clips: number[]; platform?: Platform; captionPreset?: string; crop916?: boolean; cinematic?: boolean }

/**
 * Un short por momento elegido: recorta el tramo (re-codificado, para que el corte caiga exacto y no en un keyframe),
 * le hereda su tramo de la transcripción (no se vuelve a correr Whisper, ADR 0003) y lo manda al pipeline normal.
 */
export async function cutShorts(sourceId: string, o: CutOptions) {
  const src = getProject(sourceId)!;
  const dir = projectDir(sourceId);
  const { words, language } = JSON.parse(await readFile(path.join(dir, 'transcript.json'), 'utf8')) as { words: Word[]; language: string };
  const chosen = getClips(sourceId).filter((c) => o.clips.includes(c.idx) && !c.shortId);
  for (const c of chosen) {
    const id = randomUUID().slice(0, 12);
    const out = projectDir(id);
    await mkdir(out, { recursive: true });
    log(sourceId, `recortando «${c.hook}» (${((c.endMs - c.startMs) / 1000).toFixed(0)} s)`);
    await run('ffmpeg', [
      '-y', '-v', 'error', '-ss', String(c.startMs / 1000), '-i', path.join(dir, src.source_file), '-t', String((c.endMs - c.startMs) / 1000),
      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', path.join(out, 'source.mp4'),
    ], { maxBuffer: 64 * 1024 * 1024 });
    await writeFile(path.join(out, 'transcript.json'), JSON.stringify({ language, words: sliceWords(words, c.startMs, c.endMs) }));
    createProject({
      id, title: c.hook, platform: o.platform ?? src.platform, kind: 'short', parentId: sourceId, sourceFile: 'source.mp4',
      // El pedido lleva el porqué del momento: el editor lo lee en context.md.
      prompt: `Short sacado de «${src.title}». Gancho: ${c.hook}. ${c.why}`.trim(),
      options: { captionPreset: o.captionPreset, crop916: o.crop916 !== false, cinematic: !!o.cinematic, autoPlan: true },
    });
    setStage(id, 'upload', 'done', 'desde Highlight Shorts', 1);
    linkClip(sourceId, c.idx, id);
    enqueue(id, 'prepare');
  }
  setStage(sourceId, 'plan', 'done', `${chosen.length} shorts`, 1);
  log(sourceId, `${chosen.length} shorts en preparación`, 'ok');
}
