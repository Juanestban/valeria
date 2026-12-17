import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { getTranslations } from 'next-intl/server';
import { getSettings, STORAGE_DIR } from '@valeria/core';
import { plain } from '@/lib/project';
import { SettingsForm } from './SettingsForm';
import { Account } from './Account';

async function Load() {
  await connection();
  const mb = await promisify(execFile)('du', ['-sm', STORAGE_DIR]).then((r) => Number(r.stdout.split('\t')[0]) || 0).catch(() => 0);
  return <SettingsForm initial={plain(getSettings())} storageDir={STORAGE_DIR} storageMb={mb} />;
}

export default async function Page() {
  const t = await getTranslations('settings');
  return (
    <>
      <header style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <h1 className="h1">{t('title')}</h1>
        <p className="sub">{t('sub')}</p>
      </header>
      <Suspense fallback={null}><Account /></Suspense>
      <Suspense fallback={null}><Load /></Suspense>
    </>
  );
}
