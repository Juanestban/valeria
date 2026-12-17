import { claimJob, finishJob, getDb, log, requeueStale, setStage, type StageName } from '@valeria/core';
import { runEditor } from './agent.ts';
import { cutShorts, type CutOptions } from './cut.ts';
import { describe } from './describe.ts';
import { findHighlights } from './highlights.ts';
import { prepare } from './prepare.ts';
import { render } from './render.ts';
import { suggest } from './suggest.ts';

// Etapa donde se muestra el error de cada job. En un video largo: idea = buscar momentos, plan = recortar shorts.
const STAGE_OF = { prepare: 'transcribe', suggest: 'idea', plan: 'plan', revise: 'plan', render: 'render', highlights: 'idea', cut: 'plan' } as const satisfies Record<string, StageName>;

getDb();
requeueStale(); // jobs que quedaron a medias si el worker murió
console.log('Valeria worker escuchando la cola…');

let busy = false;
setInterval(async () => {
  if (busy) return;
  const job = claimJob();
  if (!job) return;
  busy = true;
  const payload = JSON.parse(job.payload) as { message?: string } & Partial<CutOptions>;
  try {
    if (job.kind === 'prepare') await prepare(job.project_id);
    else if (job.kind === 'suggest') await suggest(job.project_id);
    else if (job.kind === 'plan') await runEditor(job.project_id);
    else if (job.kind === 'revise') await runEditor(job.project_id, payload.message);
    else if (job.kind === 'highlights') await findHighlights(job.project_id);
    else if (job.kind === 'cut') await cutShorts(job.project_id, payload as CutOptions);
    else if (job.kind === 'render') {
      await render(job.project_id);
      await describe(job.project_id).catch((e) => log(job.project_id, `descripción no generada: ${(e as Error).message}`, 'warn'));
    }
    finishJob(job.id);
  } catch (e) {
    const msg = (e as Error).message;
    console.error(`[${job.kind}] ${job.project_id}:`, e);
    setStage(job.project_id, STAGE_OF[job.kind], 'error', msg);
    log(job.project_id, msg, 'error');
    finishJob(job.id, msg);
  } finally {
    busy = false;
  }
}, 700);
