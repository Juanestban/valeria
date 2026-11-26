// Prueba manual: renderiza un cuadro con reframe.x en 0 y en 1 sobre un video horizontal.
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { defaultEdl } from '@valeria/core/edl';
const dir = process.argv[2];
const serveUrl = await bundle({ entryPoint: path.resolve(import.meta.dirname, '../../../packages/video/src/remotion-entry.ts'), publicDir: dir, symlinkPublicDir: true });
for (const x of [0, 1]) {
  const edl = { ...defaultEdl({ file: 'wide.mp4', durationMs: 2000, width: 1920, height: 1080, fps: 30 }, 'shorts', [{ startMs: 0, endMs: 2000 }]), reframe: { x }, graphics: [{ atMs: 0, name: 'card' }] };
  const inputProps = { edl, words: [], src: 'wide.mp4' };
  const composition = await selectComposition({ serveUrl, id: 'Edit', inputProps, chromeMode: 'chrome-for-testing' });
  await renderStill({ serveUrl, composition, inputProps, frame: 15, output: path.join(dir, `x${x}.png`), chromeMode: 'chrome-for-testing', scale: 0.2 });
}
await (await import('node:fs/promises')).rm(serveUrl, { recursive: true, force: true });
