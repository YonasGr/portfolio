import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getProjectBySlug, getProjects } from '@/lib/content/loader';
import { ProjectDetailView } from '@/components/projects/ProjectDetailView';

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: project.title,
    description: project.overview,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([getProjectBySlug(slug), getProjects()]);
  if (!project) notFound();

  const index = allProjects.findIndex((p) => p.slug === slug);
  const prev = index > 0 ? allProjects[index - 1] : null;
  const next = index < allProjects.length - 1 ? allProjects[index + 1] : null;

  return (
    <div>
      <ProjectDetailView project={project} />
      <div className="px-4 sm:px-6 md:px-12 pb-20">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--theme-border)]">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-[var(--theme-ink)]/70 hover:text-[var(--theme-ink)]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}

          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-[var(--theme-ink)]/70 hover:text-[var(--theme-ink)]"
            >
              <span>{next.title}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

