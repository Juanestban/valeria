'use client';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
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
  return (
    <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <span className="lbl">{t('today')}</span>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}><span className="mono" style={{ fontSize: 20, fontWeight: 500 }}>{fmtTokens(all)}</span><span style={{ fontSize: 12, color: 'var(--muted-2)' }}>{t('tokens')}</span></div>
      <div className="bar"><i style={{ width: `${cachePct}%` }} /><i style={{ width: `${100 - cachePct}%`, background: 'var(--info)', opacity: all ? 1 : 0 }} /></div>
      <span style={{ fontSize: 12, color: 'var(--muted-2)' }}>{t('cached', { pct: cachePct })}</span>
    </div>
  );
}
