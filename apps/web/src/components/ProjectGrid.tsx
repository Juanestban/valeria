'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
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
  const router = useRouter();
  const [menu, setMenu] = useState<string | null>(null);
  const [del, setDel] = useState<Card | null>(null);
  const [toast, setToast] = useState('');
  const [err, setErr] = useState('');
  const dlg = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (del) dlg.current?.showModal(); else dlg.current?.close(); }, [del]);
  useEffect(() => {
    if (!menu) return;
    const close = (e: Event) => { if (e instanceof KeyboardEvent ? e.key === 'Escape' : !(e.target as Element).closest('.pmenu, .dots')) setMenu(null); };
    document.addEventListener('keydown', close); document.addEventListener('pointerdown', close);
    return () => { document.removeEventListener('keydown', close); document.removeEventListener('pointerdown', close); };
  }, [menu]);
  const confirmDelete = async () => {
    if (!del) return;
    const r = await fetch(`/api/projects/${del.id}`, { method: 'DELETE' });
    if (!r.ok) { setErr(t('projects.deleteError', { msg: r.status === 409 ? t('projects.busy') : String(r.status) })); return; }
    setToast(t('projects.deleted', { title: del.title })); setDel(null); setErr('');
    router.refresh();
    setTimeout(() => setToast(''), 4000);
  };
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
        {shown.map((c) => {
          const busy = c.state === 'rendering' || c.stageStatus === 'running';
          return (
            <div key={c.id} className="pcard">
              <div style={{ borderRadius: 10, overflow: 'hidden', background: '#000', aspectRatio: '9 / 16', position: 'relative' }}>
                <video className="thumb" src={c.thumb} preload="metadata" muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 12, bottom: 'auto', display: 'flex', justifyContent: 'space-between' }}>
                  <span className="pill" style={{ background: 'rgba(13,14,16,.72)', color: '#ECEDEF' }}>{t(`platform.${c.platform}Short`)}</span>
                  <span className="pill mono" style={{ background: 'rgba(13,14,16,.72)', color: '#ECEDEF' }}>{c.dur}</span>
                </div>
                <button type="button" className="dots" aria-label={t('projects.options', { title: c.title })} aria-haspopup="menu" aria-expanded={menu === c.id} onClick={() => setMenu(menu === c.id ? null : c.id)}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="19" cy="12" r="1.8" /></svg>
                </button>
              </div>
              {/* Enlace extendido (::after cubre la tarjeta): el botón ⋯ no queda anidado dentro de un <a>. */}
              <Link href={c.href} className="plink">{c.title}</Link>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '0 4px 4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span className={`pill ${PILL[c.state]}`}><span className="dot" />{c.state === 'ready' ? t('stage.status.done') : `${t(`stage.${c.stageName}`)}${c.renderProgress != null ? ` ${Math.round(c.renderProgress * 100)} %` : ''}`}</span>
                  <span style={{ fontSize: 12, color: 'var(--muted-2)' }}>{c.when}</span>
                </div>
                {c.renderProgress != null && <div className="bar" style={{ height: 4 }}><i style={{ width: `${c.renderProgress * 100}%`, background: 'var(--warn)' }} /></div>}
              </div>
              {menu === c.id && (
                <div className="pmenu" role="menu">
                  <Link role="menuitem" href={c.href}>{t('projects.open')}</Link>
                  <hr />
                  <button type="button" role="menuitem" className="danger" disabled={busy} autoFocus onClick={() => { setMenu(null); setErr(''); setDel(c); }}>
                    {busy ? t('projects.busy') : t('projects.delete')}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <dialog ref={dlg} className="dlg" aria-labelledby="del-t" onClose={() => setDel(null)}>
        {del && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 id="del-t" style={{ margin: 0, fontSize: 17, fontWeight: 600 }}>{t('projects.deleteTitle', { title: del.title })}</h2>
            <p className="sub" style={{ fontSize: 14 }}>{t('projects.deleteIntro')}</p>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>
              <li>{t('projects.deleteA')}</li><li>{t('projects.deleteB')}</li><li>{t('projects.deleteC')}</li>
            </ul>
            <p className="sub" style={{ fontSize: 14 }}>{t('projects.deleteKeep')}</p>
            {err && <p role="alert" style={{ margin: 0, fontSize: 14, color: 'var(--err)' }}>{err}</p>}
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
              <button type="button" className="btn" autoFocus onClick={() => setDel(null)}>{t('projects.cancel')}</button>
              <button type="button" className="btn danger" onClick={confirmDelete}>{t('projects.confirmDelete')}</button>
            </div>
          </div>
        )}
      </dialog>
      {toast && <div role="status" className="toast">{toast}</div>}
    </>
  );
}
