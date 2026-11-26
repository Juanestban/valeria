import { enqueue } from '@valeria/core';
import { requireProject } from '@/lib/project';

export async function POST(req: Request, ctx: RouteContext<'/api/projects/[id]/chat'>) {
  const { id } = await ctx.params;
  if (!requireProject(id)) return new Response(null, { status: 404 });
  const { message } = (await req.json().catch(() => ({}))) as { message?: unknown };
  if (typeof message !== 'string' || !message.trim() || message.length > 2000) return Response.json({ error: 'bad-message' }, { status: 400 });
  enqueue(id, 'revise', { message: message.trim() });
  return Response.json({ ok: true });
}
