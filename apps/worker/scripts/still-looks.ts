// Prueba manual: un cuadro por look de color. Uso: tsx scripts/still-looks.ts <dir con face.mp4>
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { defaultEdl, LOOKS } from '@valeria/core/edl';
const dir = process.argv[2];
const serveUrl = await bundle({ entryPoint: path.resolve(import.meta.dirname, '../../../packages/video/src/remotion-entry.ts'), publicDir: dir, symlinkPublicDir: true });
for (const look of LOOKS) {
  const edl = defaultEdl({ file: 'face.mp4', durationMs: 2000, width: 1920, height: 1080, fps: 30 }, 'shorts', [{ startMs: 0, endMs: 2000 }]);
  Object.assign(edl, { reframe: { x: 0.109 }, grade: { ...edl.grade, look, vignette: look === 'none' ? 0 : 0.3 } });
  const inputProps = { edl, words: [], src: 'face.mp4' };
  const composition = await selectComposition({ serveUrl, id: 'Edit', inputProps, chromeMode: 'chrome-for-testing' });
  await renderStill({ serveUrl, composition, inputProps, frame: 10, output: path.join(dir, `look-${look}.png`), chromeMode: 'chrome-for-testing', scale: 0.2 });
}
await (await import('node:fs/promises')).rm(serveUrl, { recursive: true, force: true });
