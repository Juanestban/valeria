import { Video } from '@remotion/media';
import { reframeAt, remapWords, safeOf, toOutputMs, type Edl, type Look, type TransitionKind, type Word } from '@valeria/core/edl';
import { AbsoluteFill, Easing, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

export interface EditProps extends Record<string, unknown> {
  edl: Edl;
  words: Word[]; // tiempos del video original
  src: string; // URL (http o /api/...) o nombre de archivo dentro de publicDir al renderizar
}

const msToFrames = (ms: number, fps: number) => Math.round((ms / 1000) * fps);

export const durationInFrames = (edl: Edl, fps: number) =>
  Math.max(1, edl.keep.reduce((t, r) => t + msToFrames(r.endMs, fps) - msToFrames(r.startMs, fps), 0));

/** Efecto de entrada al inicio de un tramo; no solapa tramos, así los tiempos de captions no cambian. */
function Entry({ kind, frames, children }: { kind?: TransitionKind; frames: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  if (!kind || frame >= frames) return <AbsoluteFill>{children}</AbsoluteFill>;
  const t = interpolate(frame, [0, frames], [0, 1], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const style: React.CSSProperties =
    kind === 'punch' ? { transform: `scale(${1.18 - 0.18 * t})` }
    : kind === 'whip' ? { transform: `translateX(${(1 - t) * 18}%)`, filter: `blur(${(1 - t) * 24}px)` }
    : {};
  const veil = kind === 'flash' ? `rgba(255,255,255,${1 - t})` : kind === 'fade' ? `rgba(0,0,0,${1 - t})` : null;
  return (
    <AbsoluteFill style={style}>
      {children}
      {veil && <AbsoluteFill style={{ background: veil }} />}
    </AbsoluteFill>
  );
}

/** Un clip por tramo conservado; se encadenan sin huecos. */
function Clips({ edl, src: raw }: { edl: Edl; src: string }) {
  const { fps } = useVideoConfig();
  const src = /^(https?:|\/)/.test(raw) ? raw : staticFile(raw);
  let from = 0;
  return (
    <>
      {edl.keep.map((r, i) => {
        const start = msToFrames(r.startMs, fps);
        const len = msToFrames(r.endMs, fps) - start;
        const tr = edl.transitions?.find((x) => x.index === i);
        const node = (
          <Sequence key={i} name={`Tramo ${i + 1}`} from={from} durationInFrames={len} premountFor={fps}>
            <Entry kind={tr?.kind} frames={Math.min(len, msToFrames(tr?.durationMs ?? 0, fps))}>
              <Video src={src} trimBefore={start} objectFit="cover" style={{ width: '100%', height: '100%', objectPosition: `${(edl.reframe ? reframeAt(edl.reframe, r.startMs) : 0.5) * 100}% 50%` }} />
            </Entry>
          </Sequence>
        );
        from += len;
        return node;
      })}
    </>
  );
}

function Zoomed({ edl, children }: { edl: Edl; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  let scale = 1;
  for (const z of edl.zooms) {
    const at = toOutputMs(edl.keep, z.atMs);
    if (at === null) continue;
    const s = msToFrames(at, fps), e = s + msToFrames(z.durationMs, fps);
    const ramp = Math.min(8, Math.floor((e - s) / 3));
    scale = Math.max(scale, interpolate(frame, [s, s + ramp, e - ramp, e], [1, z.scale, z.scale, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  }
  return <AbsoluteFill style={{ transform: `scale(${scale})` }}>{children}</AbsoluteFill>;
}

function Captions({ edl, words }: { edl: Edl; words: Word[] }) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const nowMs = (frame / fps) * 1000;
  const c = edl.captions;
  const out = remapWords(edl.keep, words);
  const per = Math.max(1, c.wordsPerPage);
  const pages: Word[][] = [];
  for (let i = 0; i < out.length; i += per) pages.push(out.slice(i, i + per));
  const idx = pages.findIndex((p, i) => nowMs >= p[0].startMs && nowMs < (pages[i + 1]?.[0].startMs ?? p[p.length - 1].endMs + 600));
  if (idx < 0) return null;
  const page = pages[idx];
  const safe = safeOf(edl);
  const upper = c.preset === 'pop' || c.preset === 'karaoke';
  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: safe.bottom * height + 60, paddingLeft: safe.side * width, paddingRight: safe.side * width }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 0.45em', maxWidth: 860, fontFamily: 'Geist, Inter, system-ui, sans-serif', fontWeight: c.preset === 'clasico' ? 600 : 800, fontSize: c.size, lineHeight: 1.1, textTransform: upper ? 'uppercase' : 'none', textAlign: 'center' }}>
        {page.map((w, i) => {
          const active = nowMs >= w.startMs && nowMs < w.endMs + 80;
          const pop = c.preset === 'pop' ? spring({ frame: frame - msToFrames(w.startMs, fps), fps, config: { damping: 12, stiffness: 220 }, durationInFrames: 8 }) : 0;
          const karaoke = c.preset === 'karaoke' && active;
          return (
            <span key={i} style={{
              color: karaoke ? '#0D0E10' : active && c.preset !== 'clasico' ? c.highlight : c.color,
              background: karaoke ? c.highlight : 'transparent',
              borderRadius: 12, padding: karaoke ? '0 0.12em' : 0,
              transform: `scale(${active ? 1 + 0.12 * pop : 1})`,
              textShadow: karaoke ? 'none' : '0 4px 18px rgba(0,0,0,.75), 0 0 2px rgba(0,0,0,.9)',
              display: 'inline-block',
            }}>{w.text.trim()}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

function Titles({ edl }: { edl: Edl }) {
  const { fps, height } = useVideoConfig();
  const top = safeOf(edl).top * height + 40;
  return (
    <>
      {edl.titles.map((t, i) => {
        const at = toOutputMs(edl.keep, t.atMs);
        if (at === null) return null;
        return (
          <Sequence key={i} name={`Título ${i + 1}`} from={msToFrames(at, fps)} durationInFrames={Math.max(1, msToFrames(t.durationMs, fps))}>
            <Title text={t.text} top={top} color={edl.captions.highlight} />
          </Sequence>
        );
      })}
    </>
  );
}

function Title({ text, top, color }: { text: string; top: number; color: string }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill style={{ alignItems: 'center', paddingTop: top }}>
      <div style={{ transform: `translateY(${(1 - s) * -40}px) scale(${0.9 + 0.1 * s})`, opacity: s, background: '#0D0E10', color, fontFamily: 'Geist, Inter, system-ui, sans-serif', fontWeight: 700, fontSize: 52, padding: '14px 28px', borderRadius: 18 }}>
        {text}
      </div>
    </AbsoluteFill>
  );
}

/** Capas HyperFrames (WebM con alpha) junto al video fuente: mismo directorio o misma ruta de media. */
function Graphics({ edl, src }: { edl: Edl; src: string }) {
  const { fps } = useVideoConfig();
  return (
    <>
      {(edl.graphics ?? []).map((g) => {
        const at = toOutputMs(edl.keep, g.atMs);
        if (at === null) return null;
        const file = src.replace(/[^/]*$/, `gfx-${g.name}.webm`);
        return (
          <Sequence key={g.name} name={`HyperFrames ${g.name}`} from={msToFrames(at, fps)} premountFor={fps}>
            <Video src={/^(https?:|\/)/.test(file) ? file : staticFile(file)} muted style={{ width: '100%', height: '100%' }} />
          </Sequence>
        );
      })}
    </>
  );
}

/** Tomas de apoyo (Muapi) a pantalla completa; van dentro de la gradación para que compartan el look. */
function Broll({ edl, src }: { edl: Edl; src: string }) {
  const { fps } = useVideoConfig();
  return (
    <>
      {(edl.broll ?? []).map((b) => {
        const at = toOutputMs(edl.keep, b.atMs);
        if (at === null) return null;
        const file = src.replace(/[^/]*$/, `broll-${b.name}.mp4`);
        return (
          <Sequence key={b.name} name={`B-roll ${b.name}`} from={msToFrames(at, fps)} durationInFrames={Math.max(1, msToFrames(b.durationMs, fps))} premountFor={fps}>
            <Video src={/^(https?:|\/)/.test(file) ? file : staticFile(file)} muted objectFit="cover" style={{ width: '100%', height: '100%' }} />
          </Sequence>
        );
      })}
    </>
  );
}

const LOOK_FX: Record<Look, { filter: string; veils: { bg: string; blend: React.CSSProperties['mixBlendMode']; opacity: number }[] }> = {
  none: { filter: '', veils: [] },
  film: { filter: 'contrast(1.06) saturate(0.88) sepia(0.12)', veils: [{ bg: '#1B2A33', blend: 'lighten', opacity: 0.18 }] },
  'teal-orange': {
    filter: 'contrast(1.08) saturate(1.1)',
    veils: [{ bg: 'linear-gradient(180deg, #0F6E78, #0F6E78)', blend: 'soft-light', opacity: 0.35 }, { bg: '#FF8A3D', blend: 'overlay', opacity: 0.12 }],
  },
  vintage: { filter: 'sepia(0.35) saturate(0.8) contrast(0.95)', veils: [{ bg: '#FFE9C7', blend: 'soft-light', opacity: 0.25 }] },
  bw: { filter: 'grayscale(1) contrast(1.12)', veils: [] },
};

export const Edit: React.FC<EditProps> = ({ edl, words, src }) => {
  const g = edl.grade;
  // shortcut: looks aproximados con filtros CSS y velos (igual en Player y render); LUT .cube real requeriría WebGL.
  const look = LOOK_FX[g.look ?? 'none'];
  const filter = `brightness(${g.brightness}) contrast(${g.contrast}) saturate(${g.saturate}) ${look.filter}`;
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <AbsoluteFill style={{ filter }}>
        <Zoomed edl={edl}><Clips edl={edl} src={src} /></Zoomed>
        <Broll edl={edl} src={src} />
        {g.warmth !== 0 && (
          <AbsoluteFill style={{ background: g.warmth > 0 ? '#FF9A3C' : '#3C8CFF', mixBlendMode: 'soft-light', opacity: Math.min(1, Math.abs(g.warmth)) * 0.35 }} />
        )}
        {look.veils.map((v, i) => <AbsoluteFill key={i} style={{ background: v.bg, mixBlendMode: v.blend, opacity: v.opacity }} />)}
        {(g.vignette ?? 0) > 0 && <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 45%, #000 100%)', opacity: g.vignette }} />}
      </AbsoluteFill>
      <Graphics edl={edl} src={src} />
      <Titles edl={edl} />
      <Captions edl={edl} words={words} />
    </AbsoluteFill>
  );
};
