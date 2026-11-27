'use client';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';

/** ES / EN: guarda la cookie y vuelve a renderizar en el servidor; no cambia la URL. */
export function LangSwitch() {
  const t = useTranslations('lang');
  const locale = useLocale();
  const router = useRouter();
  const [pending, start] = useTransition();
  const pick = (l: string) => {
    if (l === locale) return;
    document.cookie = `locale=${l}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = l;
    start(() => router.refresh());
  };
  return (
    <div role="group" aria-label={t('label')} aria-busy={pending} className="btn" style={{ flexGrow: 1, gap: 4, padding: '0 6px', cursor: 'default' }}>
      {(['es', 'en'] as const).map((l) => (
        <button key={l} type="button" lang={l} aria-pressed={locale === l} aria-label={t(l)} onClick={() => pick(l)} className="langbtn">{l.toUpperCase()}</button>
      ))}
    </div>
  );
}
