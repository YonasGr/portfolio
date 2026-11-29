'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { ProjectData } from '@/lib/content/schemas';
import { ProjectDetailView } from '@/components/projects/ProjectDetailView';

export function ProjectModalWrapper({ project }: { project: ProjectData }) {
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') router.back();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [router]);

  return <ProjectDetailView project={project} isModal onClose={() => router.back()} />;
}

