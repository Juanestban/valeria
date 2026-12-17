import { getFormatter, getTranslations } from 'next-intl/server';
import { currentUser } from '@/lib/session';
import { AccountActions } from './AccountActions';

/** Cuenta y licencia: plan, hasta cuándo, clave de licencia, facturación y salir. */
export async function Account() {
  const [user, t, f] = await Promise.all([currentUser(), getTranslations('account'), getFormatter()]);
  if (!user) return null;
  const plan = user.role === 'owner' ? t('owner') : user.plan ? t(`plan.${user.plan}`) : t('none');
  return (
    <section aria-labelledby="acct" className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 880 }}>
      <h2 id="acct" className="pixel" style={{ margin: 0, fontSize: 20 }}>{t('title')}</h2>
      <dl style={{ margin: 0, display: 'grid', gridTemplateColumns: 'max-content 1fr', gap: '8px 20px' }}>
        <dt className="lbl">{t('who')}</dt><dd style={{ margin: 0 }}>{user.name} · {user.email}</dd>
        <dt className="lbl">{t('planLabel')}</dt><dd style={{ margin: 0 }}>{plan}</dd>
        {user.role !== 'owner' && user.access_until > 0 && (
          <><dt className="lbl">{t('until')}</dt><dd style={{ margin: 0 }}>{f.dateTime(user.access_until, { dateStyle: 'long' })}</dd></>
        )}
        {user.license_key && (
          <><dt className="lbl">{t('license')}</dt><dd style={{ margin: 0 }}><code className="mono">{user.license_key}</code></dd></>
        )}
      </dl>
      <AccountActions billing={!!user.stripe_customer} />
    </section>
  );
}
