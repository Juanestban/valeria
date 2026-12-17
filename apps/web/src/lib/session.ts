import 'server-only';
import { cookies } from 'next/headers';
import { connection } from 'next/server';
import { createSession, SESSION_MS, sessionUser } from '@valeria/core';

export const SESSION_COOKIE = 'valeria_session';

export async function currentUser() {
  await connection(); // la sesión depende de la hora (vencimiento): siempre en tiempo de pedido
  return sessionUser((await cookies()).get(SESSION_COOKIE)?.value);
}

/** Cookie httpOnly (JS no la lee), SameSite=Lax (no viaja en POST de otros sitios), Secure si hay https. */
export async function startSession(userId: string, req: Request) {
  (await cookies()).set(SESSION_COOKIE, createSession(userId), {
    httpOnly: true, sameSite: 'lax', path: '/', maxAge: SESSION_MS / 1000, secure: new URL(req.url).protocol === 'https:',
  });
}

export const publicUser = (u: NonNullable<Awaited<ReturnType<typeof currentUser>>>) =>
  ({ name: u.name, email: u.email, role: u.role, plan: u.plan, accessUntil: u.access_until, licenseKey: u.license_key, billing: !!u.stripe_customer });
