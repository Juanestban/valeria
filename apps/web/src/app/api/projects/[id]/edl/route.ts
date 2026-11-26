import { rename, rm } from 'node:fs/promises';
import path from 'node:path';
import { addMessage, projectDir } from '@valeria/core';
import { loadProjectFiles, requireProject } from '@/lib/project';

/** Estado del editor (EDL, palabras, contexto) para recargar tras una revisión. */
export async function GET(_req: Request, ctx: RouteContext<'/api/projects/[id]/edl'>) {
  const { id } = await ctx.params;
  if (!requireProject(id)) return new Response(null, { status: 404 });
  return Response.json(await loadProjectFiles(id));
}

/** Aplicar o descartar la última propuesta del chat. */
export async function POST(req: Request, ctx: RouteContext<'/api/projects/[id]/edl'>) {
  const { id } = await ctx.params;
  if (!requireProject(id)) return new Response(null, { status: 404 });
  const { action } = (await req.json().catch(() => ({}))) as { action?: string };
  const prev = path.join(projectDir(id), 'edl.prev.json');
  if (action === 'discard') { await rename(prev, path.join(projectDir(id), 'edl.json')).catch(() => {}); addMessage(id, 'assistant', '↩︎'); }
  else if (action === 'apply') await rm(prev, { force: true });
  else return Response.json({ error: 'bad-action' }, { status: 400 });
  return Response.json(await loadProjectFiles(id));
}
