import assert from 'node:assert/strict';
import { test } from 'node:test';
import { defaultEdl, keepFromSilences, outputDurationMs, parseEdl, reframeAt, reframeFor, remapWords, toOutputMs, diffEdl, safeOf, PLATFORMS } from './edl.ts';

test('keepFromSilences quita silencios con margen', () => {
  const keep = keepFromSilences(10_000, [{ startMs: 2000, endMs: 4000 }, { startMs: 7000, endMs: 8000 }], 100);
  assert.deepEqual(keep, [
    { startMs: 0, endMs: 2100 },
    { startMs: 3900, endMs: 7100 },
    { startMs: 7900, endMs: 10_000 },
  ]);
  assert.equal(outputDurationMs(keep), 2100 + 3200 + 2100);
});

test('keepFromSilences: silencio al inicio y al final', () => {
  const keep = keepFromSilences(5000, [{ startMs: 0, endMs: 1000 }, { startMs: 4500, endMs: 5000 }], 0);
  assert.deepEqual(keep, [{ startMs: 1000, endMs: 4500 }]);
});

test('toOutputMs y remapWords', () => {
  const keep = [{ startMs: 0, endMs: 1000 }, { startMs: 3000, endMs: 4000 }];
  assert.equal(toOutputMs(keep, 500), 500);
  assert.equal(toOutputMs(keep, 2000), null);
  assert.equal(toOutputMs(keep, 3500), 1500);
  const words = remapWords(keep, [
    { text: 'hola', startMs: 100, endMs: 400 },
    { text: 'cortada', startMs: 1500, endMs: 1800 },
    { text: 'mundo', startMs: 3100, endMs: 3600 },
  ]);
  assert.deepEqual(words.map((w) => [w.text, w.startMs, w.endMs]), [['hola', 100, 400], ['mundo', 1100, 1600]]);
});

test('parseEdl rechaza rangos rotos', () => {
  const ok = defaultEdl({ file: 'a.mp4', durationMs: 5000, width: 1080, height: 1920, fps: 30 }, 'shorts', [{ startMs: 0, endMs: 5000 }]);
  assert.equal(parseEdl(ok).platform, 'shorts');
  assert.throws(() => parseEdl({ ...ok, keep: [{ startMs: 3000, endMs: 1000 }] }));
  assert.throws(() => parseEdl({ ...ok, keep: [{ startMs: 0, endMs: 9000 }] }));
  assert.throws(() => parseEdl({ ...ok, platform: 'vimeo' }));
});

test('diffEdl lista cambios de captions, tramos y duración', () => {
  const a = defaultEdl({ file: 'a.mp4', durationMs: 10_000, width: 1080, height: 1920, fps: 30 }, 'shorts', [{ startMs: 0, endMs: 10_000 }]);
  const b = { ...a, captions: { ...a.captions, size: 90 }, keep: [{ startMs: 0, endMs: 4000 }, { startMs: 5000, endMs: 10_000 }] };
  const d = diffEdl(a, b).map((x) => `${x.sign}${x.text}`);
  assert.ok(d.includes('-captions.size: 78') && d.includes('+captions.size: 90'));
  assert.ok(d.includes('+duración: 9.0 s'));
  assert.equal(diffEdl(a, a).length, 0);
});

test('parseEdl valida transiciones y acepta EDL sin ellas', () => {
  const two = defaultEdl({ file: 'a.mp4', durationMs: 5000, width: 1080, height: 1920, fps: 30 }, 'shorts', [{ startMs: 0, endMs: 2000 }, { startMs: 2500, endMs: 5000 }]);
  const { transitions: _, ...legacy } = two;
  assert.deepEqual(parseEdl(legacy).transitions, []);
  assert.equal(parseEdl({ ...two, transitions: [{ index: 1, kind: 'flash', durationMs: 200 }] }).transitions.length, 1);
  assert.throws(() => parseEdl({ ...two, transitions: [{ index: 0, kind: 'flash', durationMs: 200 }] }));
  assert.throws(() => parseEdl({ ...two, transitions: [{ index: 1, kind: 'spin', durationMs: 200 }] }));
});

test('parseEdl valida nombres de graphics (se usan como ruta de archivo)', () => {
  const e = defaultEdl({ file: 'a.mp4', durationMs: 5000, width: 1080, height: 1920, fps: 30 }, 'shorts', [{ startMs: 0, endMs: 5000 }]);
  assert.equal(parseEdl({ ...e, graphics: [{ atMs: 100, name: 'harina-card' }] }).graphics?.length, 1);
  assert.throws(() => parseEdl({ ...e, graphics: [{ atMs: 100, name: '../x' }] }));
});

test('diffEdl muestra graphics y reframe', () => {
  const a = defaultEdl({ file: 'a.mp4', durationMs: 5000, width: 1920, height: 1080, fps: 30 }, 'shorts', [{ startMs: 0, endMs: 5000 }]);
  const b = { ...a, graphics: [{ atMs: 100, name: 'card' }], reframe: { x: 0.2 } };
  const d = diffEdl(a, b).map((x) => x.sign + x.text);
  assert.ok(d.includes('+graphics: {"atMs":100,"name":"card"}'));
  assert.ok(d.includes('+reframe.x: 0.2'));
});

test('reframeFor centra la cara al recortar 16:9 a 9:16', () => {
  assert.equal(reframeFor(0.5, 1920, 1080), 0.5);
  assert.equal(reframeFor(0, 1920, 1080), 0); // cara pegada al borde: se satura
  assert.equal(reframeFor(0.7, 1080, 1920), 0.5); // vertical: no se mueve
  const p = reframeFor(0.25, 1920, 1080), W = 1920 * 1920 / 1080;
  assert.ok(Math.abs(p * (W - 1080) + 540 - 0.25 * W) < 1e-6); // la cara queda en el centro de la ventana
});

test('reframeAt usa el punto del track más cercano al inicio del tramo', () => {
  const r = { x: 0.5, track: [{ atMs: 0, x: 0.1 }, { atMs: 5000, x: 0.9 }] };
  assert.equal(reframeAt(r, 1000), 0.1);
  assert.equal(reframeAt(r, 4200), 0.9);
  assert.equal(reframeAt({ x: 0.3 }, 1000), 0.3);
});

test('zona segura: la del video o la de la plataforma, y validada', () => {
  const ok = defaultEdl({ file: 'a.mp4', durationMs: 5000, width: 1080, height: 1920, fps: 30 }, 'reels', [{ startMs: 0, endMs: 5000 }]);
  assert.deepEqual(safeOf(ok), PLATFORMS.reels.safe);
  assert.deepEqual(safeOf({ ...ok, safe: { top: 0.1, bottom: 0.1, side: 0 } }), { top: 0.1, bottom: 0.1, side: 0 });
  assert.equal(parseEdl({ ...ok, safe: { top: 0.05, bottom: 0.12, side: 0.04 } }).safe?.side, 0.04);
  assert.throws(() => parseEdl({ ...ok, safe: { top: 0.9, bottom: 0.1, side: 0 } }));
});

test('parseEdl valida broll y su tope', () => {
  const base = defaultEdl({ file: 'a.mp4', durationMs: 10_000, width: 1080, height: 1920, fps: 30 }, 'shorts', [{ startMs: 0, endMs: 10_000 }]);
  const b = (name: string, durationMs = 3000) => ({ atMs: 1000, durationMs, name, prompt: 'city at night, slow dolly' });
  assert.equal(parseEdl({ ...base, broll: [b('ok')] }).broll?.length, 1);
  assert.throws(() => parseEdl({ ...base, broll: [b('Mal Nombre')] }), /broll/);
  assert.throws(() => parseEdl({ ...base, broll: [b('largo', 9000)] }), /broll/);
  assert.throws(() => parseEdl({ ...base, broll: [b('a'), b('b'), b('c'), b('d')] }), /máximo/);
});
