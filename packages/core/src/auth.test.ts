import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { test } from 'node:test';
import { checkLogin, createSession, createUser, deleteSession, getUserBy, hasAccess, hashPassword, newLicenseKey, sessionUser, verifyPassword } from './auth.ts';
import { getDb } from './db.ts';
import { applyEvent, DAY_MS, formEncode, verifySignature } from './stripe.ts';

getDb(':memory:');

test('scrypt: verifica la buena, rechaza la mala, sal distinta cada vez', async () => {
  const h = await hashPassword('una clave larga de prueba');
  assert.match(h, /^scrypt\$32768\$8\$1\$/);
  assert.ok(await verifyPassword('una clave larga de prueba', h));
  assert.ok(!(await verifyPassword('una clave larga de prueba!', h)));
  assert.notEqual(h, await hashPassword('una clave larga de prueba'));
  assert.ok(!(await verifyPassword('x', 'md5$abc')));
});

test('primer usuario es dueño; login; sesiones guardadas como hash y con vencimiento', async () => {
  const owner = await createUser({ email: ' Dueno@Mail.com ', name: 'Dueño', password: 'clave-del-dueno-123' });
  assert.equal(owner.role, 'owner');
  assert.equal(owner.email, 'dueno@mail.com');
  assert.ok(hasAccess(owner));
  const c = await createUser({ email: 'c@mail.com', name: 'C', password: 'clave-del-cliente-1' });
  assert.equal(c.role, 'customer');
  assert.ok(!hasAccess(c));
  assert.equal((await checkLogin('C@MAIL.com', 'clave-del-cliente-1'))?.id, c.id);
  assert.equal(await checkLogin('c@mail.com', 'mala'), undefined);
  assert.equal(await checkLogin('nadie@mail.com', 'x'), undefined);
  const t = createSession(c.id, 1000);
  assert.ok(!getDb().prepare('SELECT 1 FROM sessions WHERE token_hash = ?').get(t), 'el token en claro no se guarda');
  assert.equal(sessionUser(t, 2000)?.id, c.id);
  assert.equal(sessionUser(t, 1000 + 31 * DAY_MS), undefined);
  deleteSession(t);
  assert.equal(sessionUser(t, 2000), undefined);
});

test('licencia con formato legible', () => {
  assert.match(newLicenseKey(), /^VAL-[A-HJ-NP-Z2-9]{4}(-[A-HJ-NP-Z2-9]{4}){3}$/);
});

test('webhook: firma válida, inválida y vencida', () => {
  const now = 1_700_000_000_000, t = now / 1000, body = '{"id":"evt"}';
  const sig = createHmac('sha256', 'whsec_x').update(`${t}.${body}`).digest('hex');
  assert.ok(verifySignature(body, `t=${t},v1=${sig}`, 'whsec_x', now));
  assert.ok(!verifySignature(body + ' ', `t=${t},v1=${sig}`, 'whsec_x', now));
  assert.ok(!verifySignature(body, `t=${t},v1=${sig}`, 'otro', now));
  assert.ok(!verifySignature(body, `t=${t},v1=${sig}`, 'whsec_x', now + 600_000));
  assert.ok(!verifySignature(body, null, 'whsec_x', now));
});

test('formEncode anida como Stripe', () => {
  assert.equal(formEncode({ a: 1, b: { c: [{ d: 'x y' }] }, n: undefined }), 'a=1&b%5Bc%5D%5B0%5D%5Bd%5D=x%20y');
});

test('eventos: enterprise 12 meses acumulables, mensual se renueva y se corta al cancelar, idempotente', async () => {
  const now = 1_800_000_000_000;
  const e = await createUser({ email: 'e@mail.com', name: 'E', password: 'clave-enterprise-1' });
  const ev = { id: 'evt_1', type: 'checkout.session.completed', data: { object: { payment_status: 'paid', client_reference_id: e.id, metadata: { plan: 'enterprise' }, customer: 'cus_e' } } };
  assert.ok(applyEvent(ev, now));
  assert.ok(!applyEvent(ev, now), 'el mismo evento no suma dos veces');
  let u = getUserBy('id', e.id)!;
  assert.equal(u.access_until, now + 365 * DAY_MS);
  assert.ok(u.license_key);
  const key = u.license_key;
  applyEvent({ ...ev, id: 'evt_2' }, now);
  u = getUserBy('id', e.id)!;
  assert.equal(u.access_until, now + 730 * DAY_MS, 'comprar otro año suma 12 meses');
  assert.equal(u.license_key, key, 'la licencia no cambia');

  const m = await createUser({ email: 'm@mail.com', name: 'M', password: 'clave-mensual-123' });
  applyEvent({ id: 'evt_3', type: 'checkout.session.completed', data: { object: { payment_status: 'paid', client_reference_id: m.id, metadata: { plan: 'monthly' }, customer: 'cus_m', subscription: 'sub_m' } } }, now);
  assert.ok(hasAccess(getUserBy('id', m.id), now + 30 * DAY_MS));
  const end = (now + 61 * DAY_MS) / 1000;
  applyEvent({ id: 'evt_4', type: 'invoice.paid', data: { object: { customer: 'cus_m', lines: { data: [{ period: { end } }] } } } }, now);
  assert.ok(hasAccess(getUserBy('id', m.id), now + 60 * DAY_MS));
  applyEvent({ id: 'evt_5', type: 'customer.subscription.deleted', data: { object: { customer: 'cus_m' } } }, now + DAY_MS);
  assert.ok(!hasAccess(getUserBy('id', m.id), now + 2 * DAY_MS));
  assert.equal(getUserBy('id', m.id)!.stripe_subscription, null);

  applyEvent({ id: 'evt_6', type: 'checkout.session.completed', data: { object: { payment_status: 'unpaid', client_reference_id: m.id, metadata: { plan: 'enterprise' } } } }, now);
  assert.equal(getUserBy('id', m.id)!.plan, 'monthly', 'un pago no confirmado no da acceso');
});
