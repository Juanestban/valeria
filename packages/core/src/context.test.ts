import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildContext, withPrompt, findFillers, fmt, toSentences } from './context.ts';

const w = (text: string, startMs: number, endMs: number) => ({ text, startMs, endMs });

test('fmt', () => {
  assert.equal(fmt(83_450), '01:23.450');
  assert.equal(fmt(3_723_004), '01:02:03.004');
});

test('toSentences corta en puntos y pausas', () => {
  const s = toSentences([w('Hola', 0, 300), w('mundo.', 300, 600), w('Eh', 2000, 2200), w('sigo', 2200, 2500)]);
  assert.deepEqual(s.map((x) => x.text), ['Hola mundo.', 'Eh sigo']);
  assert.equal(s[1].startMs, 2000);
});

test('muletillas y context.md', () => {
  const words = [w(' Eh,', 0, 200), w(' pasta', 200, 600), w(' este', 700, 900)];
  assert.deepEqual(findFillers(words).map((f) => f.text), ['Eh,', 'este']);
  const md = buildContext({ title: 'T', prompt: 'rápido', platform: 'shorts', language: 'es', durationMs: 1000, width: 1920, height: 1080, fps: 30, words, silences: [{ startMs: 900, endMs: 1000 }] });
  assert.match(md, /## Transcripción\n\[00:00\.000–00:00\.900\] Eh, pasta este/);
  assert.match(md, /## Silencios \(1 · 0\.1 s\)/);
  assert.match(md, /## Posibles muletillas \(2\)/);
});

test('withPrompt cambia solo el pedido del usuario', () => {
  const md = '# x\n\n## Pedido del usuario\nviejo\nmás\n\n## Transcripción\n[00:00.000–00:01.000] hola';
  const out = withPrompt(md, 'Gancho: nuevo');
  assert.match(out, /## Pedido del usuario\nGancho: nuevo\n\n## Transcripción\n\[00:00/);
  assert.doesNotMatch(out, /viejo/);
});
