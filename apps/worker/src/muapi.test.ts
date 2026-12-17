import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readResult } from './muapi.ts';

test('readResult entiende las formas de respuesta conocidas', () => {
  assert.deepEqual(readResult({ status: 'completed', outputs: ['https://x/a.mp4'] }), { state: 'done', url: 'https://x/a.mp4' });
  assert.deepEqual(readResult({ data: { status: 'succeeded', output: { url: 'https://x/b.mp4' } } }), { state: 'done', url: 'https://x/b.mp4' });
  assert.equal(readResult({ status: 'processing' }).state, 'running');
  assert.equal(readResult({ status: 'completed' }).state, 'running'); // sin URL todavía
  assert.deepEqual(readResult({ status: 'failed', error: 'nsfw' }), { state: 'failed', error: 'nsfw' });
});
