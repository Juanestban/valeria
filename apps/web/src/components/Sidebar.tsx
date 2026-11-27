import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import { connection } from 'next/server';
import { usageTotals } from '@valeria/core';
import { UsageBox } from './UsageBox';
import { NavLinks } from './NavLinks';
import { LangSwitch } from './LangSwitch';
import { ThemeToggle } from './ThemeToggle';

async function TodayUsage() {
  await connection();
  const start = new Date(); start.setHours(0, 0, 0, 0);
  return <UsageBox initial={usageTotals(start.getTime())} />;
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
        <LangSwitch />
      </div>
    </nav>
  );
}
