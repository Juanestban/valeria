'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { IconChart, IconGrid, IconPlus, IconSliders } from '@/lib/icons';

const LINKS = [
  { href: '/', key: 'projects', Icon: IconGrid },
  { href: '/new', key: 'new', Icon: IconPlus },
  { href: '/metrics', key: 'metrics', Icon: IconChart },
  { href: '/settings', key: 'settings', Icon: IconSliders },
] as const;

export function NavLinks() {
  const t = useTranslations('nav');
  const path = usePathname();
  return LINKS.map(({ href, key, Icon }) => {
    const on = href === '/' ? path === '/' || path.startsWith('/projects') : path.startsWith(href);
    return <Link key={href} href={href} className="nav" aria-current={on ? 'page' : undefined}><Icon />{t(key)}</Link>;
  });
}
