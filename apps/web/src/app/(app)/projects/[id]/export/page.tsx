import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { getTranslations } from 'next-intl/server';
import { projectDir } from '@valeria/core';
import { outputDurationMs, PLATFORMS, remapWords, type Platform } from '@valeria/core/edl';
import { FILLERS } from '@valeria/core/context';
import { fmtDur } from '@/lib/format';
import { loadProjectFiles, requireProject } from '@/lib/project';
import { CopyButton } from './CopyButton';

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\s]/gu, '').trim();

async function Load({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const p = requireProject(id);
  if (!p) notFound();
  const t = await getTranslations();
  const f = await loadProjectFiles(id);
  const header = (
    <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Link href="/projects" className="crumb">{t('progress.crumb')} / {p.title}</Link>
        <h1 className="h1">{t('export.title')}</h1>
      </div>
      <Link className="btn" href={`/projects/${id}/edit`}>{t('export.edit')}</Link>
    </header>
  );
  if (!f.hasOutput || !f.edl) return <>{header}<p className="sub">{t('export.notReady')}</p></>;

  const edl = f.edl;
  const platform = p.platform as Platform;
  const outMs = outputDurationMs(edl.keep);
  const size = (await stat(path.join(projectDir(id), 'output.mp4'))).size;
  const kept = remapWords(edl.keep, f.words);
  const fillersOut = f.words.filter((w) => FILLERS.includes(norm(w.text))).length - kept.filter((w) => FILLERS.includes(norm(w.text))).length;
  const pname = t(`platform.${platform}`);
  const within = outMs <= PLATFORMS[platform].maxMs;
  const checks = [
    { ok: within, name: t('export.checks.duration'), value: `${fmtDur(outMs)} · ${t(within ? 'export.checks.limit' : 'export.checks.over', { platform: pname })}` },
    { ok: true, name: t('export.checks.resolution'), value: '1080×1920' },
    { ok: true, name: t('export.checks.fps'), value: '30 fps' },
    { ok: true, name: t('export.checks.safe'), value: pname },
    { ok: true, name: t('export.checks.size'), value: `${(size / 1e6).toFixed(1)} MB` },
  ];
  const stats = [
    [`${fmtDur(p.duration_ms)} → ${fmtDur(outMs)}`, t('export.duration')],
    [String(Math.max(0, edl.keep.length - 1)), t('export.cuts')],
    [String(Math.max(0, fillersOut)), t('export.fillers')],
    [String(kept.length), t('export.words')],
  ];
  // Texto de Haiku (worker/describe.ts) si existe; si no, la transcripción del corte final.
  const description = await readFile(path.join(projectDir(id), 'description.txt'), 'utf8').catch(() => kept.map((w) => w.text.trim()).join(' '));
  const src = `/api/projects/${id}/media/output.mp4`;

  return (
    <>
      {header}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start' }}>
        <section aria-label={t('export.title')} style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <video src={src} controls playsInline preload="metadata" style={{ width: '100%', maxWidth: 340, aspectRatio: '9 / 16', borderRadius: 22, background: '#000', border: '1px solid var(--line-2)' }} />
          <span className="mono" style={{ fontSize: 12, color: 'var(--muted-2)' }}>output.mp4 · {fmtDur(outMs)} · 1080×1920 · 30 fps · {(size / 1e6).toFixed(0)} MB</span>
        </section>
        <div style={{ flex: '999 1 460px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <section className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <span className="pill" style={{ alignSelf: 'flex-start', background: 'var(--panel-2)', color: 'var(--text-2)' }}>{pname}</span>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column' }}>
              {checks.map((c) => (
                <li key={c.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15 }}>
                    <span aria-hidden="true" style={{ width: 22, height: 22, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: c.ok ? 'var(--ok)' : 'var(--warn)', color: 'var(--bg)', fontSize: 13, fontWeight: 700 }}>{c.ok ? '✓' : '!'}</span>{c.name}
                  </span>
                  <span className="mono" style={{ fontSize: 13, color: c.ok ? 'var(--muted)' : 'var(--warn)' }}>{c.value}</span>
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a className="btn pri" href={`${src}?download`} download>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v12M7 11l5 5 5-5M5 20h14" /></svg>
                {t('export.download')}
              </a>
              <CopyButton text={description} label={t('export.copy')} done={t('export.copied')} />
            </div>
          </section>
          <section className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <span className="lbl">{t('export.what')}</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12 }}>
              {stats.map(([v, l]) => (
                <div key={l} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span className="mono" style={{ fontSize: 20 }}>{v}</span><span style={{ fontSize: 12, color: 'var(--muted-2)' }}>{l}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

export default function Page(props: PageProps<'/projects/[id]/export'>) {
  return <Suspense fallback={null}><Load params={props.params} /></Suspense>;
}
