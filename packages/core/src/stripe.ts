import { createHmac, timingSafeEqual } from 'node:crypto';
import { getUserBy, grantAccess, revokeAccess, type Plan } from './auth.ts';
import { getDb } from './db.ts';

// Precios en centavos de USD. Mensual: $20/mes con un cupón de $19 solo en la primera factura → primer mes a $1.
export const PRICES = { monthly: 2000, firstMonthOff: 1900, enterprise: 10000 } as const;
export const COUPON_ID = 'valeria-first-month';
export const DAY_MS = 24 * 3600_000;
const GRACE_MS = 2 * DAY_MS; // la renovación puede llegar unas horas tarde: no cortar el acceso por eso

export const stripeConfigured = () => !!process.env.STRIPE_SECRET_KEY;

/** Codifica objetos anidados como los espera Stripe: a[b][0][c]=v. */
export function formEncode(obj: Record<string, unknown>, prefix = ''): string {
  const out: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === 'object') out.push(formEncode(v as Record<string, unknown>, key));
    else out.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(v))}`);
  }
  return out.filter(Boolean).join('&');
}

async function api<T>(method: 'GET' | 'POST', path: string, body?: Record<string, unknown>): Promise<T> {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error('Falta STRIPE_SECRET_KEY en .env.local');
  const r = await fetch(`https://api.stripe.com/v1/${path}`, {
    method,
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body ? formEncode(body) : undefined,
  });
  const j = (await r.json()) as T & { error?: { message: string } };
  if (!r.ok) throw Object.assign(new Error(j.error?.message ?? `Stripe ${r.status}`), { status: r.status });
  return j;
}

async function ensureCoupon() {
  try { await api('GET', `coupons/${COUPON_ID}`); }
  catch (e) {
    if ((e as { status?: number }).status !== 404) throw e;
    await api('POST', 'coupons', { id: COUPON_ID, amount_off: PRICES.firstMonthOff, currency: 'usd', duration: 'once', name: 'Primer mes a $1' });
  }
}

/** Crea la sesión de Stripe Checkout y devuelve su URL. Los precios van inline: no hay que crear productos en el panel. */
export async function createCheckout(user: { id: string; email: string; stripe_customer: string | null }, plan: Plan, origin: string): Promise<string> {
  const common = {
    client_reference_id: user.id,
    ...(user.stripe_customer ? { customer: user.stripe_customer } : { customer_email: user.email }),
    metadata: { plan, user_id: user.id },
    success_url: `${origin}/access?paid=1`,
    cancel_url: `${origin}/access?plan=${plan}`,
  };
  if (plan === 'monthly') {
    await ensureCoupon();
    const s = await api<{ url: string }>('POST', 'checkout/sessions', {
      ...common, mode: 'subscription',
      line_items: [{ quantity: 1, price_data: { currency: 'usd', unit_amount: PRICES.monthly, recurring: { interval: 'month' }, product_data: { name: 'Valeria · licencia mensual' } } }],
      discounts: [{ coupon: COUPON_ID }],
      subscription_data: { metadata: { user_id: user.id } },
    });
    return s.url;
  }
  const s = await api<{ url: string }>('POST', 'checkout/sessions', {
    ...common, mode: 'payment',
    ...(user.stripe_customer ? {} : { customer_creation: 'always' }),
    line_items: [{ quantity: 1, price_data: { currency: 'usd', unit_amount: PRICES.enterprise, product_data: { name: 'Valeria · licencia Enterprise (12 meses)' } } }],
  });
  return s.url;
}

/** Portal de Stripe para cambiar la tarjeta o cancelar la suscripción. */
export async function createPortal(customer: string, returnUrl: string): Promise<string> {
  return (await api<{ url: string }>('POST', 'billing_portal/sessions', { customer, return_url: returnUrl })).url;
}

/** Verifica la cabecera Stripe-Signature (HMAC-SHA256 de "t.payload"); rechaza firmas de más de 5 min. */
export function verifySignature(payload: string, header: string | null, secret: string, now = Date.now(), toleranceS = 300): boolean {
  if (!header) return false;
  const parts = header.split(',').map((p) => p.split('=') as [string, string]);
  const t = Number(parts.find(([k]) => k === 't')?.[1]);
  if (!t || Math.abs(now / 1000 - t) > toleranceS) return false;
  const want = createHmac('sha256', secret).update(`${t}.${payload}`).digest();
  return parts.some(([k, v]) => {
    if (k !== 'v1' || !v) return false;
    const got = Buffer.from(v, 'hex');
    return got.length === want.length && timingSafeEqual(got, want);
  });
}

interface StripeEvent { id: string; type: string; data: { object: Record<string, unknown> } }
type Obj = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- payload externo, se lee con cuidado

/** Aplica un evento del webhook. Idempotente: Stripe puede reenviar el mismo evento. Devuelve false si ya estaba aplicado. */
export function applyEvent(ev: StripeEvent, now = Date.now()): boolean {
  const d = getDb();
  if (d.prepare('SELECT 1 FROM stripe_events WHERE id = ?').get(ev.id)) return false;
  const o = ev.data.object as Obj;
  if (ev.type === 'checkout.session.completed' && o.payment_status === 'paid') {
    const user = getUserBy('id', String(o.client_reference_id ?? ''));
    const plan = o.metadata?.plan as Plan;
    if (user && (plan === 'monthly' || plan === 'enterprise')) {
      const base = Math.max(now, user.access_until);
      const until = plan === 'enterprise' ? base + 365 * DAY_MS : now + 31 * DAY_MS + GRACE_MS;
      grantAccess(user.id, plan, until, { customer: o.customer ?? undefined, subscription: o.subscription ?? undefined });
    }
  } else if (ev.type === 'invoice.paid') {
    const user = o.customer ? getUserBy('stripe_customer', String(o.customer)) : undefined;
    const end = Math.max(0, ...((o.lines?.data ?? []) as Obj[]).map((l) => Number(l.period?.end) || 0));
    if (user?.plan === 'monthly' && end) grantAccess(user.id, 'monthly', end * 1000 + GRACE_MS);
  } else if (ev.type === 'customer.subscription.deleted') {
    const user = o.customer ? getUserBy('stripe_customer', String(o.customer)) : undefined;
    if (user?.plan === 'monthly') revokeAccess(user.id, now);
  }
  d.prepare('INSERT INTO stripe_events (id, at) VALUES (?, ?)').run(ev.id, now);
  return true;
}
