import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Suspense } from 'react';
import { Sidebar } from '@/components/Sidebar';
import './globals.css';

const sans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const mono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('app');
  return { title: t('title') };
}

// Aplica el tema guardado antes de pintar para que no haya parpadeo.
// El idioma sale de una cookie (dinámico): el <html> se pinta antes y el script corrige lang.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light')document.documentElement.dataset.theme='light'}catch(e){}try{var l=document.cookie.match(/(?:^|; )locale=(es|en)/);if(l)document.documentElement.lang=l[1]}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="es" data-theme="dark" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        {/* La cookie de idioma es dato de la petición: con cacheComponents tiene que leerse dentro de Suspense. */}
        <Suspense fallback={null}>
          <NextIntlClientProvider>
            <div className="shell">
              <Sidebar />
              <main className="main">{children}</main>
            </div>
          </NextIntlClientProvider>
        </Suspense>
      </body>
    </html>
  );
}
