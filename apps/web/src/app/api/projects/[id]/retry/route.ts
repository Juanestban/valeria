import { enqueue, getStages, resetStages, type JobKind, type StageName } from '@valeria/core';
import { requireProject } from '@/lib/project';

const JOB: Partial<Record<StageName, JobKind>> = { upload: 'prepare', transcribe: 'prepare', context: 'prepare', idea: 'suggest', plan: 'plan', preview: 'plan', render: 'render' };

/** Reintenta desde la etapa que falló. */
export async function POST(_req: Request, ctx: RouteContext<'/api/projects/[id]/retry'>) {
  const { id } = await ctx.params;
  const p = requireProject(id);
  if (!p) return new Response(null, { status: 404 });
  const failed = getStages(id).find((s) => s.status === 'error');
  if (!failed) return Response.json({ error: 'nothing-failed' }, { status: 400 });
  resetStages(id, failed.name);
  // Video largo: "idea" es buscar momentos; "plan" (recortar) se vuelve a pedir con el botón Preparar.
  const kind = p.kind === 'source' ? ({ idea: 'highlights', plan: null } as Partial<Record<StageName, JobKind | null>>)[failed.name] : undefined;
  if (kind === null) return Response.json({ ok: true });
  enqueue(id, kind ?? JOB[failed.name]!);
  return Response.json({ ok: true });
}
