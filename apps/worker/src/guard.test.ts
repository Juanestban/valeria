import assert from 'node:assert/strict';
import { test } from 'node:test';
import { guardPaths } from './guard.ts';

const g = guardPaths('/p/x');
const ok = async (tool: string, input: object) => (await g(tool, input as never, {} as never))?.behavior === 'allow';

test('el agente lee solo su carpeta', async () => {
  assert.ok(await ok('Read', { file_path: '/p/x/context.md' }));
  assert.ok(await ok('Read', { file_path: 'transcript.json' }));
  assert.ok(!(await ok('Read', { file_path: '/etc/passwd' })));
  assert.ok(!(await ok('Read', { file_path: '/p/xy/edl.json' })));
  assert.ok(!(await ok('Read', {})));
  assert.ok(await ok('Grep', { pattern: 'arepa' }));
  assert.ok(!(await ok('Grep', { pattern: 'x', path: '/Users' })));
  assert.ok(!(await ok('Glob', { pattern: '/Users/**/*.md' })));
  assert.ok(!(await ok('Glob', { pattern: '../**' })));
});

test('el agente escribe solo edl.json y gfx/<name>/index.html', async () => {
  assert.ok(await ok('Write', { file_path: '/p/x/edl.json' }));
  assert.ok(await ok('Write', { file_path: '/p/x/gfx/harina-card/index.html' }));
  assert.ok(!(await ok('Write', { file_path: '/p/x/gfx/../../y/edl.json' })));
  assert.ok(!(await ok('Write', { file_path: '/p/x/gfx/Bad Name/index.html' })));
  assert.ok(!(await ok('Edit', { file_path: '/p/x/context.md' })));
  assert.ok(!(await ok('Bash', { command: 'ls' })));
});
