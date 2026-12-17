import { NextResponse, type NextRequest } from 'next/server';
import { hasAccess, sessionUser } from '@valeria/core';

const COOKIE = 'valeria_session'; // igual que lib/session.ts (ese archivo es server-only)
const OPEN_API = ['/api/auth/', '/api/billing/', '/api/stripe/webhook', '/api/license/']; // validan la sesión ellas mismas o no la necesitan

/** Protege la app: sin sesión → /access; con sesión pero sin plan activo → /access para pagar. */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const api = pathname.startsWith('/api/');
  // CSRF: toda escritura a la API debe venir de esta misma web. El webhook viene firmado y verify solo lee (lo llaman otras instalaciones).
  if (api && req.method !== 'GET' && req.method !== 'HEAD' && pathname !== '/api/stripe/webhook' && pathname !== '/api/license/verify') {
    const origin = req.headers.get('origin');
    let same = false;
    try { same = !!origin && new URL(origin).host === req.headers.get('host'); } catch { /* origen inválido */ }
    if (!same) return Response.json({ error: 'bad-origin' }, { status: 403 });
  }
  if (api && OPEN_API.some((p) => pathname.startsWith(p))) return NextResponse.next();
  const user = sessionUser(req.cookies.get(COOKIE)?.value);
  if (hasAccess(user)) return NextResponse.next();
  if (api) return Response.json({ error: user ? 'payment-required' : 'unauthorized' }, { status: user ? 402 : 401 });
  return NextResponse.redirect(new URL('/access', req.url));
}

export const config = {
  matcher: ['/projects/:path*', '/new', '/highlights/:path*', '/metrics', '/settings', '/api/:path*'],
};
