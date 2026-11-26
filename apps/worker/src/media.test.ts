import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseSilences, probe } from './media.ts';

test('parseSilences lee la salida de silencedetect', () => {
  const err = [
    '[silencedetect @ 0x1] silence_start: 1.5',
    '[silencedetect @ 0x1] silence_end: 3.25 | silence_duration: 1.75',
    '[silencedetect @ 0x1] silence_start: 9.9',
  ].join('\n');
  assert.deepEqual(parseSilences(err, 10_000), [{ startMs: 1500, endMs: 3250 }, { startMs: 9900, endMs: 10_000 }]);
});

test('probe da un error legible con un archivo que no es video', async () => {
  const { writeFile, mkdtemp } = await import('node:fs/promises');
  const { join } = await import('node:path');
  const { tmpdir } = await import('node:os');
  const f = join(await mkdtemp(join(tmpdir(), 'valeria-probe-')), 'x.mp4');
  await writeFile(f, 'no soy un video');
  await assert.rejects(probe(f), /No pude leer el video/);
});
