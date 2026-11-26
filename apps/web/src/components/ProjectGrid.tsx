'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import type { ProjectState } from '@/lib/project';
import { IconSearch } from '@/lib/icons';

export interface Card {
  id: string; title: string; platform: string; dur: string; state: ProjectState;
  stageName: string; stageStatus: string; when: string; renderProgress: number | null; thumb: string; href: string;
}

const FILTERS = ['all', 'editing', 'rendering', 'ready', 'failed'] as const;
const PILL: Record<ProjectState, string> = { editing: 's-pending', rendering: 's-running', ready: 's-done', failed: 's-error' };

export function ProjectGrid({ cards }: { cards: Card[] }) {
  const t = useTranslations();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('all');
  const [q, setQ] = useState('');
  const shown = cards.filter((c) => (filter === 'all' || c.state === filter) && c.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <div role="group" aria-label={t('projects.filter')} style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {FILTERS.map((f) => {
            const n = f === 'all' ? cards.length : cards.filter((c) => c.state === f).length;
            if (f === 'failed' && !n) return null;
            return (
              <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {t(`projects.${f === 'all' ? 'all' : f}`)} <span className="mono" style={{ fontSize: 12, opacity: 0.7 }}>{n}</span>
              </button>
            );
          })}
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 44, padding: '0 14px', borderRadius: 10, border: '1px solid var(--line-2)', background: 'var(--panel)', color: 'var(--muted-2)', minWidth: 240 }}>
          <IconSearch /><span className="sr">{t('projects.search')}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('projects.searchPh')} style={{ flexGrow: 1, background: 'transparent', border: 0, outline: 'none', color: 'var(--text)', font: '14px var(--sans)' }} />
        </label>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 20 }}>
        {shown.map((c) => (
          <Link key={c.id} href={c.href} className="pcard">
            <div style={{ borderRadius: 10, overflow: 'hidden', background: '#000', aspectRatio: '9 / 16', position: 'relative' }}>
              <video className="thumb" src={c.thumb} preload="metadata" muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 12, bottom: 'auto', display: 'flex', justifyContent: 'space-between' }}>
                <span className="pill" style={{ background: 'rgba(13,14,16,.72)', color: '#ECEDEF' }}>{t(`platform.${c.platform}Short`)}</span>
                <span className="pill mono" style={{ background: 'rgba(13,14,16,.72)', color: '#ECEDEF' }}>{c.dur}</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '0 4px 4px' }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>{c.title}</span>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span className={`pill ${PILL[c.state]}`}><span className="dot" />{c.state === 'ready' ? t('stage.status.done') : `${t(`stage.${c.stageName}`)}${c.renderProgress != null ? ` ${Math.round(c.renderProgress * 100)} %` : ''}`}</span>
                <span style={{ fontSize: 12, color: 'var(--muted-2)' }}>{c.when}</span>
              </div>
              {c.renderProgress != null && <div className="bar" style={{ height: 4 }}><i style={{ width: `${c.renderProgress * 100}%`, background: 'var(--warn)' }} /></div>}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
