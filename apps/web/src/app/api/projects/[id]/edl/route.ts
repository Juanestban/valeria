import { readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { addMessage, projectDir } from '@valeria/core';
import { isSafe, type Safe } from '@valeria/core/edl';
import { loadProjectFiles, requireProject } from '@/lib/project';

/** Estado del editor (EDL, palabras, contexto) para recargar tras una revisión. */
export async function GET(_req: Request, ctx: RouteContext<'/api/projects/[id]/edl'>) {
  const { id } = await ctx.params;
  if (!requireProject(id)) return new Response(null, { status: 404 });
  return Response.json(await loadProjectFiles(id));
}

/** Guarda la zona segura en edl.json (y en la propuesta pendiente, para que descartarla no la pierda). null = la de la plataforma. */
async function saveSafe(id: string, safe: Safe | null) {
  for (const name of ['edl.json', 'edl.prev.json']) {
    const file = path.join(projectDir(id), name);
    const edl = JSON.parse(await readFile(file, 'utf8').catch(() => 'null'));
    if (!edl) continue;
    if (safe) edl.safe = safe; else delete edl.safe;
    await writeFile(file, JSON.stringify(edl, null, 2));
  }
}

/** Aplicar o descartar la última propuesta del chat, o guardar la zona segura. */
export async function POST(req: Request, ctx: RouteContext<'/api/projects/[id]/edl'>) {
  const { id } = await ctx.params;
  if (!requireProject(id)) return new Response(null, { status: 404 });
  const { action, safe } = (await req.json().catch(() => ({}))) as { action?: string; safe?: Safe | null };
  const prev = path.join(projectDir(id), 'edl.prev.json');
  if (action === 'discard') { await rename(prev, path.join(projectDir(id), 'edl.json')).catch(() => {}); addMessage(id, 'assistant', '↩︎'); }
  else if (action === 'apply') await rm(prev, { force: true });
  else if (action === 'safe' && (safe === null || (safe && isSafe(safe)))) await saveSafe(id, safe ? { top: safe.top, bottom: safe.bottom, side: safe.side } : null);
  else return Response.json({ error: 'bad-action' }, { status: 400 });
  return Response.json(await loadProjectFiles(id));
}
