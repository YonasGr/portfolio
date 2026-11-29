import { notFound } from 'next/navigation';
import { getProjectBySlug } from '@/lib/content/loader';
import { ProjectModalWrapper } from '@/components/projects/ProjectModalWrapper';

export default async function ProjectInterceptModalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return <ProjectModalWrapper project={project} />;
}

