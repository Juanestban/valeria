import { createUser, getUserBy, normalizeEmail, PASSWORD_MIN, validEmail } from '@valeria/core';
import { publicUser, startSession } from '@/lib/session';

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as { name?: unknown; email?: unknown; password?: unknown };
  const name = typeof b.name === 'string' ? b.name.trim() : '';
  const email = typeof b.email === 'string' ? normalizeEmail(b.email) : '';
  const password = typeof b.password === 'string' ? b.password : '';
  if (!name || name.length > 80) return Response.json({ error: 'name' }, { status: 400 });
  if (!validEmail(email)) return Response.json({ error: 'email' }, { status: 400 });
  if (password.length < PASSWORD_MIN || password.length > 256) return Response.json({ error: 'password' }, { status: 400 });
  if (getUserBy('email', email)) return Response.json({ error: 'taken' }, { status: 409 });
  const user = await createUser({ name, email, password }).catch(() => undefined); // carrera con otro registro del mismo correo
  if (!user) return Response.json({ error: 'taken' }, { status: 409 });
  await startSession(user.id, req);
  return Response.json({ user: publicUser(user) });
}
