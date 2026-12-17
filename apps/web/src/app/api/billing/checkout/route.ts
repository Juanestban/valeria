import { createCheckout, stripeConfigured, type Plan } from '@valeria/core';
import { currentUser } from '@/lib/session';

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ error: 'unauthorized' }, { status: 401 });
  const { plan } = (await req.json().catch(() => ({}))) as { plan?: Plan };
  if (plan !== 'monthly' && plan !== 'enterprise') return Response.json({ error: 'plan' }, { status: 400 });
  if (plan === 'monthly' && user.stripe_subscription) return Response.json({ error: 'active' }, { status: 409 }); // no cobrar dos suscripciones
  if (!stripeConfigured()) return Response.json({ error: 'stripe-missing' }, { status: 503 });
  try {
    return Response.json({ url: await createCheckout(user, plan, new URL(req.url).origin) });
  } catch (e) {
    console.error('[stripe] checkout', (e as Error).message);
    return Response.json({ error: 'stripe' }, { status: 502 });
  }
}
