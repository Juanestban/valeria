'use client';
import { SafeZone } from '@/components/SafeZone';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { PLATFORMS, type Platform } from '@valeria/core/edl';
import { fmtDur } from '@/lib/format';

const EMOTIONS = ['energetic', 'calm', 'dramatic', 'fun', 'inspiring', 'intimate'] as const;
const PALETTES = { warm: ['#E8A04A', '#C2452D', '#F3E3C3'], cold: ['#4C8DD6', '#1F3B5C', '#CFE3F5'], neon: ['#D4FF3F', '#FF4FD8', '#1A1A2E'], neutral: ['#D9D4CC', '#6B655D', '#1E1C1A'], auto: ['#3A3F47', '#5A606A', '#8A9099'] } as const;
// Colores reales del video (defaultEdl usa highlight #D4FF3F), no el acento de la interfaz.
export const CAPTIONS = { pop: { tt: 'uppercase', hl: '#D4FF3F', bg: 'transparent' }, frase: { tt: 'none', hl: '#FFFFFF', bg: 'transparent' }, clasico: { tt: 'none', hl: '#FFFFFF', bg: 'transparent' }, karaoke: { tt: 'uppercase', hl: '#0D0E10', bg: '#D4FF3F' } } as const;
const pct = (n: number) => `${n * 100}%`;

export function NewForm({ defaults, muapi }: { defaults: { platform: Platform; caption: keyof typeof CAPTIONS }; muapi: boolean }) {
  const t = useTranslations('new');
  const tp = useTranslations('platform');
  const tc = useTranslations('captions');
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [meta, setMeta] = useState<{ w: number; h: number; ms: number } | null>(null);
  const [title, setTitle] = useState('');
  const [prompt, setPrompt] = useState('');
  const [platform, setPlatform] = useState<Platform>(defaults.platform);
  const [emotions, setEmotions] = useState<string[]>([]);
  const [palette, setPalette] = useState<keyof typeof PALETTES>('auto');
  const [caption, setCaption] = useState<keyof typeof CAPTIONS>(defaults.caption);
  const [cutSilences, setCutSilences] = useState(true);
  const [removeFillers, setRemoveFillers] = useState(true);
  const [cinematic, setCinematic] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState('');

  const pick = (f: File | undefined) => {
    if (!f) return;
    setFile(f); setMeta(null); setError('');
    if (!title) setTitle(f.name.replace(/\.[^.]+$/, ''));
    const v = document.createElement('video');
    v.preload = 'metadata';
    v.onloadedmetadata = () => { setMeta({ w: v.videoWidth, h: v.videoHeight, ms: v.duration * 1000 }); URL.revokeObjectURL(v.src); };
    v.src = URL.createObjectURL(f);
  };

  const submit = () => {
    if (!file) { setError(t('needVideo')); return; }
    const meta = {
      name: file.name, title, prompt, platform,
      options: { emotions: emotions.map((e) => t(`emotions.${e}`)), palette: palette === 'auto' ? '' : t(`palettes.${palette}`), captionPreset: caption, cutSilences, removeFillers, cinematic },
    };
    // XHR y no fetch: necesitamos el progreso de subida.
    const xhr = new XMLHttpRequest();
    xhr.upload.onprogress = (e) => e.lengthComputable && setProgress(e.loaded / e.total);
    xhr.onload = () => {
      if (xhr.status === 200) router.push(`/projects/${JSON.parse(xhr.responseText).id}`);
      else { setProgress(null); setError(t('error', { msg: xhr.responseText })); }
    };
    xhr.onerror = () => { setProgress(null); setError(t('error', { msg: 'red' })); };
    xhr.open('POST', '/api/projects');
    // El video va crudo en el cuerpo (el servidor lo escribe a disco en streaming); los datos, en un header.
    xhr.setRequestHeader('x-valeria-meta', encodeURIComponent(JSON.stringify(meta)));
    xhr.send(file);
    setProgress(0);
  };

  const sz = PLATFORMS[platform].safe;
  const toggles = [
    { name: t('cut.silences'), detail: t('cut.silencesD'), on: cutSilences, set: setCutSilences },
    { name: t('cut.fillers'), detail: t('cut.fillersD'), on: removeFillers, set: setRemoveFillers },
    { name: t('cut.cinematic'), detail: t(muapi ? 'cut.cinematicAi' : 'cut.cinematicLocal'), on: cinematic, set: setCinematic },
  ];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start' }}>
      <form onSubmit={(e) => { e.preventDefault(); submit(); }} style={{ flex: '999 1 520px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 28 }}>
        <section className="field">
          <span className="lbl">{t('video')}</span>
          <div
            onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files[0]); }}
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16, padding: 16, borderRadius: 14, border: '1px dashed var(--line-3)', background: 'var(--panel)' }}
          >
            <div aria-hidden="true" style={{ width: 56, height: 56, borderRadius: 10, background: 'var(--panel-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="14" height="14" rx="2" /><path d="M17 10l4-2v8l-4-2" /></svg>
            </div>
            <div style={{ flex: '1 1 240px', display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontWeight: 600 }}>{file ? file.name : t('drop')}</span>
              <span className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>
                {file ? `${meta ? `${fmtDur(meta.ms)} · ${meta.w}×${meta.h} · ` : ''}${(file.size / 1e6).toFixed(0)} MB` : t('dropHint')}
              </span>
            </div>
            <input ref={input} type="file" accept="video/*" className="sr" aria-label={t('drop')} onChange={(e) => pick(e.target.files?.[0])} />
            <button type="button" className="btn" onClick={() => input.current?.click()}>{t(file ? 'change' : 'choose')}</button>
          </div>
        </section>

        <section className="field">
          <label htmlFor="title" className="lbl">{t('videoTitle')}</label>
          <input id="title" className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t('videoTitlePh')} />
        </section>

        <section className="field">
          <label htmlFor="prompt" className="lbl">{t('prompt')}</label>
          <textarea id="prompt" className="textarea" rows={5} value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={t('promptPh')} style={{ padding: 16, borderRadius: 14, fontSize: 15 }} />
        </section>

        <section className="field">
          <span className="lbl">{t('platform')}</span>
          <div role="radiogroup" aria-label={t('platform')} style={{ display: 'flex', gap: 6, padding: 6, borderRadius: 12, background: 'var(--panel)', border: '1px solid var(--line)' }}>
            {(Object.keys(PLATFORMS) as Platform[]).map((p) => (
              <button key={p} type="button" role="radio" aria-checked={platform === p} className="seg" onClick={() => setPlatform(p)}>
                <span>{tp(p)}</span><span className="mono" style={{ fontSize: 11, color: 'var(--muted-2)' }}>{tp('upTo', { max: fmtDur(PLATFORMS[p].maxMs) })}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="field">
          <span className="lbl">{t('emotion')}</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {EMOTIONS.map((e) => (
              <button key={e} type="button" className="chip" aria-pressed={emotions.includes(e)} onClick={() => setEmotions((s) => (s.includes(e) ? s.filter((x) => x !== e) : [...s, e]))}>{t(`emotions.${e}`)}</button>
            ))}
          </div>
        </section>

        <section className="field">
          <span className="lbl">{t('palette')}</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: 10 }}>
            {(Object.entries(PALETTES) as [keyof typeof PALETTES, readonly string[]][]).map(([k, c]) => (
              <button key={k} type="button" className="opt" aria-pressed={palette === k} onClick={() => setPalette(k)}>
                <div style={{ display: 'flex', gap: 4 }}>{c.map((x) => <span key={x} className="sw" style={{ background: x }} />)}</div>
                <span>{t(`palettes.${k}`)}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="field">
          <span className="lbl">{t('captions')}</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 10 }}>
            {(Object.entries(CAPTIONS) as [keyof typeof CAPTIONS, (typeof CAPTIONS)[keyof typeof CAPTIONS]][]).map(([k, c]) => (
              <button key={k} type="button" className="opt" aria-pressed={caption === k} onClick={() => setCaption(k)}>
                <div style={{ height: 64, borderRadius: 8, background: '#23262C', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: k === 'clasico' ? 600 : 700, fontSize: 15, textTransform: c.tt, color: '#FFFFFF' }}>
                  {tc('sampleA')}&nbsp;<span style={{ color: c.hl, background: c.bg, borderRadius: 4, padding: c.bg === 'transparent' ? 0 : '0 4px' }}>{tc('sampleB')}</span>
                </div>
                <span>{tc(k)}</span>
              </button>
            ))}
          </div>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span className="lbl" style={{ paddingBottom: 6 }}>{t('cleanup')}</span>
          {toggles.map((x) => (
            <div key={x.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '12px 0', borderBottom: '1px solid var(--panel-2)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}><span style={{ fontSize: 15 }}>{x.name}</span><span className="mono" style={{ fontSize: 12, color: 'var(--muted-2)' }}>{x.detail}</span></div>
              <button type="button" role="switch" aria-checked={x.on} aria-label={x.name} className="tog" onClick={() => x.set(!x.on)}><span /></button>
            </div>
          ))}
        </section>
      </form>

      <aside aria-label={t('plan')} style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: 16, position: 'sticky', top: 24 }}>
        <div className="card" style={{ padding: 20, borderRadius: 16, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
          <span className="lbl" style={{ alignSelf: 'flex-start' }}>{t('safe', { platform: tp(platform) })}</span>
          <div style={{ position: 'relative', width: 200, aspectRatio: '9 / 16', borderRadius: 18, background: '#3A2A1E', overflow: 'hidden', border: '1px solid var(--line-2)' }}>
            <SafeZone sz={sz} />
            <div style={{ position: 'absolute', left: pct(sz.side), right: pct(sz.side), bottom: `calc(${pct(sz.bottom)} + 24px)`, textAlign: 'center', fontWeight: 700, fontSize: 15, textTransform: 'uppercase', color: '#FFFFFF', textShadow: '0 2px 8px rgba(0,0,0,.7)' }}>
              {tc('sampleA')} <span style={{ color: CAPTIONS[caption].hl === '#FFFFFF' ? '#FFFFFF' : '#D4FF3F' }}>{tc('sampleB')}</span>
            </div>
          </div>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: 'var(--muted)', textAlign: 'center' }}>{t('safeHint', { platform: tp(platform) })}</p>
        </div>
        <div className="card" style={{ padding: 20, borderRadius: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span className="lbl">{t('plan')}</span>
          <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {(['1', '2', '3', '4'] as const).map((n) => (
              <li key={n} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <span className="mono" style={{ width: 22, height: 22, flexShrink: 0, borderRadius: 6, background: 'var(--panel-2)', color: 'var(--muted)', fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n}</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}><span style={{ fontSize: 14 }}>{t(`steps.${n}`)}</span><span style={{ fontSize: 12, color: 'var(--muted-2)' }}>{t(`steps.${n}d`)}</span></div>
              </li>
            ))}
          </ol>
          {error && <p role="alert" style={{ margin: 0, color: 'var(--err)', fontSize: 13 }}>{error}</p>}
          <button type="button" className="btn pri" style={{ width: '100%', marginTop: 4 }} disabled={progress !== null} onClick={submit}>
            {progress !== null ? t('uploading', { pct: Math.round(progress * 100) }) : t('start')}
          </button>
        </div>
      </aside>
    </div>
  );
}
