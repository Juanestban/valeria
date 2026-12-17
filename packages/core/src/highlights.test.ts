import assert from 'node:assert/strict';
import { test } from 'node:test';
import { energyBars, energyPeaks, extractJson, parseEnergy, sliceWords, snapClips } from './highlights.ts';

// Una palabra cada segundo durante 3 minutos: "w0" de 0 a 600 ms, "w1" de 1000 a 1600…
const words = Array.from({ length: 180 }, (_, i) => ({ text: `w${i}`, startMs: i * 1000, endMs: i * 1000 + 600 }));

test('extractJson tolera texto y vallas alrededor', () => {
  assert.deepEqual(extractJson('Aquí van:\n```json\n[{"a":1}]\n```'), [{ a: 1 }]);
  assert.throws(() => extractJson('nada'));
});

test('snapClips ajusta a bordes de palabra', () => {
  const [c] = snapClips([{ startMs: 10_400, endMs: 40_200, score: 90, hook: 'Gancho' }], words, 180_000);
  assert.equal(c.startMs, 11_000 - 150); // primera palabra que empieza después de 10,1 s
  assert.equal(c.endMs, 39_600 + 250); // w40 termina en 40,6 s, fuera de la tolerancia (40,5 s): se queda en w39
  assert.equal(c.why, '');
});

test('snapClips descarta solapes, duraciones fuera de rango y ganchos vacíos', () => {
  const out = snapClips({
    clips: [
      { startMs: 0, endMs: 30_000, score: 70, hook: 'A' },
      { startMs: 20_000, endMs: 50_000, score: 95, hook: 'B' }, // gana por puntaje; A se solapa
      { startMs: 60_000, endMs: 64_000, score: 99, hook: 'corto' },
      { startMs: 70_000, endMs: 175_000, score: 99, hook: 'largo' },
      { startMs: 100_000, endMs: 130_000, score: 50, hook: '  ' },
      { startMs: 'x', endMs: 1, score: 1, hook: 'roto' },
    ],
  }, words, 180_000);
  assert.deepEqual(out.map((c) => c.hook), ['B']);
});

test('snapClips limita el puntaje a 0..100', () => {
  assert.equal(snapClips([{ startMs: 0, endMs: 20_000, score: 140, hook: 'X' }], words, 180_000)[0].score, 100);
});

test('sliceWords deja tiempos relativos al recorte', () => {
  assert.deepEqual(sliceWords(words, 5_000, 7_000), [{ text: 'w5', startMs: 0, endMs: 600 }, { text: 'w6', startMs: 1000, endMs: 1600 }]);
});

test('energía: parseo, picos separados y barras normalizadas', () => {
  const log = '[x] lavfi.astats.Overall.RMS_level=-30.5\n[x] lavfi.astats.Overall.RMS_level=-inf\n[x] lavfi.astats.Overall.RMS_level=-12\n';
  assert.deepEqual(parseEnergy(log), [-30.5, -100, -12]);
  const db = Array.from({ length: 120 }, (_, i) => (i === 10 || i === 12 || i === 90 ? -5 : -40));
  assert.deepEqual(energyPeaks(db, 5, 30).filter((p) => p.db === -5).map((p) => p.atS), [10, 90]);
  const bars = energyBars(db, 12);
  assert.equal(bars.length, 12);
  assert.equal(Math.max(...bars), 1);
  assert.equal(Math.min(...bars), 0);
});
