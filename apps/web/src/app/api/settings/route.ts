import { setSetting, type Settings } from '@valeria/core';

export async function POST(req: Request) {
  const { key, value } = (await req.json().catch(() => ({}))) as { key?: keyof Settings; value?: never };
  try { setSetting(key as keyof Settings, value as never); } catch (e) { return Response.json({ error: (e as Error).message }, { status: 400 }); }
  return Response.json({ ok: true });
}
