import Link from 'next/link';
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

export function Brand() {
  return (
    <Link href="/" className="brand">
      <span aria-hidden="true" className="brand-mark">V</span>
      <span className="pixel brand-name">Valeria</span>
    </Link>
  );
}

export async function TopNav() {
  const t = await getTranslations();
  return (
    <header className="top">
      <nav aria-label={t('nav.main')} className="top-in">
        <Brand />
        <div className="top-links"><NavLinks /></div>
        <div className="top-tools">
          <Suspense fallback={null}><TodayUsage /></Suspense>
          <LangSwitch />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
