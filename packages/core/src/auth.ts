import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from 'node:crypto';
import { getDb } from './db.ts';

export type Plan = 'monthly' | 'enterprise';
export interface User {
  id: string; email: string; name: string; role: 'owner' | 'customer'; plan: Plan | null;
  access_until: number; license_key: string | null; stripe_customer: string | null; stripe_subscription: string | null;
}

export const PASSWORD_MIN = 12;
export const SESSION_MS = 30 * 24 * 3600_000;
const COLS = 'id, email, name, role, plan, access_until, license_key, stripe_customer, stripe_subscription';
// scrypt N=2^15, r=8, p=1 (32 MiB por hash): recomendación OWASP para contraseñas.
const N = 32768, R = 8, P = 1, KEYLEN = 64;

const derive = (pw: string, salt: Buffer, n = N, r = R, p = P) =>
  new Promise<Buffer>((ok, ko) => scrypt(pw.normalize('NFKC'), salt, KEYLEN, { N: n, r, p, maxmem: 128 * n * r * 2 }, (e, k) => (e ? ko(e) : ok(k))));

export async function hashPassword(pw: string): Promise<string> {
  const salt = randomBytes(16);
  return `scrypt$${N}$${R}$${P}$${salt.toString('base64')}$${(await derive(pw, salt)).toString('base64')}`;
}

export async function verifyPassword(pw: string, stored: string): Promise<boolean> {
  const [algo, n, r, p, salt, hash] = stored.split('$');
  if (algo !== 'scrypt' || !hash) return false;
  const want = Buffer.from(hash, 'base64');
  const got = await derive(pw, Buffer.from(salt, 'base64'), +n, +r, +p);
  return got.length === want.length && timingSafeEqual(got, want);
}

// Hash fijo para que un correo inexistente tarde lo mismo que uno real (no revela qué cuentas existen).
let dummy: Promise<string> | undefined;

export const normalizeEmail = (e: string) => e.trim().toLowerCase();
export const validEmail = (e: string) => e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

export function getUserBy(field: 'id' | 'email' | 'license_key' | 'stripe_customer', value: string): User | undefined {
  return getDb().prepare(`SELECT ${COLS} FROM users WHERE ${field} = ?`).get(value) as User | undefined;
}

/** El primer usuario es el dueño de esta instalación: usa Valeria sin pagar. */
export async function createUser(u: { email: string; name: string; password: string }): Promise<User> {
  const d = getDb();
  const email = normalizeEmail(u.email);
  const owner = !(d.prepare('SELECT 1 FROM users LIMIT 1').get());
  const id = randomUUID();
  d.prepare('INSERT INTO users (id, email, name, pw_hash, role, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(id, email, u.name.trim(), await hashPassword(u.password), owner ? 'owner' : 'customer', Date.now());
  return getUserBy('id', id)!;
}

export async function checkLogin(email: string, password: string): Promise<User | undefined> {
  const row = getDb().prepare('SELECT id, pw_hash FROM users WHERE email = ?').get(normalizeEmail(email)) as { id: string; pw_hash: string } | undefined;
  if (!row) { await verifyPassword(password, await (dummy ??= hashPassword('dummy-password'))); return undefined; }
  return (await verifyPassword(password, row.pw_hash)) ? getUserBy('id', row.id) : undefined;
}

const sha = (t: string) => createHash('sha256').update(t).digest('hex');

/** Devuelve el token en claro (va a la cookie); en la DB solo queda su hash. */
export function createSession(userId: string, now = Date.now()): string {
  const token = randomBytes(32).toString('base64url');
  const d = getDb();
  d.prepare('DELETE FROM sessions WHERE expires_at < ?').run(now);
  d.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)').run(sha(token), userId, now + SESSION_MS);
  return token;
}

export function sessionUser(token: string | undefined, now = Date.now()): User | undefined {
  if (!token) return undefined;
  return getDb().prepare(`SELECT ${COLS.split(', ').map((c) => 'u.' + c).join(', ')} FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?`)
    .get(sha(token), now) as User | undefined;
}

export const deleteSession = (token: string) => getDb().prepare('DELETE FROM sessions WHERE token_hash = ?').run(sha(token));

export const hasAccess = (u: User | undefined, now = Date.now()) => !!u && (u.role === 'owner' || u.access_until > now);

/** Clave de licencia legible: VAL-XXXX-XXXX-XXXX-XXXX (sin 0/O/1/I). */
export function newLicenseKey(): string {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const b = randomBytes(16);
  const s = Array.from(b, (x) => abc[x % 32]).join('');
  return `VAL-${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8, 12)}-${s.slice(12, 16)}`;
}

/** Extiende el acceso hasta `until` (nunca lo acorta) y emite la licencia si no tenía. */
export function grantAccess(userId: string, plan: Plan, until: number, stripe: { customer?: string; subscription?: string } = {}) {
  getDb().prepare(`UPDATE users SET plan = ?, access_until = MAX(access_until, ?), license_key = COALESCE(license_key, ?),
    stripe_customer = COALESCE(?, stripe_customer), stripe_subscription = COALESCE(?, stripe_subscription) WHERE id = ?`)
    .run(plan, until, newLicenseKey(), stripe.customer ?? null, stripe.subscription ?? null, userId);
}

export const revokeAccess = (userId: string, now = Date.now()) =>
  getDb().prepare('UPDATE users SET access_until = MIN(access_until, ?), stripe_subscription = NULL WHERE id = ?').run(now, userId);
