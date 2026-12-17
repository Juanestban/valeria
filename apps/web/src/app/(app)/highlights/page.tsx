import Link from 'next/link';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { getTranslations } from 'next-intl/server';
import { getClips, getSettings, getStages, listProjects } from '@valeria/core';
import { fmtDur } from '@/lib/format';
import { SourceUpload } from './SourceUpload';

async function Sources() {
  await connection();
  const t = await getTranslations('highlights');
  const sources = listProjects('source');
  if (!sources.length) return null;
  return (
    <section aria-labelledby="src-t" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h2 id="src-t" className="pixel" style={{ margin: 0, fontSize: 22 }}>{t('yours')}</h2>
      <ul className="hgrid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))' }}>
        {sources.map((s) => {
          const stages = getStages(s.id);
          const failed = stages.some((x) => x.status === 'error');
          const running = stages.find((x) => x.status === 'running');
          const clips = getClips(s.id);
          const state = failed ? t('state.failed') : running ? `${t(`state.${running.name}`)} ${running.progress ? `${Math.round(running.progress * 100)} %` : ''}` : clips.length ? t('state.found', { count: clips.length, cut: clips.filter((c) => c.shortId).length }) : t('state.queued');
          return (
            <li key={s.id} className="pcard" style={{ position: 'relative' }}>
              <Link href={`/highlights/${s.id}`} className="plink" style={{ padding: 0 }}>{s.title}</Link>
              <span className="mono" style={{ fontSize: 13, color: 'var(--muted)' }}>{fmtDur(s.duration_ms)}</span>
              <span className="pixel" style={{ fontSize: 12, color: failed ? 'var(--err)' : running ? 'var(--onair)' : 'var(--accent)' }}>{state}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

async function Upload() {
  await connection();
  return <SourceUpload platform={getSettings().platform} />;
}

export default async function Page() {
  const t = await getTranslations('highlights');
  return (
    <>
      <header style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <h1 className="h1">Highlight Shorts</h1>
        <p className="sub" style={{ maxWidth: '60ch' }}>{t('sub')}</p>
      </header>
      <Suspense fallback={null}><Upload /></Suspense>
      <Suspense fallback={null}><Sources /></Suspense>
    </>
  );
}
