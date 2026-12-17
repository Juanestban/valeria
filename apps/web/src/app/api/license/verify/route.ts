import { getUserBy, hasAccess } from '@valeria/core';

/** Para que una instalación de Valeria compruebe su licencia: {valid, plan, until}. No revela datos del cliente. */
export async function POST(req: Request) {
  const { key } = (await req.json().catch(() => ({}))) as { key?: unknown };
  const user = typeof key === 'string' && /^VAL-[A-Z0-9-]{19}$/.test(key) ? getUserBy('license_key', key) : undefined;
  return Response.json(user ? { valid: hasAccess(user), plan: user.plan, until: user.access_until } : { valid: false });
}
