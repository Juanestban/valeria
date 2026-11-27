import { deleteProject, isBusy } from '@valeria/core';
import { requireProject } from '@/lib/project';

/** Borra el proyecto y su carpeta; las métricas de uso se conservan. */
export async function DELETE(_req: Request, ctx: RouteContext<'/api/projects/[id]'>) {
  const { id } = await ctx.params;
  if (!requireProject(id)) return new Response(null, { status: 404 });
  // El worker podría estar escribiendo en la carpeta: no borrar a medias.
  if (isBusy(id)) return Response.json({ error: 'busy' }, { status: 409 });
  deleteProject(id);
  return Response.json({ ok: true });
}
