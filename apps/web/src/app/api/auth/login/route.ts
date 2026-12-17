import { checkLogin, hasAccess, normalizeEmail } from '@valeria/core';
import { publicUser, startSession } from '@/lib/session';

// shortcut: límite de intentos en memoria (se reinicia con el servidor); pasar a SQLite si se aloja con varios procesos.
const fails = new Map<string, number[]>();
const WINDOW = 15 * 60_000, MAX = 5;

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as { email?: unknown; password?: unknown };
  const email = typeof b.email === 'string' ? normalizeEmail(b.email) : '';
  const password = typeof b.password === 'string' ? b.password.slice(0, 256) : '';
  const now = Date.now();
  const recent = (fails.get(email) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX) return Response.json({ error: 'locked' }, { status: 429 });
  const user = email && password ? await checkLogin(email, password) : undefined;
  if (!user) {
    fails.set(email, [...recent, now]);
    return Response.json({ error: 'credentials' }, { status: 401 });
  }
  fails.delete(email);
  await startSession(user.id, req);
  return Response.json({ user: publicUser(user), access: hasAccess(user) });
}
