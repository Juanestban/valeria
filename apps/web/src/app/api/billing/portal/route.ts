import { createPortal, stripeConfigured } from '@valeria/core';
import { currentUser } from '@/lib/session';

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ error: 'unauthorized' }, { status: 401 });
  if (!user.stripe_customer || !stripeConfigured()) return Response.json({ error: 'no-billing' }, { status: 409 });
  try {
    return Response.json({ url: await createPortal(user.stripe_customer, `${new URL(req.url).origin}/settings`) });
  } catch (e) {
    console.error('[stripe] portal', (e as Error).message);
    return Response.json({ error: 'stripe' }, { status: 502 });
  }
}
