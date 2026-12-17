import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Brand } from '@/components/TopNav';
import { LangSwitch } from '@/components/LangSwitch';

const FEATURES = ['highlights', 'captions', 'reframe', 'chat', 'cinematic', 'local'] as const;
const FAQ = ['videos', 'howMany', 'where', 'claude', 'license'] as const;
// Picos de la barra de energía del dibujo del hero (decorativo).
const HEAT = Array.from({ length: 48 }, (_, i) => ({ peak: [6, 17, 30, 41].includes(i), h: 20 + ((i * 37) % 40) }));

export default async function Landing() {
  const t = await getTranslations('landing');
  return (
    <>
      <header className="top">
        <nav aria-label={t('nav')} className="top-in" style={{ maxWidth: 1120 }}>
          <Brand />
          <div className="top-links">
            <a className="nav" href="#que-hace">{t('navWhat')}</a>
            <a className="nav" href="#planes">{t('navPlans')}</a>
            <a className="nav" href="#preguntas">{t('navFaq')}</a>
          </div>
          <div className="top-tools">
            <LangSwitch />
            <Link className="nav" href="/access?tab=login">{t('signIn')}</Link>
            <Link className="btn pri" href="/access">{t('ctaShort')}</Link>
          </div>
        </nav>
      </header>
      <main>
        <section className="l-wrap l-hero">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div className="pixel" style={{ display: 'flex', gap: 8, fontSize: 12 }}>
              {['Shorts', 'Reels', 'TikTok'].map((p) => <span key={p} className="l-tag">{p}</span>)}
            </div>
            <h1 className="l-h1">{t('title')}</h1>
            <p className="l-lead">{t('lead')}</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link className="btn pri" href="/access" style={{ minHeight: 52, padding: '0 22px' }}>{t('cta')}</Link>
              <a className="btn" href="#que-hace" style={{ minHeight: 52 }}>{t('how')}</a>
            </div>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--muted)' }}>{t('priceLine')}</p>
          </div>
          <div aria-hidden="true" style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 12, alignItems: 'end' }}>
            <div className="card" style={{ padding: 10 }}>
              <div style={{ aspectRatio: '16 / 9', borderRadius: 8, background: 'linear-gradient(160deg, #16202c, #050506)', position: 'relative' }}>
                <span className="onair" style={{ position: 'absolute', top: 10, left: 10, fontSize: 11 }}>Live · 2:41:08</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 40, marginTop: 10 }}>
                {HEAT.map((h, i) => <i key={i} style={{ flex: 1, height: h.peak ? '95%' : `${h.h}%`, background: h.peak ? 'var(--accent)' : 'var(--line-3)', borderRadius: '2px 2px 0 0' }} />)}
              </div>
            </div>
            <div style={{ aspectRatio: '9 / 16', borderRadius: 14, border: '1px solid var(--line-3)', background: 'linear-gradient(160deg, #2a1214, #050506)', position: 'relative' }}>
              <p style={{ position: 'absolute', left: 8, right: 8, bottom: '22%', margin: 0, textAlign: 'center', font: '800 18px/1.1 var(--sans)', textTransform: 'uppercase', color: '#fff', textShadow: '0 2px 0 #000' }}>{t('sampleCaption')}</p>
            </div>
          </div>
        </section>

        <section id="que-hace" className="l-band">
          <div className="l-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            <h2 className="h2">{t('whatTitle')}</h2>
            <ul className="hgrid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))' }}>
              {FEATURES.map((f) => (
                <li key={f} style={{ background: 'var(--bg)', padding: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <h3 className="pixel" style={{ margin: 0, fontSize: 20, lineHeight: 1.25 }}>{t(`f.${f}.t`)}</h3>
                  <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.55 }}>{t(`f.${f}.d`)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="planes" className="l-band">
          <div className="l-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            <h2 className="h2">{t('plansTitle')}</h2>
            <ul className="hgrid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))' }}>
              {(['monthly', 'enterprise'] as const).map((p) => (
                <li key={p} style={{ background: 'var(--bg)', padding: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <span className="pixel" style={{ fontSize: 14, color: p === 'monthly' ? 'var(--accent)' : 'var(--text)' }}>{t(`plans.${p}.name`)}</span>
                  <b className="pixel" style={{ fontSize: 56, lineHeight: 1 }}>{t(`plans.${p}.price`)}</b>
                  <span style={{ color: 'var(--muted)' }}>{t(`plans.${p}.detail`)}</span>
                  <Link className="btn" href={`/access?plan=${p}`} style={{ alignSelf: 'flex-start', marginTop: 8 }}>{t(`plans.${p}.cta`)}</Link>
                </li>
              ))}
            </ul>
            <p style={{ margin: 0, color: 'var(--muted)' }}>{t('plansAll')}</p>
          </div>
        </section>

        <section id="preguntas" className="l-band">
          <div className="l-wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))', gap: 32 }}>
            <h2 className="h2">{t('faqTitle')}</h2>
            <div>
              {FAQ.map((q) => (
                <details key={q} className="l-faq">
                  <summary className="pixel">{t(`faq.${q}.q`)}</summary>
                  <p>{t(`faq.${q}.a`)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="l-band">
        <div className="l-wrap" style={{ paddingBlock: 32, display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', fontSize: 14, color: 'var(--muted)' }}>
          <span>{t('footer')}</span>
          <Link href="/projects">{t('openApp')}</Link>
        </div>
      </footer>
    </>
  );
}
