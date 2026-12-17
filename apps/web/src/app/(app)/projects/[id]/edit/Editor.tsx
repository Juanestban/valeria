'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Player, type PlayerRef } from '@remotion/player';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { diffEdl, outputDurationMs, PLATFORMS, safeOf, toOutputMs, type Edl, type Platform, type Safe, type Word } from '@valeria/core/edl';
import { fmt, toSentences } from '@valeria/core/context';
import { durationInFrames, Edit, VIDEO } from '@valeria/video';
import { fmtDur } from '@/lib/format';
import { IconSend } from '@/lib/icons';
import { SafeZone } from '@/components/SafeZone';
import { useProjectEvents, type Snapshot } from '@/lib/useProjectEvents';

export interface Files { edl: Edl | null; prevEdl: Edl | null; words: Word[]; context: string; hasOutput: boolean; hasProposal: boolean }
const SUGGEST = ['pace', 'intro', 'color', 'bigger'] as const;
const pct = (n: number) => `${n * 100}%`;

export function Editor({ id, initial, files: initialFiles }: { id: string; initial: Snapshot; files: Files }) {
  const t = useTranslations();
  const router = useRouter();
  const { snap } = useProjectEvents(id, initial);
  const [files, setFiles] = useState(initialFiles);
  const [msg, setMsg] = useState('');
  const [tab, setTab] = useState<'transcript' | 'context' | 'edl'>('transcript');
  const [safe, setSafe] = useState(true);
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);
  const player = useRef<PlayerRef>(null);
  const chatEnd = useRef<HTMLDivElement>(null);

  const { project, stages, messages } = snap;
  const plan = stages.find((s) => s.name === 'plan')!;
  const render = stages.find((s) => s.name === 'render')!;
  const busy = plan.status === 'running' || sent;
  const edl = files.edl;
  const platform = project.platform as Platform;
  const [sz, setSz] = useState<Safe>(() => safeOf({ platform, safe: initialFiles.edl?.safe }));
  const [szDirty, setSzDirty] = useState(false);
  const savedSafe = edl?.safe;
  useEffect(() => { if (!szDirty) setSz(safeOf({ platform, safe: savedSafe })); }, [savedSafe, platform, szDirty]);
  const editSz = (v: Safe) => { setSz(v); setSzDirty(true); setNote(''); };
  const saveSz = async () => {
    const same = (['top', 'bottom', 'side'] as const).every((k) => sz[k] === PLATFORMS[platform].safe[k]);
    const r = await fetch(`/api/projects/${id}/edl`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'safe', safe: same ? null : sz }) });
    if (r.ok) { setFiles(await r.json()); setSzDirty(false); setNote(t('editor.safeZone.saved')); }
  };
  const presetOf = (Object.keys(PLATFORMS) as Platform[]).find((k) => (['top', 'bottom', 'side'] as const).every((x) => PLATFORMS[k].safe[x] === sz[x]));

  // Cuando el agente termina una revisión, recargo EDL y archivos.
  const lastMsg = messages[messages.length - 1]?.id ?? 0;
  useEffect(() => {
    fetch(`/api/projects/${id}/edl`).then((r) => r.json()).then((f: Files) => { setFiles(f); setSent(false); });
  }, [id, lastMsg, plan.status]);
  useEffect(() => { const el = chatEnd.current; if (el) el.scrollTop = el.scrollHeight; }, [messages.length, busy]);
  useEffect(() => { if (render.status === 'done' && files.hasOutput) router.prefetch(`/projects/${id}/export`); }, [render.status, files.hasOutput, id, router]);

  const send = async (text: string) => {
    if (!text.trim() || busy) return;
    setSent(true); setNote(''); setMsg('');
    const r = await fetch(`/api/projects/${id}/chat`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text }) });
    if (!r.ok) setSent(false);
  };
  const decide = async (action: 'apply' | 'discard') => {
    const r = await fetch(`/api/projects/${id}/edl`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action }) });
    setFiles(await r.json());
    setNote(t(action === 'apply' ? 'editor.applied' : 'editor.discarded'));
  };
  const startRender = async () => { await fetch(`/api/projects/${id}/render`, { method: 'POST' }); };

  const src = `/api/projects/${id}/media/${project.source_file}`;
  const frames = edl ? durationInFrames(edl, VIDEO.fps) : 1;
  const outMs = edl ? outputDurationMs(edl.keep) : 0;
  const diff = useMemo(() => (files.hasProposal && files.prevEdl && edl ? diffEdl(files.prevEdl, edl) : []), [files, edl]);
  const lines = useMemo(() => toSentences(files.words).map((l) => ({
    ...l, kept: edl ? edl.keep.some((r) => l.startMs < r.endMs && l.endMs > r.startMs) : true,
  })), [files.words, edl]);
  const seek = (ms: number) => { const o = edl ? toOutputMs(edl.keep, ms) : null; if (o !== null) player.current?.seekTo(Math.round((o / 1000) * VIDEO.fps)); };

  const lastAssistant = [...messages].reverse().find((m) => m.role === 'assistant')?.id;

  return (
    <>
      <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
          <Link href="/projects" className="crumb">{t('progress.crumb')} /</Link>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>{project.title}</h1>
          <span className="pill" style={{ background: 'var(--panel-2)', color: 'var(--text-2)' }}>{t(`platform.${platform}`)}</span>
          <span className={`pill s-${plan.status === 'done' ? 'pending' : plan.status}`}><span className="dot" />{busy ? t('editor.thinking') : t(`stage.status.${plan.status}`)}</span>
          <span className="mono" style={{ fontSize: 13, color: 'var(--muted)' }}>{fmtDur(project.duration_ms)} → <span style={{ color: 'var(--text)' }}>{fmtDur(outMs)}</span></span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link className="btn" href={`/projects/${id}`}>{t('editor.stages')}</Link>
          {render.status === 'done' && files.hasOutput
            ? <Link className="btn pri" href={`/projects/${id}/export`}>{t('export.title')}</Link>
            : <button type="button" className="btn pri" disabled={!edl || busy || render.status === 'running'} onClick={startRender}>
              {render.status === 'running' ? t('editor.rendering', { pct: Math.round(render.progress * 100) }) : t('editor.render')}
            </button>}
        </div>
      </header>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'stretch' }}>
        <section aria-label="Preview" className="card" style={{ flex: '1 1 300px', padding: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: 300, aspectRatio: '9 / 16', borderRadius: 20, overflow: 'hidden', background: '#000' }}>
            {edl ? (
              <Player
                ref={player} component={Edit} inputProps={{ edl: { ...edl, safe: sz }, words: files.words, src }}
                durationInFrames={frames} fps={VIDEO.fps} compositionWidth={VIDEO.width} compositionHeight={VIDEO.height}
                style={{ width: '100%', height: '100%' }} controls acknowledgeRemotionLicense
              />
            ) : <p style={{ position: 'absolute', inset: 0, margin: 0, padding: 24, display: 'flex', alignItems: 'center', textAlign: 'center', color: 'var(--muted)', fontSize: 14 }}>{t('editor.noPreview')}</p>}
            {safe && edl && <SafeZone sz={sz} onChange={editSz} labels={{ top: t('editor.safeZone.handleTop'), bottom: t('editor.safeZone.handleBottom'), side: t('editor.safeZone.handleSide') }} />}
          </div>
          <div style={{ width: '100%', maxWidth: 300, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 44, fontSize: 14, color: 'var(--text-2)' }}>
              {t('editor.showSafe')}
              <button type="button" role="switch" aria-checked={safe} aria-label={t('editor.showSafe')} className="tog" onClick={() => setSafe(!safe)}><span /></button>
            </div>
            {safe && edl && (
              <>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.45, color: 'var(--muted)' }}>{t('editor.safeZone.hint')}</p>
                <div role="group" aria-label={t('editor.safeZone.start')} style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {(Object.keys(PLATFORMS) as Platform[]).map((k) => <button key={k} type="button" className="chip" aria-pressed={presetOf === k} onClick={() => editSz(PLATFORMS[k].safe)}>{t(`platform.${k}`)}</button>)}
                  {!presetOf && <span className="chip" style={{ cursor: 'default', background: 'var(--text)', color: 'var(--bg)', borderColor: 'var(--text)' }}>{t('editor.safeZone.custom')}</span>}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
                  {(['top', 'bottom', 'side'] as const).map((k) => (
                    <label key={k} style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, color: 'var(--muted)' }}>{t(`editor.safeZone.${k}`)}
                      <span className="input mono" style={{ display: 'flex', alignItems: 'center', gap: 4, minHeight: 40, padding: '0 10px' }}>
                        <input type="number" min={0} max={40} step={1} value={Math.round(sz[k] * 100)} style={{ width: '100%', minWidth: 0, border: 0, background: 'transparent', color: 'var(--text)', font: 'inherit' }}
                          onChange={(e) => { const v = Number(e.target.value); if (Number.isFinite(v)) editSz({ ...sz, [k]: Math.min(40, Math.max(0, v)) / 100 }); }} />%
                      </span>
                    </label>
                  ))}
                </div>
                <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{t('editor.safeZone.area', { w: Math.round((1 - 2 * sz.side) * 100), h: Math.round((1 - sz.top - sz.bottom) * 100) })}</span>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <button type="button" className="btn" onClick={() => editSz(PLATFORMS[platform].safe)}>{t('editor.safeZone.reset')}</button>
                  <button type="button" className="btn pri" disabled={!szDirty} onClick={saveSz}>{t('editor.safeZone.save')}</button>
                </div>
              </>
            )}
          </div>
        </section>

        <section aria-label="Chat" className="card" style={{ flex: '999 1 400px', minWidth: 0, padding: 0, display: 'flex', flexDirection: 'column', maxHeight: 640 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 18px', borderBottom: '1px solid var(--line)' }}>
            <div aria-hidden="true" style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--accent)', color: 'var(--on-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 }}>V</div>
            <span style={{ fontWeight: 600 }}>{t('app.name')}</span><span className="mono" style={{ fontSize: 12, color: 'var(--muted-2)' }}>{t('editor.context')}</span>
          </div>
          <div ref={chatEnd} role="log" aria-live="polite" style={{ flexGrow: 1, minHeight: 0, overflowY: 'auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {messages.filter((m) => m.content !== '↩︎').map((m) => (
              <div key={m.id} style={{ display: 'contents' }}>
                <div className={`bubble${m.role === 'user' ? ' me' : ''}`}>{m.content}</div>
                {m.id === lastAssistant && diff.length > 0 && (
                  <div style={{ maxWidth: '92%', padding: 14, borderRadius: 14, background: 'var(--panel)', border: '1px solid var(--line-2)', display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div className="mono" style={{ fontSize: 12, lineHeight: 1.8, padding: '10px 12px', borderRadius: 8, background: 'var(--bg)', overflowX: 'auto' }}>
                      {diff.slice(0, 14).map((d, i) => <div key={i} style={{ color: d.sign === '+' ? 'var(--ok)' : 'var(--err)', whiteSpace: 'pre' }}>{d.sign === '+' ? '+' : '−'} {d.text}</div>)}
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button type="button" className="btn pri" onClick={() => decide('apply')}>{t('editor.apply')}</button>
                      <button type="button" className="btn" onClick={() => decide('discard')}>{t('editor.discard')}</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
            {note && <span style={{ fontSize: 13, color: 'var(--ok)' }}>{note}</span>}
            {busy && <div className="bubble" style={{ color: 'var(--muted)' }}>{t('editor.thinking')}<span className="caret" style={{ color: 'var(--accent)' }}>▍</span></div>}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(msg); }} style={{ padding: '14px 18px', borderTop: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {SUGGEST.map((s) => <button key={s} type="button" className="chip" disabled={busy} onClick={() => send(t(`editor.suggest.${s}`))}>{t(`editor.suggest.${s}`)}</button>)}
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
              <label htmlFor="msg" className="sr">{t('editor.msgLabel')}</label>
              <textarea
                id="msg" rows={2} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={t('editor.msgPh')} className="textarea"
                style={{ minHeight: 0, resize: 'none', borderRadius: 12, background: 'var(--bg)' }}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(msg); } }}
              />
              <button type="submit" className="icon-btn" aria-label={t('editor.send')} disabled={busy || !msg.trim()} style={{ background: 'var(--accent)', borderColor: 'var(--accent)', color: 'var(--on-accent)' }}><IconSend /></button>
            </div>
          </form>
        </section>

        <section aria-label={t('editor.tabs.transcript')} className="card" style={{ flex: '1 1 320px', minWidth: 0, padding: 0, display: 'flex', flexDirection: 'column', maxHeight: 640 }}>
          <div role="tablist" style={{ display: 'flex', gap: 4, padding: 10, borderBottom: '1px solid var(--line)' }}>
            {(['transcript', 'context', 'edl'] as const).map((k) => <button key={k} type="button" role="tab" aria-selected={tab === k} className="tab" onClick={() => setTab(k)}>{t(`editor.tabs.${k}`)}</button>)}
          </div>
          <div role="tabpanel" style={{ overflowY: 'auto', flexGrow: 1 }}>
            {tab === 'transcript' && (
              <ol style={{ margin: 0, padding: 10, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 2 }}>
                {lines.map((l, i) => (
                  <li key={i}>
                    <button type="button" onClick={() => seek(l.startMs)} style={{ display: 'flex', gap: 12, width: '100%', padding: '8px 10px', borderRadius: 8, border: 0, background: 'transparent', cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>
                      <span className="mono" style={{ flexShrink: 0, fontSize: 12, color: 'var(--muted-2)', paddingTop: 2 }}>{fmt(l.startMs).slice(0, 5)}</span>
                      <span style={{ fontSize: 14, lineHeight: 1.5, color: l.kept ? 'var(--text-2)' : 'var(--faint)', textDecoration: l.kept ? 'none' : 'line-through' }}>{l.text}</span>
                    </button>
                  </li>
                ))}
              </ol>
            )}
            {tab === 'context' && <pre className="mono" style={{ margin: 0, padding: 16, fontSize: 12, lineHeight: 1.7, color: 'var(--text-2)', whiteSpace: 'pre-wrap' }}>{files.context}</pre>}
            {tab === 'edl' && <pre className="mono" style={{ margin: 0, padding: 16, fontSize: 12, lineHeight: 1.7, color: 'var(--text-2)', whiteSpace: 'pre-wrap' }}>{JSON.stringify(edl, null, 2)}</pre>}
          </div>
        </section>
      </div>

      {edl && <Timeline edl={edl} outMs={outMs} />}
    </>
  );
}

function Timeline({ edl, outMs }: { edl: Edl; outMs: number }) {
  const t = useTranslations('editor');
  const total = Math.max(1, edl.source.durationMs);
  const at = (ms: number) => pct(ms / total);
  const ticks = Array.from({ length: 7 }, (_, i) => (total / 6) * i);
  const rows: { name: string; items: { s: number; e: number; c: string; label?: string }[] }[] = [
    { name: t('kept'), items: edl.keep.map((r) => ({ s: r.startMs, e: r.endMs, c: 'var(--accent)' })) },
    { name: t('zooms'), items: edl.zooms.map((z) => ({ s: z.atMs, e: z.atMs + z.durationMs, c: 'var(--info)' })) },
    { name: t('titles'), items: edl.titles.map((x) => ({ s: x.atMs, e: x.atMs + x.durationMs, c: 'var(--warn)', label: x.text })) },
    { name: 'HyperFrames', items: (edl.graphics ?? []).map((g) => ({ s: g.atMs, e: g.atMs + (g.durationMs ?? 1500), c: 'var(--accent)', label: g.name })) },
    ...(edl.broll?.length ? [{ name: 'B-roll', items: edl.broll.map((b) => ({ s: b.atMs, e: b.atMs + b.durationMs, c: 'var(--onair)', label: b.name })) }] : []),
    { name: t('transitions'), items: (edl.transitions ?? []).filter((x) => edl.keep[x.index]).map((x) => ({ s: edl.keep[x.index].startMs, e: edl.keep[x.index].startMs + x.durationMs, c: 'var(--text-2)', label: x.kind })) },
  ];
  return (
    <section aria-label={t('timeline')} className="card" style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 8, overflowX: 'auto' }}>
      <div style={{ minWidth: 760, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <span className="lbl" style={{ width: 88, flexShrink: 0 }}>{t('timeline')}</span>
          <div className="mono" style={{ flexGrow: 1, display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--muted-2)' }}>{ticks.map((x) => <span key={x}>{fmtDur(x)}</span>)}</div>
        </div>
        {rows.map((r) => (
          <div key={r.name} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ width: 88, flexShrink: 0, fontSize: 12, color: 'var(--muted)' }}>{r.name}</span>
            <div className="track">
              {r.items.map((x, i) => <i key={i} title={x.label} style={{ left: at(x.s), width: at(Math.max(x.e - x.s, total / 400)), background: x.c }} />)}
            </div>
          </div>
        ))}
        <span className="mono" style={{ fontSize: 11, color: 'var(--muted-2)', paddingLeft: 100 }}>{t('cutOut')}: {fmtDur(total - outMs)} · {fmtDur(outMs)}</span>
      </div>
    </section>
  );
}
