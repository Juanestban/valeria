import { enqueue, getClips, isBusy, PLATFORMS, setStage } from '@valeria/core';
import { requireProject } from '@/lib/project';

const CAPTIONS = ['pop', 'frase', 'clasico', 'karaoke'];

/** Prepara como shorts los momentos elegidos de un video largo. */
export async function POST(req: Request, ctx: RouteContext<'/api/highlights/[id]/cut'>) {
  const { id } = await ctx.params;
  const p = requireProject(id);
  if (!p || p.kind !== 'source') return new Response(null, { status: 404 });
  if (isBusy(id)) return Response.json({ error: 'busy' }, { status: 409 });
  let body: { clips?: unknown; captionPreset?: unknown; crop916?: unknown; cinematic?: unknown; platform?: unknown };
  try { body = await req.json(); } catch { return Response.json({ error: 'bad-json' }, { status: 400 }); }
  const known = new Set(getClips(id).filter((c) => !c.shortId).map((c) => c.idx));
  const clips = Array.isArray(body.clips) ? [...new Set(body.clips.filter((n): n is number => Number.isInteger(n) && known.has(n as number)))] : [];
  if (!clips.length) return Response.json({ error: 'no-clips' }, { status: 400 });
  const captionPreset = CAPTIONS.includes(String(body.captionPreset)) ? String(body.captionPreset) : 'pop';
  const platform = String(body.platform) in PLATFORMS ? String(body.platform) : p.platform;
  setStage(id, 'plan', 'running', `${clips.length} shorts`);
  enqueue(id, 'cut', { clips, captionPreset, platform, crop916: body.crop916 !== false, cinematic: body.cinematic === true });
  return Response.json({ ok: true, count: clips.length });
}
