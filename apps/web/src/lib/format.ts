export const fmtDur = (ms?: number | null) => {
  if (ms == null) return '—';
  const s = Math.round(ms / 1000);
  const mm = `${Math.floor((s % 3600) / 60)}:${String(s % 60).padStart(2, '0')}`;
  return s >= 3600 ? `${Math.floor(s / 3600)}:${mm.padStart(5, '0')}` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
export const fmtTokens = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}k` : String(n)).replace('.', ',');
export const fmtClock = (ms: number) => new Date(ms).toLocaleTimeString('es', { hour12: false });
