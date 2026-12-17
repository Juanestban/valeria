'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { fmtClock, fmtTokens } from '@/lib/format';
import { useProjectEvents, type Snapshot } from '@/lib/useProjectEvents';

const LEVEL: Record<string, string> = { ok: 'var(--ok)', warn: 'var(--warn)', error: 'var(--err)', info: 'var(--muted)' };
const shortModel = (m: string) => m.replace('claude-', '').replace(/-(\d)-(\d)$/, ' $1.$2').replace(/^\w/, (c) => c.toUpperCase());
const secs = (ms: number) => { const s = Math.max(0, Math.round(ms / 1000)); return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${s % 60} s`; };

export function Progress({ id, initial }: { id: string; initial: Snapshot }) {
  const t = useTranslations();
  const router = useRouter();
  const { snap, logs, live } = useProjectEvents(id, initial);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i); }, []);

  const { stages, project, usage } = snap;
  const failed = stages.find((s) => s.status === 'error');
  const ready = stages.find((s) => s.name === 'preview')?.status === 'done';
  const done = stages.filter((s) => s.status === 'done').length;
  const running = stages.find((s) => s.status === 'running');
  const overall = (done + (running?.progress ?? 0)) / stages.length;
  const headline = failed ? t('progress.failed') : ready ? t('progress.done') : t('progress.working');
  const end = Math.max(...stages.map((s) => s.ended_at ?? 0));

  // Cuando el preview está listo, el editor es el siguiente paso natural.
  useEffect(() => { if (ready && !failed && stages.find((s) => s.name === 'render')?.status === 'pending') router.prefetch(`/projects/${id}/edit`); }, [ready, failed, id, router, stages]);

  return (
    <>
      <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Link href="/projects" className="crumb">{t('progress.crumb')} / {project.title}</Link>
          <h1 className="h1" aria-live="polite">{headline}</h1>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {failed && <button type="button" className="btn" onClick={() => fetch(`/api/projects/${id}/retry`, { method: 'POST' })}>{t('progress.retry')}</button>}
          <Link className={`btn${ready ? ' pri' : ''}`} href={`/projects/${id}/edit`} aria-disabled={!ready}>{t('progress.openEditor')}</Link>
        </div>
      </header>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(overall * 100)} style={{ height: 8, borderRadius: 4, background: 'var(--panel-2)', overflow: 'hidden' }}>
        <div className={running ? 'stripe' : ''} style={{ height: '100%', width: `${overall * 100}%`, background: running ? undefined : failed ? 'var(--err)' : 'var(--accent)', transition: 'width .4s' }} />
      </div>
      {stages.find((s) => s.name === 'idea')?.status === 'waiting' && <IdeaCard id={id} />}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
        <section aria-label={t('editor.stages')} className="card" style={{ flex: '999 1 460px', minWidth: 0, padding: '8px 24px' }}>
          <ol style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {stages.map((s, i) => {
              const color = { done: 'var(--ok)', running: 'var(--warn)', waiting: 'var(--warn)', error: 'var(--err)', pending: 'var(--muted-2)' }[s.status];
              const time = s.started_at ? secs((s.ended_at ?? now) - s.started_at) : '';
              return (
                <li key={s.name} style={{ display: 'flex', gap: 16, padding: '18px 0', borderBottom: i < stages.length - 1 ? '1px solid var(--line)' : 0 }}>
                  <div className={s.status === 'running' ? 'pulse' : ''} style={{ width: 28, height: 28, flexShrink: 0, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: s.status === 'done' ? 'var(--ok)' : 'transparent', color: s.status === 'done' ? 'var(--bg)' : color, border: s.status === 'done' ? 0 : `1.5px solid ${color}` }}>
                    {s.status === 'done'
                      ? <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                      : <span className="mono" style={{ fontSize: 11 }}>{i + 1}</span>}
                  </div>
                  <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
                      <span style={{ fontSize: 16, fontWeight: 600, color: s.status === 'pending' ? 'var(--muted)' : 'var(--text)' }}>{t(`stage.${s.name}`)} <span className="sr">{t(`stage.status.${s.status}`)}</span></span>
                      <span className="mono" style={{ fontSize: 12, color: 'var(--muted-2)' }}>{time}</span>
                    </div>
                    <span className="mono" style={{ fontSize: 12, color: 'var(--muted-2)' }}>{t(`stage.tool.${s.name}`)}</span>
                    {s.detail && s.status !== 'pending' && <span style={{ fontSize: 14, color: s.status === 'error' ? 'var(--err)' : 'var(--text-2)', lineHeight: 1.5, overflowWrap: 'anywhere' }}>{s.detail}</span>}
                    {s.status === 'running' && s.progress > 0 && <div className="bar" style={{ height: 4 }}><i style={{ width: `${s.progress * 100}%`, background: 'var(--warn)' }} /></div>}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
        <aside style={{ flex: '1 1 340px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section aria-label={t('progress.log')} className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderBottom: '1px solid var(--line)' }}>
              <span className="lbl">{t('progress.log')}</span>
              <span className={`pill ${live ? 's-done' : 's-running'}`}><span className="dot" />{t(live ? 'progress.live' : 'progress.offline')}</span>
            </div>
            <div className="mono" role="log" style={{ padding: '14px 16px', fontSize: 12, lineHeight: 1.9, color: 'var(--muted)', background: 'var(--bg)', maxHeight: 360, overflowY: 'auto', display: 'flex', flexDirection: 'column-reverse' }}>
              <div>
                {logs.map((g) => <div key={g.id}><span style={{ color: 'var(--faint)' }}>{fmtClock(g.created_at)}</span>  <span style={{ color: LEVEL[g.level] ?? 'var(--muted)' }}>{g.message}</span></div>)}
                {running && <div><span style={{ color: 'var(--faint)' }}>{fmtClock(now)}</span>  <span style={{ color: 'var(--text)' }}>{t(`stage.${running.name}`)}…</span><span className="caret" style={{ color: 'var(--accent)' }}>▍</span></div>}
              </div>
            </div>
          </section>
          <section aria-label={t('progress.run')} className="card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <span className="lbl">{t('progress.run')}</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              {usage.map((u) => (
                <div key={u.key} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span style={{ fontSize: 12, color: 'var(--muted-2)' }}>{shortModel(u.key)}</span>
                  <span className="mono" style={{ fontSize: 20 }}>{fmtTokens(u.input + u.output + u.cacheRead + u.cacheWrite)}</span>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--muted-2)' }}>{t('progress.cached', { n: fmtTokens(u.cacheRead) })}</span>
                </div>
              ))}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}><span style={{ fontSize: 12, color: 'var(--muted-2)' }}>Whisper</span><span className="mono" style={{ fontSize: 20 }}>{t('progress.once')}</span><span className="mono" style={{ fontSize: 11, color: 'var(--muted-2)' }}>{t('progress.local')}</span></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}><span style={{ fontSize: 12, color: 'var(--muted-2)' }}>{t('progress.elapsed')}</span><span className="mono" style={{ fontSize: 20 }}>{secs((running || !end ? now : end) - project.created_at)}</span><span className="mono" style={{ fontSize: 11, color: 'var(--muted-2)' }}>{t('progress.sinceUpload')}</span></div>
            </div>
            <Link href="/metrics" style={{ fontSize: 14, color: 'var(--accent)' }}>{t('progress.allMetrics')}</Link>
          </section>
        </aside>
      </div>
    </>
  );
}

/** Etapa Idea: la propuesta de Valeria, editable, y la decisión del usuario antes del plan. */
function IdeaCard({ id }: { id: string }) {
  const t = useTranslations('idea');
  const [idea, setIdea] = useState<{ original: string; suggestion: string } | null>(null);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    fetch(`/api/projects/${id}/idea`).then((r) => r.json()).then((d) => { if (d) { setIdea(d); setText(d.suggestion); } });
  }, [id]);
  const choose = async (action: 'accept' | 'original' | 'regenerate') => {
    setSending(true); setError(false);
    const r = await fetch(`/api/projects/${id}/idea`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action, prompt: text }) });
    if (!r.ok) { setError(true); setSending(false); }
  };
  return (
    <section aria-labelledby="idea-t" className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <h2 id="idea-t" style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>{t('title')}</h2>
        <p style={{ margin: 0, fontSize: 14, color: 'var(--muted)', lineHeight: 1.5, maxWidth: '70ch' }}>{t('sub')}</p>
      </div>
      {!idea ? <p style={{ margin: 0, color: 'var(--muted)' }}>{t('loading')}</p> : (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '12px 14px', borderRadius: 12, background: 'var(--bg)' }}>
            <span className="lbl">{t('yours')}</span>
            <span style={{ fontSize: 14, color: 'var(--text-2)', whiteSpace: 'pre-wrap' }}>{idea.original.trim() || t('empty')}</span>
          </div>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span className="lbl">{t('mine')}</span>
            <textarea className="textarea" rows={12} value={text} onChange={(e) => setText(e.target.value)} disabled={sending} style={{ lineHeight: 1.6, resize: 'vertical' }} />
          </label>
          {error && <p role="alert" style={{ margin: 0, color: 'var(--err)', fontSize: 14 }}>{t('error')}</p>}
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn" disabled={sending} onClick={() => choose('regenerate')}>{t('regenerate')}</button>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="btn" disabled={sending} onClick={() => choose('original')}>{t('original')}</button>
              <button type="button" className="btn pri" disabled={sending || !text.trim()} onClick={() => choose('accept')}>{t('accept')}</button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
