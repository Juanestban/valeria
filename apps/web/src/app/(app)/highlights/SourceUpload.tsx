'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { fmtDur } from '@/lib/format';

/** Sube el video largo en streaming (mismo endpoint que /new) marcado como `source`. */
export function SourceUpload({ platform }: { platform: string }) {
  const t = useTranslations('highlights');
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [ms, setMs] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState('');

  const pick = (f?: File) => {
    if (!f) return;
    setFile(f); setError(''); setMs(null);
    if (!title) setTitle(f.name.replace(/\.[^.]+$/, ''));
    const v = document.createElement('video');
    v.preload = 'metadata';
    v.onloadedmetadata = () => { setMs(v.duration * 1000); URL.revokeObjectURL(v.src); };
    v.src = URL.createObjectURL(f);
  };
  const submit = () => {
    if (!file) { setError(t('needVideo')); return; }
    const xhr = new XMLHttpRequest();
    xhr.upload.onprogress = (e) => e.lengthComputable && setProgress(e.loaded / e.total);
    xhr.onload = () => {
      if (xhr.status === 200) router.push(`/highlights/${JSON.parse(xhr.responseText).id}`);
      else { setProgress(null); setError(t('uploadError', { msg: xhr.responseText })); }
    };
    xhr.onerror = () => { setProgress(null); setError(t('uploadError', { msg: t('network') })); };
    xhr.open('POST', '/api/projects');
    xhr.setRequestHeader('x-valeria-meta', encodeURIComponent(JSON.stringify({ name: file.name, title, platform, kind: 'source' })));
    xhr.send(file);
    setProgress(0);
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="strip" style={{ alignItems: 'flex-end' }}>
      <label
        onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files[0]); }}
        style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: 6, padding: 16, borderRadius: 12, border: '1px dashed var(--line-3)', cursor: 'pointer' }}
      >
        <span style={{ fontWeight: 500 }}>{file ? file.name : t('drop')}</span>
        <span style={{ fontSize: 13, color: 'var(--muted)' }}>{file ? `${fmtDur(ms)} · ${(file.size / 1e9).toFixed(2)} GB` : t('dropHint')}</span>
        <input type="file" accept="video/*" className="sr" onChange={(e) => pick(e.target.files?.[0])} />
      </label>
      <div className="field" style={{ flex: '1 1 260px' }}>
        <label htmlFor="src-title" className="lbl">{t('titleLabel')}</label>
        <input id="src-title" className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <button type="submit" className="btn pri" disabled={progress !== null}>
        {progress === null ? t('analyze') : t('uploading', { pct: Math.round(progress * 100) })}
      </button>
      {error && <p role="alert" style={{ flexBasis: '100%', margin: 0, color: 'var(--err)', fontSize: 14 }}>{error}</p>}
    </form>
  );
}
