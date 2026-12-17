import { applyEvent, verifySignature } from '@valeria/core';

/** Stripe avisa aquí de pagos, renovaciones y cancelaciones. Sin firma válida no se toca nada. */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return Response.json({ error: 'webhook-missing' }, { status: 503 });
  const body = await req.text();
  if (!verifySignature(body, req.headers.get('stripe-signature'), secret)) return Response.json({ error: 'signature' }, { status: 400 });
  try { applyEvent(JSON.parse(body)); } catch (e) {
    console.error('[stripe] webhook', (e as Error).message);
    return Response.json({ error: 'apply' }, { status: 500 }); // Stripe reintenta
  }
  return Response.json({ received: true });
}
