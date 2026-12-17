import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { getMessages, getSettings, getStages, usageBy } from '@valeria/core';
import { plain, requireProject, sourceState } from '@/lib/project';
import { HighlightView } from './HighlightView';

async function Load({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const project = requireProject(id);
  if (!project || project.kind !== 'source') notFound();
  return (
    <HighlightView
      id={id} caption={getSettings().captionPreset} muapi={!!process.env.MUAPI_API_KEY}
      initial={plain({ project, stages: getStages(id), messages: getMessages(id), usage: usageBy('model', 0, id), ...sourceState(id) })}
    />
  );
}

export default function Page(props: PageProps<'/highlights/[id]'>) {
  return <Suspense fallback={null}><Load params={props.params} /></Suspense>;
}
