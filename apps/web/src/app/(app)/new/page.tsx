import { Suspense } from 'react';
import { connection } from 'next/server';
import { getTranslations } from 'next-intl/server';
import { getSettings } from '@valeria/core';
import type { Platform } from '@valeria/core/edl';
import { NewForm } from './NewForm';

async function Form() {
  await connection();
  const s = getSettings();
  return <NewForm defaults={{ platform: s.platform as Platform, caption: s.captionPreset as 'pop' }} muapi={!!process.env.MUAPI_API_KEY} />;
}

export default async function Page() {
  const t = await getTranslations('new');
  return (
    <>
      <header style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <h1 className="h1">{t('title')}</h1>
        <p className="sub">{t('sub')}</p>
      </header>
      <Suspense fallback={null}><Form /></Suspense>
    </>
  );
}
