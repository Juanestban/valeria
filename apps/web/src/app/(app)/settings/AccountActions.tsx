'use client';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function AccountActions({ billing }: { billing: boolean }) {
  const t = useTranslations('account');
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const call = (url: string) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
  const portal = async () => {
    setBusy(true); setError('');
    const r = await call('/api/billing/portal');
    const j = (await r.json().catch(() => ({}))) as { url?: string };
    if (j.url) { window.location.href = j.url; return; }
    setError(t('portalError')); setBusy(false);
  };
  const logout = async () => { await call('/api/auth/logout'); router.push('/access?tab=login'); };
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
      {billing && <button type="button" className="btn" onClick={portal} disabled={busy}>{t('billing')}</button>}
      <button type="button" className="btn" onClick={logout}>{t('logout')}</button>
      {error && <p role="alert" className="hint" style={{ color: 'var(--err)' }}>{error}</p>}
    </div>
  );
}
