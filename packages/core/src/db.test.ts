import assert from 'node:assert/strict';
import { test } from 'node:test';
import { claimJob, createProject, enqueue, finishJob, getDb, getStages, recordUsage, requeueStale, resetStages, setStage, usageBy, usageTotals, getSettings, setSetting, deleteProject, getProject, isBusy } from './db.ts';

getDb(':memory:');

test('proyecto con sus 7 etapas en orden', () => {
  createProject({ id: 'p1', title: 'Pasta', platform: 'shorts', prompt: '', options: {}, sourceFile: 'a.mp4' });
  assert.deepEqual(getStages('p1').map((s) => s.name), ['upload', 'transcribe', 'context', 'idea', 'plan', 'preview', 'render']);
  setStage('p1', 'upload', 'running');
  setStage('p1', 'upload', 'done', 'ok');
  const up = getStages('p1')[0];
  assert.equal(up.status, 'done');
  assert.ok(up.started_at && up.ended_at);
  resetStages('p1', 'upload');
  assert.equal(getStages('p1')[0].status, 'pending');
});

test('cola: claim atómico, finish y reencolado', () => {
  enqueue('p1', 'prepare');
  enqueue('p1', 'plan');
  const a = claimJob();
  assert.equal(a?.kind, 'prepare');
  const b = claimJob();
  assert.equal(b?.kind, 'plan');
  assert.equal(claimJob(), undefined);
  finishJob(a!.id);
  requeueStale();
  assert.equal(claimJob()?.kind, 'plan');
});

test('usageTotals y usageBy agregan las llamadas', () => {
  getDb(':memory:');
  recordUsage({ projectId: null, stage: 'plan', model: 'claude-fable-5-2', inputTokens: 10, outputTokens: 5, cacheReadTokens: 100, cacheWriteTokens: 0, costUsd: 0.1, durationMs: 1000 });
  recordUsage({ projectId: null, stage: 'revise', model: 'claude-fable-5-2', inputTokens: 4, outputTokens: 1, cacheReadTokens: 50, cacheWriteTokens: 0, costUsd: 0.05, durationMs: 500 });
  const t = usageTotals();
  assert.equal(t.calls, 2); assert.equal(t.cacheRead, 150);
  assert.deepEqual(usageBy('stage').map((r) => r.key), ['plan', 'revise']);
});

test('ajustes con valores por defecto y validación de tipo', () => {
  assert.equal(getSettings().editorModel, 'claude-fable-5-2');
  setSetting('silenceDb', -40);
  assert.equal(getSettings().silenceDb, -40);
  assert.throws(() => setSetting('silenceDb', 'x' as never));
});

test('deleteProject borra en cascada pero conserva el uso', () => {
  createProject({ id: 'del1', title: 'x', platform: 'shorts', prompt: '', options: {}, sourceFile: 'a.mp4' });
  recordUsage({ projectId: 'del1', stage: 'plan', model: 'm', inputTokens: 1, outputTokens: 1, cacheReadTokens: 0, cacheWriteTokens: 0, costUsd: 0, durationMs: 1 });
  deleteProject('del1');
  assert.equal(getProject('del1'), undefined);
  assert.equal(getStages('del1').length, 0);
  assert.equal((getDb().prepare("SELECT count(*) n FROM usage WHERE project_id='del1'").get() as { n: number }).n, 1);
});

test('isBusy solo con jobs en cola o corriendo', () => {
  createProject({ id: 'busy1', title: 'x', platform: 'shorts', prompt: '', options: {}, sourceFile: 'a.mp4' });
  assert.equal(isBusy('busy1'), false);
  enqueue('busy1', 'render');
  assert.equal(isBusy('busy1'), true);
  getDb().prepare("UPDATE jobs SET status='done' WHERE project_id='busy1'").run();
  assert.equal(isBusy('busy1'), false);
});

test('usageTotals y usageBy devuelven objetos planos (Server → Client Components)', () => {
  assert.equal(Object.getPrototypeOf(usageTotals()), Object.prototype);
  for (const r of usageBy('model')) assert.equal(Object.getPrototypeOf(r), Object.prototype);
});
