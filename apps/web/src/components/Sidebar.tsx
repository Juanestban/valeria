import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import { connection } from 'next/server';
import { usageTotals } from '@valeria/core';
import { fmtTokens } from '@/lib/format';
import { NavLinks } from './NavLinks';
import { ThemeToggle } from './ThemeToggle';

async function TodayUsage() {
  await connection();
  const t = await getTranslations('usage');
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const u = usageTotals(start.getTime());
  const all = u.input + u.output + u.cacheRead + u.cacheWrite;
  const cachePct = all ? Math.round((u.cacheRead / all) * 100) : 0;
  return (
    <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <span className="lbl">{t('today')}</span>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}><span className="mono" style={{ fontSize: 20, fontWeight: 500 }}>{fmtTokens(all)}</span><span style={{ fontSize: 12, color: 'var(--muted-2)' }}>{t('tokens')}</span></div>
      <div className="bar"><i style={{ width: `${cachePct}%` }} /><i style={{ width: `${100 - cachePct}%`, background: 'var(--info)', opacity: all ? 1 : 0 }} /></div>
      <span style={{ fontSize: 12, color: 'var(--muted-2)' }}>{t('cached', { pct: cachePct })}</span>
    </div>
  );
}

export async function Sidebar() {
  const t = await getTranslations();
  return (
    <nav aria-label={t('nav.main')} className="side">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 8px 20px' }}>
        <div aria-hidden="true" style={{ width: 32, height: 32, borderRadius: 9, background: 'var(--accent)', color: 'var(--on-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 17 }}>V</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}><span style={{ fontWeight: 600, fontSize: 15 }}>{t('app.name')}</span><span className="mono" style={{ fontSize: 11, color: 'var(--muted-2)' }}>{t('app.tagline')}</span></div>
      </div>
      <NavLinks />
      <div style={{ flexGrow: 1, minHeight: 24 }} />
      <Suspense fallback={null}><TodayUsage /></Suspense>
      <div style={{ display: 'flex', gap: 8, paddingTop: 12 }}>
        <ThemeToggle />
        <span className="btn" style={{ flexGrow: 1, cursor: 'default' }} aria-label={t('lang.label')}>ES <span style={{ color: 'var(--faint)' }}>/ EN</span></span>
      </div>
    </nav>
  );
}
