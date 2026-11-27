import { cookies } from 'next/headers';
import { getRequestConfig } from 'next-intl/server';

export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const LOCALE_COOKIE = 'locale';

// Idioma por cookie (decisión del usuario, ADR 0018): las URLs no cambian.
export default getRequestConfig(async () => {
  const v = (await cookies()).get(LOCALE_COOKIE)?.value;
  const locale: Locale = LOCALES.includes(v as Locale) ? (v as Locale) : 'es';
  return { locale, messages: (await import(`../../messages/${locale}.json`)).default };
});
