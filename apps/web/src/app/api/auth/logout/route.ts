import { cookies } from 'next/headers';
import { deleteSession } from '@valeria/core';
import { SESSION_COOKIE } from '@/lib/session';

export async function POST() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) deleteSession(token);
  jar.delete(SESSION_COOKIE);
  return Response.json({ ok: true });
}
