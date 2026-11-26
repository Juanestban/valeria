import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { getProject, log, parseEdl, projectDir, setStage } from '@valeria/core';

const entry = createRequire(import.meta.url).resolve('@valeria/video/remotion-entry');

/** Render final determinista: EDL + palabras → output.mp4 (H.264, 1080×1920). */
export async function render(projectId: string) {
  const p = getProject(projectId);
  if (!p) throw new Error(`Proyecto ${projectId} no existe`);
  const dir = projectDir(projectId);
  const edl = parseEdl(JSON.parse(await readFile(path.join(dir, 'edl.json'), 'utf8')));
  const { words } = JSON.parse(await readFile(path.join(dir, 'transcript.json'), 'utf8'));
  const inputProps = { edl, words, src: p.source_file };

  setStage(projectId, 'render', 'running', 'empaquetando composición', 0);
  // shortcut: re-bundle en cada render (~segundos); cachear el bundle si renderizamos seguido.
  const serveUrl = await bundle({ entryPoint: entry, publicDir: dir });
  const composition = await selectComposition({ serveUrl, id: 'Edit', inputProps });
  const out = path.join(dir, 'output.mp4');
  let last = -1;
  await renderMedia({
    serveUrl, composition, inputProps, codec: 'h264', outputLocation: out, crf: 18,
    onProgress: ({ progress }) => {
      const pct = Math.floor(progress * 100);
      if (pct !== last) { last = pct; setStage(projectId, 'render', 'running', `${pct}% · ${composition.durationInFrames} frames`, progress); }
    },
  });
  setStage(projectId, 'render', 'done', 'output.mp4', 1);
  log(projectId, `render listo · output.mp4`, 'ok');
}
