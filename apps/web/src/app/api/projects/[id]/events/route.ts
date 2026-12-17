import { getLogs, getMessages, getProject, getStages, usageBy } from '@valeria/core';
import { requireProject, sourceState } from '@/lib/project';

/** SSE: empuja etapas, logs nuevos, chat y consumo del proyecto mientras el worker avanza. */
export async function GET(req: Request, ctx: RouteContext<'/api/projects/[id]/events'>) {
  const { id } = await ctx.params;
  if (!requireProject(id)) return new Response(null, { status: 404 });
  const enc = new TextEncoder();
  let timer: ReturnType<typeof setInterval>;
  const stream = new ReadableStream({
    start(ctrl) {
      let lastLog = 0, lastSig = '';
      const tick = () => {
        const logs = getLogs(id, lastLog);
        if (logs.length) lastLog = logs[logs.length - 1].id;
        const project = getProject(id);
        const state = { project, stages: getStages(id), messages: getMessages(id), usage: usageBy('model', 0, id), ...(project?.kind === 'source' ? sourceState(id) : {}) };
        const sig = JSON.stringify(state);
        if (sig === lastSig && !logs.length) return;
        lastSig = sig;
        ctrl.enqueue(enc.encode(`data: ${JSON.stringify({ ...state, logs })}\n\n`));
      };
      tick();
      timer = setInterval(tick, 800);
      req.signal.addEventListener('abort', () => { clearInterval(timer); try { ctrl.close(); } catch { /* ya cerrado */ } });
    },
    cancel() { clearInterval(timer); },
  });
  return new Response(stream, { headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', Connection: 'keep-alive' } });
}

