import { getRequestConfig } from 'next-intl/server';

// shortcut: idioma fijo 'es' (ADR 0009); leer la cookie de Ajustes cuando activemos 'en'.
export const LOCALE = 'es';

export default getRequestConfig(async () => ({
  locale: LOCALE,
  messages: (await import(`../../messages/${LOCALE}.json`)).default,
}));
