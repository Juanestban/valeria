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
  const live = cards.find((c) => c.state === 'rendering');
  return (
    <>
      <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h1 className="h1">{t('projects.title')}</h1>
          <p className="sub">{t('projects.count', { count: cards.length })}{running ? ` · ${t('projects.running', { count: running })}` : ''}</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <Link className="btn" href="/highlights">{t('projects.fromLong')}</Link>
          <Link className="btn pri" href="/new"><IconPlus />{t('nav.new')}</Link>
        </div>
      </header>
      {live && (
        <section aria-label={t('projects.inProgress')} className="strip">
          <span className="onair">{t('projects.rendering')}</span>
          <span style={{ flex: '1 1 260px' }}>{live.title}</span>
          <div style={{ flex: '1 1 220px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="bar" style={{ flex: 1 }}><i style={{ width: `${(live.renderProgress ?? 0) * 100}%`, background: 'var(--onair)' }} /></div>
            <span className="mono" style={{ fontSize: 13 }}>{Math.round((live.renderProgress ?? 0) * 100)} %</span>
          </div>
          <Link href={live.href} style={{ color: 'var(--accent)', fontSize: 14 }}>{t('projects.seeProgress')}</Link>
        </section>
      )}
      {cards.length ? <ProjectGrid cards={cards} /> : (
        <div className="strip" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
          <p className="sub">{t('projects.empty')}</p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link className="btn pri" href="/new"><IconPlus />{t('nav.new')}</Link>
            <Link className="btn" href="/highlights">{t('projects.fromLong')}</Link>
          </div>
        </div>
      )}
    </>
  );
}

export default function Page() {
  return <Suspense fallback={null}><Projects /></Suspense>;
}
