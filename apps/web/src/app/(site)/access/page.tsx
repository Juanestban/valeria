import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { hasAccess, stripeConfigured } from '@valeria/core';
import { Brand } from '@/components/TopNav';
import { LangSwitch } from '@/components/LangSwitch';
import { currentUser, publicUser } from '@/lib/session';
import { AccessView } from './AccessView';

async function Load({ searchParams }: { searchParams: Promise<{ plan?: string; paid?: string; tab?: string }> }) {
  await connection();
  const [user, sp] = await Promise.all([currentUser(), searchParams]);
  if (hasAccess(user)) redirect('/projects');
  return (
    <AccessView
      user={user ? publicUser(user) : null}
      stripe={stripeConfigured()}
      initialPlan={sp.plan === 'enterprise' ? 'enterprise' : 'monthly'}
      initialTab={sp.tab === 'login' ? 'login' : 'register'}
      paid={sp.paid === '1'}
    />
  );
}

export default function Access(props: PageProps<'/access'>) {
  return (
    <>
      <header className="top">
        <nav className="top-in">
          <Brand />
          <div className="top-tools"><LangSwitch /></div>
        </nav>
      </header>
      <Suspense fallback={null}><Load searchParams={props.searchParams as Promise<{ plan?: string; paid?: string; tab?: string }>} /></Suspense>
    </>
  );
}
