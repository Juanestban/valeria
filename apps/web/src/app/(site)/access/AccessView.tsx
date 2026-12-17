'use client';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type Plan = 'monthly' | 'enterprise';
interface Me { name: string; email: string; role: string; plan: Plan | null; accessUntil: number }

const post = (url: string, body: object = {}) =>
  fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    .then(async (r) => ({ ok: r.ok, data: (await r.json().catch(() => ({}))) as Record<string, unknown> }));

/** Crear cuenta o entrar (izquierda) y elegir plan (derecha). Con sesión sin plan, solo queda pagar. */
export function AccessView({ user, stripe, initialPlan, initialTab, paid }: { user: Me | null; stripe: boolean; initialPlan: Plan; initialTab: 'register' | 'login'; paid: boolean }) {
  const t = useTranslations('access');
  const router = useRouter();
  const [tab, setTab] = useState(initialTab);
  const [plan, setPlan] = useState<Plan>(initialPlan);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // Volviendo de Stripe: el webhook puede tardar unos segundos en activar el plan.
  useEffect(() => {
    if (!paid || !user) return;
    const id = setInterval(() => router.refresh(), 3000);
    return () => clearInterval(id);
  }, [paid, user, router]);

  const pay = async () => {
    const r = await post('/api/billing/checkout', { plan });
    if (r.ok && typeof r.data.url === 'string') { window.location.href = r.data.url; return; }
    setError(t(`err.${String(r.data.error ?? 'stripe')}` as 'err.stripe'));
    setBusy(false);
    router.refresh();
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    if (user) return pay();
    const f = new FormData(e.currentTarget);
    const body = Object.fromEntries(f.entries());
    const r = await post(tab === 'register' ? '/api/auth/register' : '/api/auth/login', body);
    if (!r.ok) { setError(t(`err.${String(r.data.error ?? 'credentials')}` as 'err.credentials')); setBusy(false); return; }
    const me = r.data.user as Me;
    if (me.role === 'owner' || r.data.access) { router.push('/projects'); return; }
    if (tab === 'register') return pay();
    setBusy(false);
    router.refresh();
  };

  const logout = async () => { await post('/api/auth/logout'); router.refresh(); };
  const reg = !user && tab === 'register';
  const cta = user || reg ? t(plan === 'monthly' ? 'payMonthly' : 'payEnterprise') : t('signIn');
  const heading = user ? t('hello', { name: user.name.split(' ')[0] }) : t(reg ? 'register' : 'welcomeBack');

  return (
    <main className="access">
      <section aria-labelledby="acc" className="access-col">
        <h1 id="acc" className="h1">{heading}</h1>
        <p className="sub">{user ? (paid ? t('confirming') : t(user.plan ? 'expired' : 'choosePlan')) : t('lead')}</p>
        {!user && (
          <div role="tablist" aria-label={t('tabs')} className="access-tabs">
            {(['register', 'login'] as const).map((k) => (
              <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => { setTab(k); setError(''); }}>{t(`tab.${k}`)}</button>
            ))}
          </div>
        )}
        <form onSubmit={submit} className="access-form" noValidate={false}>
          {reg && (
            <div className="field">
              <label htmlFor="nm">{t('name')}</label>
              <input id="nm" name="name" className="input lg" autoComplete="name" required maxLength={80} />
            </div>
          )}
          {!user && (
            <>
              <div className="field">
                <label htmlFor="em">{t('email')}</label>
                <input id="em" name="email" type="email" className="input lg" autoComplete="email" placeholder={t('emailPh')} required />
              </div>
              <div className="field">
                <label htmlFor="pw">{t('password')}</label>
                <input id="pw" name="password" type="password" className="input lg" autoComplete={reg ? 'new-password' : 'current-password'} required minLength={reg ? 12 : undefined} maxLength={256} aria-describedby={reg ? 'pwh' : undefined} />
                {reg && <span id="pwh" className="hint">{t('passwordHint')}</span>}
              </div>
            </>
          )}
          {user && <p className="hint">{t('signedAs', { email: user.email })}</p>}
          {error && <p role="alert" className="access-err">{error}</p>}
          {(user || reg) && !stripe && <p className="hint">{t('stripeMissing')}</p>}
          <button type="submit" className="btn pri lg" disabled={busy || (paid && !!user)} aria-busy={busy}>{busy ? t('wait') : cta}</button>
          {user && <button type="button" className="linkbtn" onClick={logout}>{t('logout')}</button>}
        </form>
      </section>

      <section aria-labelledby="pl" className="access-col wide">
        <h2 id="pl" className="h2">{t('plansTitle')}</h2>
        <div role="radiogroup" aria-label={t('plansTitle')} className="access-plans">
          {(['monthly', 'enterprise'] as const).map((p) => (
            <button key={p} type="button" role="radio" aria-checked={plan === p} onClick={() => setPlan(p)}>
              <span className="pixel tag">{t(`plan.${p}.name`)}</span>
              <span className="price"><b className="pixel">{t(`plan.${p}.price`)}</b>{t(`plan.${p}.per`)}</span>
              <span className="detail">{t(`plan.${p}.detail`)}</span>
            </button>
          ))}
        </div>
        <div className="access-all">
          <span>{t('allTitle')}</span>
          <span>{t('allBody')}</span>
        </div>
        <p className="access-stripe">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
          {t('stripeNote')}
        </p>
      </section>
    </main>
  );
}
