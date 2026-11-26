import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { getMessages, getStages, usageBy } from '@valeria/core';
import { loadProjectFiles, plain, requireProject } from '@/lib/project';
import { Editor } from './Editor';

async function Load({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const project = requireProject(id);
  if (!project) notFound();
  const initial = plain({ project, stages: getStages(id), messages: getMessages(id), usage: usageBy('model', 0, id) });
  return <Editor id={id} initial={initial} files={await loadProjectFiles(id)} />;
}

export default function Page(props: PageProps<'/projects/[id]/edit'>) {
  return <Suspense fallback={null}><Load params={props.params} /></Suspense>;
}
