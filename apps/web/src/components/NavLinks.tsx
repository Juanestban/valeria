'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense } from 'react';
import { useTranslations } from 'next-intl';
import { IconChart, IconGrid, IconPlus, IconSliders } from '@/lib/icons';

const LINKS = [
  { href: '/', key: 'projects', Icon: IconGrid },
  { href: '/new', key: 'new', Icon: IconPlus },
  { href: '/metrics', key: 'metrics', Icon: IconChart },
  { href: '/settings', key: 'settings', Icon: IconSliders },
] as const;

function Links({ path }: { path: string | null }) {
  const t = useTranslations('nav');
  return LINKS.map(({ href, key, Icon }) => {
    const on = path === null ? false : href === '/' ? path === '/' || path.startsWith('/projects') : path.startsWith(href);
    return <Link key={href} href={href} className="nav" aria-current={on ? 'page' : undefined}><Icon />{t(key)}</Link>;
  });
}

function Active() {
  return <Links path={usePathname()} />;
}

/** El resaltado depende de la URL (dato de runtime): va en Suspense con los enlaces sin resaltar como fallback. */
export function NavLinks() {
  return <Suspense fallback={<Links path={null} />}><Active /></Suspense>;
}
