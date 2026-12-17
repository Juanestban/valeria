'use client';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import type { UsageTotals } from '@valeria/core';
import { fmtTokens } from '@/lib/format';

const midnight = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };

/** Consumo de hoy; se refresca cada pocos segundos mientras la pestaña está visible. */
export function UsageBox({ initial }: { initial: UsageTotals }) {
  const t = useTranslations('usage');
  const [u, setU] = useState(initial);
  useEffect(() => {
    const load = () => { if (!document.hidden) fetch(`/api/usage?since=${midnight()}`).then((r) => r.json()).then(setU).catch(() => {}); };
    const timer = setInterval(load, 4000);
    document.addEventListener('visibilitychange', load);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', load); };
  }, []);
  const all = u.input + u.output + u.cacheRead + u.cacheWrite;
  const cachePct = all ? Math.round((u.cacheRead / all) * 100) : 0;
  return <Link href="/metrics" className="usage mono">{t('short', { tokens: fmtTokens(all), pct: cachePct })}</Link>;
}
