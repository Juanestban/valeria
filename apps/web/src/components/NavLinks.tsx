'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense } from 'react';
import { useTranslations } from 'next-intl';

const LINKS = [
  { href: '/projects', key: 'projects' },
  { href: '/highlights', key: 'highlights' },
  { href: '/metrics', key: 'metrics' },
  { href: '/settings', key: 'settings' },
] as const;

function Links({ path }: { path: string | null }) {
  const t = useTranslations('nav');
  return LINKS.map(({ href, key }) => {
    // Nuevo video vive bajo Proyectos.
    const on = path !== null && (path.startsWith(href) || (href === '/projects' && path.startsWith('/new')));
    return <Link key={href} href={href} className="nav" aria-current={on ? 'page' : undefined}>{t(key)}</Link>;
  });
}

function Active() {
  return <Links path={usePathname()} />;
}

/** El resaltado depende de la URL (dato de runtime): va en Suspense con los enlaces sin resaltar como fallback. */
export function NavLinks() {
  return <Suspense fallback={<Links path={null} />}><Active /></Suspense>;
}
