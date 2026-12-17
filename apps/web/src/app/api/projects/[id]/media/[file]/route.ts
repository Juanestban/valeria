import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import { projectDir } from '@valeria/core';
import { requireProject } from '@/lib/project';

const TYPES: Record<string, string> = { '.mp4': 'video/mp4', '.mov': 'video/quicktime', '.webm': 'video/webm', '.m4v': 'video/mp4', '.mkv': 'video/x-matroska' };

/** Sirve source.* u output.mp4 con soporte de Range (lo necesita el Player para buscar). */
export async function GET(req: Request, ctx: RouteContext<'/api/projects/[id]/media/[file]'>) {
  const { id, file } = await ctx.params;
  const p = requireProject(id);
  if (!p || (file !== p.source_file && file !== 'output.mp4' && !/^gfx-[a-z0-9-]{1,40}\.webm$/.test(file) && !/^broll-[a-z0-9-]{1,40}\.mp4$/.test(file))) return new Response(null, { status: 404 });
  const full = path.join(projectDir(id), file);
  let size: number;
  try { size = (await stat(full)).size; } catch { return new Response(null, { status: 404 }); }
  const type = TYPES[path.extname(file)] ?? 'application/octet-stream';
  const download = new URL(req.url).searchParams.has('download');
  const base: Record<string, string> = { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' };
  if (download) base['Content-Disposition'] = `attachment; filename="${p.title.replace(/[^\w\- ]+/g, '').trim() || 'valeria'}-${p.platform}.mp4"`;
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') ?? '');
  if (!m) {
    return new Response(Readable.toWeb(createReadStream(full)) as ReadableStream, { headers: { ...base, 'Content-Length': String(size) } });
  }
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  if (start > end || start >= size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  return new Response(Readable.toWeb(createReadStream(full, { start, end })) as ReadableStream, {
    status: 206, headers: { ...base, 'Content-Length': String(end - start + 1), 'Content-Range': `bytes ${start}-${end}/${size}` },
  });
}
