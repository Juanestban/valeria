import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export default async function NotFound() {
  const t = await getTranslations('notFound');
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '40px 20px' }}>
      <div style={{ maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start' }}>
        <span className="onair" style={{ fontSize: 13 }}>{t('signal')}</span>
        <h1 className="pixel" style={{ margin: 0, fontSize: 'clamp(64px, 12vw, 140px)', lineHeight: 0.9 }}>404</h1>
        <p style={{ margin: 0, fontSize: 19 }}>{t('title')}</p>
        <p style={{ margin: 0, color: 'var(--muted)' }}>{t('body')}</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link className="btn pri" href="/projects">{t('projects')}</Link>
          <Link className="btn" href="/">{t('home')}</Link>
        </div>
      </div>
    </main>
  );
}
