'use client';
import { useTranslations } from 'next-intl';
import { flushSync } from 'react-dom';
import { useSyncExternalStore } from 'react';
import { IconMoon, IconSun } from '@/lib/icons';

type Theme = 'dark' | 'light';
const read = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => { listeners.add(fn); return () => listeners.delete(fn); };

export function setTheme(next: Theme, origin?: { x: number; y: number }) {
  const apply = () => {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* sin storage: solo esta sesión */ }
    listeners.forEach((l) => l());
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduce || !origin) return apply();
  const r = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y));
  document.startViewTransition(() => flushSync(apply)).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${origin.x}px ${origin.y}px)`, `circle(${r}px at ${origin.x}px ${origin.y}px)`] },
      { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)', pseudoElement: '::view-transition-new(root)' },
    );
  });
}

export function useTheme() {
  return useSyncExternalStore(subscribe, read, () => 'dark' as Theme);
}

export function ThemeToggle() {
  const t = useTranslations('theme');
  const theme = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button" className="icon-btn" aria-label={t(next === 'light' ? 'toLight' : 'toDark')}
      onClick={(e) => { const b = e.currentTarget.getBoundingClientRect(); setTheme(next, { x: b.left + b.width / 2, y: b.top + b.height / 2 }); }}
    >
      {theme === 'dark' ? <IconMoon /> : <IconSun />}
    </button>
  );
}
