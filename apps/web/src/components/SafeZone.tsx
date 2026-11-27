'use client';
import { useRef } from 'react';
import { SAFE_MAX, type Safe } from '@valeria/core/edl';

const pct = (n: number) => `${n * 100}%`;
const clamp = (n: number) => Math.round(Math.min(SAFE_MAX, Math.max(0, n)) * 100) / 100;
type Edge = 'top' | 'bottom' | 'side';

/** Marco de la zona segura sobre un preview 9:16; con onChange, sus bordes se arrastran (los lados van juntos para que quede centrada). */
export function SafeZone({ sz, onChange, labels }: { sz: Safe; onChange?: (s: Safe) => void; labels?: Record<Edge, string> }) {
  const box = useRef<HTMLDivElement>(null);
  const drag = (edge: Edge) => (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!onChange || !box.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => {
      const r = box.current!.getBoundingClientRect();
      const v = edge === 'top' ? (ev.clientY - r.top) / r.height
        : edge === 'bottom' ? (r.bottom - ev.clientY) / r.height
        : 0.5 - Math.abs(ev.clientX - (r.left + r.width / 2)) / r.width;
      onChange({ ...sz, [edge]: clamp(v) });
    };
    const el = e.currentTarget;
    const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
  };
  // Flechas del teclado: 1 % por pulsación.
  const key = (edge: Edge) => (e: React.KeyboardEvent) => {
    if (!onChange) return;
    const grow: Record<string, number> = edge === 'side' ? { ArrowLeft: 1, ArrowRight: -1 } : edge === 'top' ? { ArrowDown: 1, ArrowUp: -1 } : { ArrowUp: 1, ArrowDown: -1 };
    const d = grow[e.key];
    if (d) { e.preventDefault(); onChange({ ...sz, [edge]: clamp(sz[edge] + d / 100) }); }
  };
  const handle = (edge: Edge, style: React.CSSProperties) => onChange && (
    <button type="button" className={`safe-h ${edge === 'side' ? 'v' : ''}`} aria-label={labels?.[edge]} style={style}
      onPointerDown={drag(edge)} onKeyDown={key(edge)} />
  );
  return (
    <div ref={box} aria-hidden={!onChange} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <div className="hatch" style={{ left: 0, right: 0, top: 0, height: pct(sz.top) }} />
      <div className="hatch" style={{ left: 0, right: 0, bottom: 0, height: pct(sz.bottom) }} />
      <div className="hatch" style={{ left: 0, top: pct(sz.top), bottom: pct(sz.bottom), width: pct(sz.side) }} />
      <div className="hatch" style={{ right: 0, top: pct(sz.top), bottom: pct(sz.bottom), width: pct(sz.side) }} />
      <div className="safe-frame" style={{ left: pct(sz.side), right: pct(sz.side), top: pct(sz.top), bottom: pct(sz.bottom) }}>
        {handle('top', { top: -8, left: '50%', marginLeft: -22 })}
        {handle('bottom', { bottom: -8, left: '50%', marginLeft: -22 })}
        {handle('side', { right: -8, top: '50%', marginTop: -22 })}
        {handle('side', { left: -8, top: '50%', marginTop: -22 })}
      </div>
    </div>
  );
}
