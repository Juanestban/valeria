import assert from 'node:assert/strict';
import { test } from 'node:test';
import { claimJob, createProject, enqueue, finishJob, getDb, getStages, requeueStale, resetStages, setStage } from './db.ts';

getDb(':memory:');

test('proyecto con sus 6 etapas en orden', () => {
  createProject({ id: 'p1', title: 'Pasta', platform: 'shorts', prompt: '', options: {}, sourceFile: 'a.mp4' });
  assert.deepEqual(getStages('p1').map((s) => s.name), ['upload', 'transcribe', 'context', 'plan', 'preview', 'render']);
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
