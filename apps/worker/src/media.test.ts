import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseSilences } from './media.ts';

test('parseSilences lee la salida de silencedetect', () => {
  const err = [
    '[silencedetect @ 0x1] silence_start: 1.5',
    '[silencedetect @ 0x1] silence_end: 3.25 | silence_duration: 1.75',
    '[silencedetect @ 0x1] silence_start: 9.9',
  ].join('\n');
  assert.deepEqual(parseSilences(err, 10_000), [{ startMs: 1500, endMs: 3250 }, { startMs: 9900, endMs: 10_000 }]);
});
