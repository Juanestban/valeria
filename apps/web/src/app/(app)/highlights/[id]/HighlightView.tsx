'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { fmtDur } from '@/lib/format';
import { useProjectEvents, type Snapshot } from '@/lib/useProjectEvents';

const CAPTIONS = ['pop', 'frase', 'karaoke', 'clasico'] as const;
const STEPS = ['transcribe', 'context', 'idea'] as const;

export function HighlightView({ id, initial, caption: defCaption, muapi }: { id: string; initial: Snapshot; caption: string; muapi: boolean }) {
  const t = useTranslations('highlights');
  const tc = useTranslations('captions');
  const { snap } = useProjectEvents(id, initial);
  const { project, stages } = snap;
  const clips = snap.clips ?? [];
  const bars = snap.bars ?? [];
  const dur = project.duration_ms ?? 1;
  // Por defecto: los de 70+ que aún no son short. El usuario ajusta.
  const [off, setOff] = useState<Record<number, boolean>>({});
  const picked = clips.filter((c) => !c.shortId && (off[c.idx] ?? c.score < 70) === false);
  const [caption, setCaption] = useState(CAPTIONS.includes(defCaption as never) ? defCaption : 'pop');
  const [crop, setCrop] = useState(true);
  const [cinematic, setCinematic] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const failed = stages.find((s) => s.status === 'error');
  const cutting = stages.find((s) => s.name === 'plan')?.status === 'running';
  const analyzing = !failed && !clips.length;

  const prepare = async () => {
    setSending(true); setError('');
    const r = await fetch(`/api/highlights/${id}/cut`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clips: picked.map((c) => c.idx), captionPreset: caption, crop916: crop, cinematic }),
    }).catch(() => null);
    setSending(false);
    if (!r?.ok) setError(t('prepareError', { msg: r ? String(r.status) : t('network') }));
  };

  return (
    <>
      <header style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: '24px 48px', alignItems: 'end' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Link href="/highlights" className="crumb">Highlight Shorts /</Link>
          <h1 className="h1" style={{ fontSize: 'clamp(34px, 4.4vw, 56px)' }}>{project.title}</h1>
        </div>
        <section aria-label={t('status')} className="strip" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 500 }}>{t('source')}</span>
            <span className="mono" style={{ fontSize: 13, color: 'var(--muted)' }}>{fmtDur(project.duration_ms)}{project.width ? ` · ${project.width}×${project.height}` : ''}</span>
          </div>
          <ol aria-live="polite" style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '6px 18px', fontSize: 14 }}>
            {STEPS.map((n) => {
              const s = stages.find((x) => x.name === n)!;
              const color = { done: 'var(--ok)', running: 'var(--onair)', error: 'var(--err)', waiting: 'var(--warn)', pending: 'var(--muted)' }[s.status];
              return <li key={n} style={{ color }}>{t(`step.${n}`)}: {s.status === 'running' && s.progress ? `${Math.round(s.progress * 100)} %` : t(`stepStatus.${s.status}`)}{s.status === 'done' && n === 'idea' ? ` · ${clips.length}` : ''}</li>;
            })}
          </ol>
          {failed && (
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <span role="alert" style={{ color: 'var(--err)', fontSize: 14, flex: '1 1 200px' }}>{failed.detail}</span>
              <button type="button" className="btn" onClick={() => fetch(`/api/projects/${id}/retry`, { method: 'POST' })}>{t('retry')}</button>
            </div>
          )}
        </section>
      </header>

      {analyzing && <p className="sub">{t('analyzing')}</p>}

      {clips.length > 0 && (
        <>
          <section aria-labelledby="tl" className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12, borderRadius: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <h2 id="tl" className="pixel" style={{ margin: 0, fontSize: 18 }}>{t('where')}</h2>
              <span style={{ fontSize: 13, color: 'var(--muted)' }}>{t('whereHint')}</span>
            </div>
            <div aria-hidden="true" style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 72 }}>
              {bars.map((b, i) => {
                // Barra azul si su tramo de tiempo cae dentro de algún momento propuesto.
                const at = ((i + 0.5) / bars.length) * dur;
                const hit = clips.some((c) => at >= c.startMs && at <= c.endMs);
                return <i key={i} style={{ flex: 1, height: `${8 + b * 92}%`, background: hit ? 'var(--accent)' : 'var(--line-3)', borderRadius: '2px 2px 0 0' }} />;
              })}
            </div>
            <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--muted)' }}>
              {[0, 0.25, 0.5, 0.75, 1].map((f) => <span key={f}>{fmtDur(dur * f)}</span>)}
            </div>
          </section>

          <section aria-label={t('options')} style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 24px', alignItems: 'center' }}>
            <span style={{ fontWeight: 500 }}>{t('forAll')}</span>
            <div role="group" aria-label={t('captionStyle')} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {CAPTIONS.map((c) => <button key={c} type="button" className="chip" aria-pressed={caption === c} onClick={() => setCaption(c)}>{tc(c)}</button>)}
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
              <input type="checkbox" checked={crop} onChange={(e) => setCrop(e.target.checked)} style={{ width: 20, height: 20, accentColor: 'var(--accent)' }} />{t('crop')}
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
              <input type="checkbox" checked={cinematic} onChange={(e) => setCinematic(e.target.checked)} style={{ width: 20, height: 20, accentColor: 'var(--accent)' }} />
              {t('cinematic')}<span style={{ color: 'var(--muted)', fontSize: 13 }}>{muapi ? t('cinematicAi') : t('cinematicLocal')}</span>
            </label>
          </section>

          <ul className="hgrid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 380px), 1fr))' }}>
            {clips.map((c) => {
              const on = !c.shortId && (off[c.idx] ?? c.score < 70) === false;
              return (
                <li key={c.idx} style={{ padding: 16, display: 'grid', gridTemplateColumns: '112px minmax(0, 1fr)', gap: 16 }}>
                  <video src={`/api/projects/${id}/media/${project.source_file}#t=${c.startMs / 1000},${c.endMs / 1000}`} preload="metadata" muted playsInline controls
                    aria-label={t('preview', { hook: c.hook })} style={{ width: 112, aspectRatio: '9 / 16', objectFit: 'cover', borderRadius: 8, background: '#000' }} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                      <span className="pixel" style={{ fontSize: 28, lineHeight: 1, color: c.score >= 80 ? 'var(--accent)' : 'var(--muted)' }} aria-label={t('score', { n: c.score })}>{c.score}</span>
                      <span className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>{fmtDur(c.startMs)} · {Math.round((c.endMs - c.startMs) / 1000)} s</span>
                    </div>
                    <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, lineHeight: 1.35 }}>{c.hook}</h3>
                    {c.why && <p style={{ margin: 0, fontSize: 13, lineHeight: 1.45, color: 'var(--muted)' }}>{c.why}</p>}
                    <div style={{ marginTop: 'auto', display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                      {c.shortId
                        ? <Link className="btn" href={`/projects/${c.shortId}`}>{t('openShort')}</Link>
                        : <button type="button" className="chip" aria-pressed={on} onClick={() => setOff({ ...off, [c.idx]: on })}>{on ? t('included') : t('include')}</button>}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)' }}>{t('scoreHint')}</p>

          <div className="strip" style={{ position: 'sticky', bottom: 16, background: 'color-mix(in srgb, var(--panel) 92%, transparent)', backdropFilter: 'blur(10px)', justifyContent: 'space-between' }}>
            <span aria-live="polite">{t('selected', { n: picked.length, total: clips.filter((c) => !c.shortId).length, min: Math.max(1, Math.round(picked.reduce((a, c) => a + c.endMs - c.startMs, 0) / 60000)) })}</span>
            {error && <span role="alert" style={{ color: 'var(--err)', fontSize: 14 }}>{error}</span>}
            <button type="button" className="btn pri" disabled={!picked.length || sending || cutting} onClick={prepare}>
              {cutting ? t('preparing') : t('prepare', { n: picked.length })}
            </button>
          </div>
        </>
      )}
    </>
  );
}
