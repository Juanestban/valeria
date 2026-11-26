import { enqueue, resetStages } from '@valeria/core';
import { requireProject } from '@/lib/project';

export async function POST(_req: Request, ctx: RouteContext<'/api/projects/[id]/render'>) {
  const { id } = await ctx.params;
  if (!requireProject(id)) return new Response(null, { status: 404 });
  resetStages(id, 'render');
  enqueue(id, 'render');
  return Response.json({ ok: true });
}
