'use client';
import { LangSwitch } from '@/components/LangSwitch';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import type { Settings } from '@valeria/core';
import { setTheme, useTheme } from '@/components/ThemeToggle';
import { Chevron } from '@/lib/icons';

type Opt = { value: string | number; label: string };
const Row = ({ title, detail, children }: { title: string; detail?: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '16px 0', borderBottom: '1px solid var(--line)' }}>
    <div style={{ flex: '1 1 260px', display: 'flex', flexDirection: 'column', gap: 2 }}><span style={{ fontSize: 15 }}>{title}</span>{detail && <span style={{ fontSize: 13, color: 'var(--muted-2)' }}>{detail}</span>}</div>
    <div style={{ flex: '0 1 300px', minWidth: 220 }}>{children}</div>
  </div>
);

export function SettingsForm({ initial, storageDir, storageMb }: { initial: Settings; storageDir: string; storageMb: number }) {
  const t = useTranslations();
  const theme = useTheme();
  const [s, setS] = useState(initial);
  const [error, setError] = useState('');
  const save = async <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setS((x) => ({ ...x, [key]: value }));
    const r = await fetch('/api/settings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key, value }) });
    setError(r.ok ? '' : (await r.json()).error);
  };
  const select = <K extends keyof Settings>(key: K, label: string, opts: Opt[]) => (
    <span className="sel">
      <select aria-label={label} value={String(s[key])} onChange={(e) => save(key, (typeof initial[key] === 'number' ? Number(e.target.value) : e.target.value) as Settings[K])}>
        {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <Chevron />
    </span>
  );
  const plat = (['shorts', 'reels', 'tiktok'] as const).map((p) => ({ value: p, label: t(`platform.${p}`) }));
  const caps = (['pop', 'frase', 'clasico', 'karaoke'] as const).map((c) => ({ value: c, label: t(`captions.${c}`) }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 880 }}>
      {error && <p role="alert" style={{ margin: 0, color: 'var(--err)' }}>{error}</p>}
      <section className="card" style={{ padding: '8px 24px' }}>
        <h2 className="lbl" style={{ margin: '16px 0 4px' }}>{t('settings.models')}</h2>
        <Row title={t('settings.conn')} detail={t('settings.connD')}><span className="pill s-done"><span className="dot" />{t('settings.connOk')}</span></Row>
        <Row title={t('settings.editor')} detail={t('settings.editorD')}>{select('editorModel', t('settings.editor'), ['claude-fable-5-2', 'claude-opus-5-5', 'claude-sonnet-5-5'].map((v) => ({ value: v, label: v })))}</Row>
        <Row title={t('settings.simple')} detail={t('settings.simpleD')}>{select('simpleModel', t('settings.simple'), ['claude-haiku-5-5', 'claude-sonnet-5-5'].map((v) => ({ value: v, label: v })))}</Row>
      </section>
      <section className="card" style={{ padding: '8px 24px' }}>
        <h2 className="lbl" style={{ margin: '16px 0 4px' }}>{t('settings.transcription')}</h2>
        <Row title={t('settings.whisper')} detail={t('settings.whisperD')}><span className="mono" style={{ fontSize: 13, color: 'var(--text-2)' }}>large-v3-turbo · 1,6 GB</span></Row>
        <Row title={t('settings.audioLang')} detail={t('settings.audioLangD')}>{select('audioLanguage', t('settings.audioLang'), [{ value: 'auto', label: t('settings.auto') }, { value: 'es', label: t('lang.es') }, { value: 'en', label: t('lang.en') }])}</Row>
      </section>
      <section className="card" style={{ padding: '8px 24px' }}>
        <h2 className="lbl" style={{ margin: '16px 0 4px' }}>{t('settings.defaults')}</h2>
        <Row title={t('new.platform').replace(/^\d+ · /, '')} detail={t('settings.platformD')}>{select('platform', 'platform', plat)}</Row>
        <Row title={t('new.captions').replace(/^\d+ · /, '')} detail={t('settings.captionsD')}>{select('captionPreset', 'captions', caps)}</Row>
        <Row title={t('settings.silenceDb')} detail={t('settings.silenceDbD')}>{select('silenceDb', t('settings.silenceDb'), [-30, -35, -40, -45].map((v) => ({ value: v, label: `${v} dB` })))}</Row>
        <Row title={t('settings.silenceMin')} detail={t('settings.silenceMinD')}>{select('silenceMinMs', t('settings.silenceMin'), [250, 400, 600, 800].map((v) => ({ value: v, label: `${v} ms` })))}</Row>
      </section>
      <section className="card" style={{ padding: '8px 24px' }}>
        <h2 className="lbl" style={{ margin: '16px 0 4px' }}>{t('settings.appearance')}</h2>
        <Row title={t('settings.theme')} detail={t('settings.themeD')}>
          <div role="radiogroup" aria-label={t('settings.theme')} style={{ display: 'flex', gap: 4, padding: 4, borderRadius: 10, background: 'var(--bg)', border: '1px solid var(--line)' }}>
            {(['dark', 'light'] as const).map((k) => (
              <button key={k} type="button" role="radio" aria-checked={theme === k} className="tab" style={{ flex: 1 }}
                onClick={(e) => { const b = e.currentTarget.getBoundingClientRect(); setTheme(k, { x: b.left + b.width / 2, y: b.top + b.height / 2 }); }}>{t(`theme.${k}`)}</button>
            ))}
          </div>
        </Row>
        <Row title={t('settings.language')} detail={t('settings.languageD')}><div style={{ display: 'flex', width: 140 }}><LangSwitch /></div></Row>
      </section>
      <section className="card" style={{ padding: '8px 24px' }}>
        <h2 className="lbl" style={{ margin: '16px 0 4px' }}>{t('settings.storage')}</h2>
        <Row title={t('settings.folder')} detail={storageDir}><span className="mono" style={{ fontSize: 13, color: 'var(--text-2)' }}>{(storageMb / 1024).toFixed(2).replace('.', ',')} GB</span></Row>
      </section>
      <section className="card" style={{ padding: '8px 24px' }}>
        <h2 className="lbl" style={{ margin: '16px 0 4px', display: 'flex', gap: 8, alignItems: 'center' }}>{t('settings.generative')} <span className="pill s-pending">{t('settings.phase3')}</span></h2>
        <Row title={t('settings.scenes')} detail={t('settings.scenesD')}><span className="pill" style={{ background: 'var(--panel-2)', color: 'var(--muted)' }}>{t('settings.notInstalled')}</span></Row>
        <Row title={t('settings.cutouts')} detail={t('settings.cutoutsD')}><span className="pill" style={{ background: 'var(--panel-2)', color: 'var(--muted)' }}>{t('settings.notInstalled')}</span></Row>
      </section>
    </div>
  );
}
