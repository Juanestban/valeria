import Link from 'next/link';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { getFormatter, getTranslations } from 'next-intl/server';
import { getStages, listProjects } from '@valeria/core';
import { ProjectGrid, type Card } from '@/components/ProjectGrid';
import { fmtDur } from '@/lib/format';
import { IconPlus } from '@/lib/icons';
import { summarize } from '@/lib/project';

async function Projects() {
  await connection();
  const t = await getTranslations();
  const format = await getFormatter();
  const now = new Date();
  const cards: Card[] = listProjects().map((p) => {
    const s = summarize(getStages(p.id));
    const id = p.id;
    return {
      id, title: p.title, platform: p.platform, dur: fmtDur(p.output_ms ?? p.duration_ms), state: s.state,
      stageName: s.current.name, stageStatus: s.current.status, when: format.relativeTime(p.updated_at, now), renderProgress: s.renderProgress,
      thumb: `/api/projects/${id}/media/${s.state === 'ready' ? 'output.mp4' : p.source_file}#t=1`,
      href: s.state === 'ready' ? `/projects/${id}/export` : ['plan', 'preview', 'render'].includes(s.current.name) && s.state !== 'failed' ? `/projects/${id}/edit` : `/projects/${id}`,
    };
  });
  const running = cards.filter((c) => c.state === 'rendering' || (c.state === 'editing' && c.stageStatus === 'running')).length;
  const latest = cards.find((c) => c.state === 'ready');
  return (
    <>
      <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <h1 className="h1">{t('projects.title')}</h1>
          <p className="sub">{t('projects.count', { count: cards.length })}{running ? ` · ${t('projects.running', { count: running })}` : ''}</p>
        </div>
        <Link className="btn pri" href="/new"><IconPlus />{t('nav.new')}</Link>
      </header>
      {latest && (
        <section aria-label={t('app.name')} className="card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
          <div aria-hidden="true" style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--accent)', color: 'var(--on-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>V</div>
          <p style={{ margin: 0, flex: '1 1 320px', fontSize: 15, lineHeight: 1.5, color: 'var(--text-2)' }}>{t('projects.latest', { title: latest.title, dur: latest.dur })}</p>
          <Link className="btn" href={latest.href}>{t('projects.seeResult')}</Link>
        </section>
      )}
      {cards.length ? <ProjectGrid cards={cards} /> : (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14 }}>
          <p className="sub">{t('projects.empty')}</p>
          <Link className="btn pri" href="/new"><IconPlus />{t('nav.new')}</Link>
        </div>
      )}
    </>
  );
}

export default function Page() {
  return <Suspense fallback={null}><Projects /></Suspense>;
}
