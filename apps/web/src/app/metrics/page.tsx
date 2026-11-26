import Link from 'next/link';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { getTranslations } from 'next-intl/server';
import { getProject, usageBy, usageTotals, type UsageTotals } from '@valeria/core';
import { fmtTokens } from '@/lib/format';

const RANGES = { '7': 7, '30': 30, all: 0 } as const;
type Range = keyof typeof RANGES;
const total = (u: UsageTotals) => u.input + u.output + u.cacheRead + u.cacheWrite;
const usd = (n: number) => `$${n.toFixed(2)}`;
const secs = (ms: number) => (ms >= 60_000 ? `${Math.round(ms / 60_000)} min` : `${Math.round(ms / 1000)} s`);

async function Metrics({ searchParams }: { searchParams: Promise<{ r?: string }> }) {
  await connection();
  const t = await getTranslations('metrics');
  const r: Range = ((await searchParams).r ?? '7') in RANGES ? ((await searchParams).r ?? '7') as Range : '7';
  const days = RANGES[r];
  const since = days ? Date.now() - days * 86_400_000 : 0;
  const tot = usageTotals(since);
  const all = total(tot);
  const byDay = usageBy('day', since);
  const byStage = usageBy('stage', since).sort((a, b) => total(b) - total(a));
  const byProject = usageBy('project', since).sort((a, b) => total(b) - total(a));
  const max = Math.max(1, ...byDay.map(total));

  const kpis = [
    { label: t('kpi.tokens'), value: fmtTokens(all), note: `${fmtTokens(tot.input + tot.output)} ${t('fresh').toLowerCase()}` },
    { label: t('kpi.cache'), value: `${all ? Math.round((tot.cacheRead / all) * 100) : 0} %`, note: fmtTokens(tot.cacheRead) },
    { label: t('kpi.calls'), value: String(tot.calls), note: secs(tot.ms) },
    { label: t('kpi.api'), value: usd(tot.cost), note: usageBy('model', since).map((m) => m.key.replace(/^claude-/, '')).join(' · ') },
  ];

  return (
    <>
      <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <h1 className="h1">{t('title')}</h1>
          <p className="sub">{t('sub')}</p>
        </div>
        <nav aria-label="Rango" style={{ display: 'flex', gap: 4, padding: 4, borderRadius: 10, background: 'var(--panel)', border: '1px solid var(--line)' }}>
          {(Object.keys(RANGES) as Range[]).map((k) => (
            <Link key={k} href={`/metrics?r=${k}`} className="tab" aria-selected={k === r} aria-current={k === r ? 'page' : undefined} style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>{t(`range.${k}`)}</Link>
          ))}
        </nav>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        {kpis.map((k) => (
          <div key={k.label} className="card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>{k.label}</span>
            <span className="mono" style={{ fontSize: 28, fontWeight: 500, letterSpacing: '-0.01em' }}>{k.value}</span>
            <span style={{ fontSize: 12, color: 'var(--muted-2)' }}>{k.note}</span>
          </div>
        ))}
      </div>

      {!tot.calls ? <p className="sub card">{t('empty')}</p> : (
        <>
          <section aria-label={t('perDay')} className="card" style={{ padding: '20px 20px 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{t('perDay')}</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: 13, color: 'var(--text-2)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--accent)' }} />{t('fresh')}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: 2, background: '#6E8A1F' }} />{t('fromCache')}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <div className="mono" aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: 220, fontSize: 11, color: 'var(--muted-2)', textAlign: 'right', paddingBottom: 22 }}>
                <span>{fmtTokens(max)}</span><span>{fmtTokens(max / 2)}</span><span>0</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 220, flexGrow: 1, overflowX: 'auto' }}>
                {byDay.map((d) => {
                  const fresh = d.input + d.output + d.cacheWrite;
                  return (
                    <div key={d.key} title={`${d.key}: ${fmtTokens(total(d))}`} style={{ flex: '1 1 0', minWidth: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' }}>
                      <span className="mono" style={{ fontSize: 11, color: 'var(--text)' }}>{fmtTokens(total(d))}</span>
                      <div style={{ width: '100%', maxWidth: 44, display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <div style={{ height: (fresh / max) * 170, background: 'var(--accent)', borderRadius: '4px 4px 0 0' }} />
                        <div style={{ height: (d.cacheRead / max) * 170, background: '#6E8A1F', borderRadius: '0 0 2px 2px' }} />
                      </div>
                      <span className="mono" style={{ fontSize: 11, color: 'var(--muted-2)', height: 16 }}>{d.key.slice(5)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
            <section aria-label={t('byStage')} className="card" style={{ flex: '1 1 300px', padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{t('byStage')}</h2>
              {byStage.map((s) => {
                const p = all ? total(s) / all : 0;
                return (
                  <div key={s.key} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span>{t.has(`stages.${s.key}`) ? t(`stages.${s.key}` as 'stages.plan') : s.key}</span><span className="mono" style={{ color: 'var(--muted)' }}>{Math.round(p * 100)} %</span></div>
                    <div className="bar"><i style={{ width: `${p * 100}%` }} /></div>
                    <span className="mono" style={{ fontSize: 12, color: 'var(--muted-2)' }}>{s.calls} · {fmtTokens(total(s))} · {usd(s.cost)}</span>
                  </div>
                );
              })}
            </section>
            <section aria-label={t('byProject')} className="card" style={{ flex: '999 1 460px', minWidth: 0, padding: 20, display: 'flex', flexDirection: 'column', gap: 14, overflowX: 'auto' }}>
              <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{t('byProject')}</h2>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <thead>
                  <tr style={{ color: 'var(--muted-2)', textAlign: 'left' }}>
                    {(['project', 'calls', 'tokens', 'cache', 'api', 'time'] as const).map((c) => <th key={c} scope="col" style={{ fontWeight: 500, fontSize: 12, padding: '0 8px 10px 0', textAlign: c === 'project' ? 'left' : 'right' }}>{t(`cols.${c}`)}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {byProject.map((p) => (
                    <tr key={p.key ?? 'none'} style={{ borderTop: '1px solid var(--line)' }}>
                      <td style={{ padding: '10px 8px 10px 0' }}>{p.key ? <Link href={`/projects/${p.key}/edit`} style={{ textDecoration: 'none' }}>{getProject(p.key)?.title ?? p.key}</Link> : '—'}</td>
                      {[String(p.calls), fmtTokens(total(p)), `${total(p) ? Math.round((p.cacheRead / total(p)) * 100) : 0} %`, usd(p.cost), secs(p.ms)].map((v, i) => <td key={i} className="mono" style={{ padding: '10px 8px 10px 0', textAlign: 'right', color: 'var(--text-2)' }}>{v}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        </>
      )}
      <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: 'var(--muted-2)', maxWidth: 720 }}>{t('note')}</p>
    </>
  );
}

export default function Page(props: PageProps<'/metrics'>) {
  return <Suspense fallback={null}><Metrics searchParams={props.searchParams as Promise<{ r?: string }>} /></Suspense>;
}
