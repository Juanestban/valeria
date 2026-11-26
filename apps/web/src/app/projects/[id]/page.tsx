import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { getMessages, getStages, usageBy } from '@valeria/core';
import { plain, requireProject } from '@/lib/project';
import { Progress } from './Progress';

async function Load({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const project = requireProject(id);
  if (!project) notFound();
  return <Progress id={id} initial={plain({ project, stages: getStages(id), messages: getMessages(id), usage: usageBy('model', 0, id) })} />;
}

export default function Page(props: PageProps<'/projects/[id]'>) {
  return <Suspense fallback={null}><Load params={props.params} /></Suspense>;
}
