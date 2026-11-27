import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { enqueue, getProject, getStages, isBusy, projectDir, setStage, updateProject } from '@valeria/core';
import { withPrompt } from '@valeria/core/context';
import { requireProject } from '@/lib/project';

const readIdea = (id: string) => readFile(path.join(projectDir(id), 'idea.json'), 'utf8').then(JSON.parse, () => null) as Promise<{ original: string; suggestion: string } | null>;

/** Propuesta de la etapa Idea (idea.json). */
export async function GET(_req: Request, ctx: RouteContext<'/api/projects/[id]/idea'>) {
  const { id } = await ctx.params;
  if (!requireProject(id)) return new Response(null, { status: 404 });
  return Response.json(await readIdea(id));
}

/** accept (con el prompt editado), original o regenerate. Solo mientras la etapa espera al usuario. */
export async function POST(req: Request, ctx: RouteContext<'/api/projects/[id]/idea'>) {
  const { id } = await ctx.params;
  if (!requireProject(id)) return new Response(null, { status: 404 });
  const { action, prompt } = (await req.json().catch(() => ({}))) as { action?: string; prompt?: string };
  if (getStages(id).find((s) => s.name === 'idea')?.status !== 'waiting' || isBusy(id)) return Response.json({ error: 'not-waiting' }, { status: 409 });
  if (action === 'regenerate') { setStage(id, 'idea', 'pending', ''); enqueue(id, 'suggest'); return Response.json({ ok: true }); }
  if (action !== 'accept' && action !== 'original') return Response.json({ error: 'bad-action' }, { status: 400 });
  const idea = await readIdea(id);
  const chosen = action === 'accept' ? (prompt ?? '').trim().slice(0, 4000) : idea?.original ?? getProject(id)!.prompt;
  if (action === 'accept' && !chosen) return Response.json({ error: 'empty' }, { status: 400 });
  // El agente lee el pedido desde context.md: lo actualizo para que edite con el prompt elegido.
  updateProject(id, { prompt: chosen });
  const ctxFile = path.join(projectDir(id), 'context.md');
  await writeFile(ctxFile, withPrompt(await readFile(ctxFile, 'utf8'), chosen));
  setStage(id, 'idea', 'done', action === 'accept' ? 'Con la propuesta' : 'Con tu idea original', 1);
  enqueue(id, 'plan');
  return Response.json({ ok: true });
}
