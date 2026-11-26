import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, utimes } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { defaultEdl } from '@valeria/core/edl';
import { renderGraphics } from './graphics.ts';

test('renderGraphics: sin HTML falla ese gráfico; con WebM al día no re-renderiza', async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'valeria-gfx-'));
  await mkdir(path.join(dir, 'gfx', 'ok'), { recursive: true });
  await writeFile(path.join(dir, 'gfx', 'ok', 'index.html'), '<html></html>');
  await writeFile(path.join(dir, 'gfx-ok.webm'), 'x');
  const future = new Date(Date.now() + 60_000);
  await utimes(path.join(dir, 'gfx-ok.webm'), future, future); // más nuevo que el HTML: no se toca el CLI
  const edl = { ...defaultEdl({ file: 'a.mp4', durationMs: 1000, width: 1080, height: 1920, fps: 30 }, 'shorts', [{ startMs: 0, endMs: 1000 }]), graphics: [{ atMs: 0, name: 'ok' }, { atMs: 0, name: 'falta' }] };
  const logs: string[] = [];
  assert.deepEqual(await renderGraphics(dir, edl, (m) => logs.push(m)), ['falta']);
  assert.ok(logs.some((l) => l.includes('falta')));
});
