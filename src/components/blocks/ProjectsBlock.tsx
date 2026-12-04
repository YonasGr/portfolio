'use client';

import { useState, ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Globe, Play } from 'lucide-react';
import type { ProjectData } from '@/lib/content/schemas';
import { BrandIcon } from '@/components/ui/BrandIcon';
import { Reveal } from '@/components/ui/Reveal';
import { ProjectPreviewPlate } from '@/components/blocks/ProjectPreviewPlate';
import GlareHover from '@/components/react-bits/GlareHover';
import Magnet from '@/components/react-bits/Magnet';
import { cn } from '@/lib/utils';

interface ProjectsBlockProps {
  id?: string;
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  subtitle: string;
  projects: ProjectData[];
}

function ProjectCard({ project }: { project: ProjectData }) {
  const [activeThumb, setActiveThumb] = useState(0);
  const visibleStack = project.stack.slice(0, 4);
  const extraStackCount = Math.max(0, project.stack.length - 4);
  const externalUrl = project.links.live || project.links.store || project.links.github;
  const usesGithubIcon = !project.links.live && !project.links.store && Boolean(project.links.github);

  return (
    <article className="group flex flex-col justify-between min-w-0 w-full rounded-[2rem] bg-[var(--theme-dark)] text-[var(--theme-ink-dark)] border border-[var(--theme-border-dark-card)] p-5 sm:p-6 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
      <div className="space-y-5">
        {/* Media Frame */}
        <div className="relative h-48 rounded-2xl bg-[var(--theme-media-dark)] border border-white/8 overflow-hidden">
          {project.hasVideo && (
            <span className="absolute top-3 left-3 z-20 inline-flex items-center gap-1 rounded-full bg-black/75 backdrop-blur-sm border border-white/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-white">
              <Play className="w-2.5 h-2.5 fill-current" />
              HAS VIDEO
            </span>
          )}

          {project.screenshots.length > 1 ? (
            <GlareHover
              width="100%"
              height="100%"
              className="h-full w-full !grid !border-0"
              borderRadius="1rem"
              glareColor="var(--theme-accent)"
              glareOpacity={0.42}
              glareSize={22}
              rimGlint={false}
            >
              <div className="flex h-full w-full gap-2 p-2.5 overflow-x-auto">
                {project.screenshots.slice(0, 4).map((src, idx) => {
                  const expanded = activeThumb === idx;
                  return (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveThumb(idx)}
                      aria-label={`Preview screenshot ${idx + 1} of ${project.title}`}
                      className={cn(
                        'relative h-full shrink-0 rounded-xl overflow-hidden border transition-all duration-300 cursor-pointer',
                        expanded
                          ? 'w-44 border-white opacity-100'
                          : 'w-24 border-white/10 opacity-60 hover:opacity-90'
                      )}
                    >
                      <Image
                        src={src}
                        alt={`${project.title} screenshot ${idx + 1}`}
                        fill
                        sizes="180px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </GlareHover>
          ) : project.coverImage || project.screenshots.length === 1 ? (
            <ViewTransition name={`project-cover-${project.slug}`}>
              <GlareHover
                width="100%"
                height="100%"
                className="h-full w-full !grid !border-0"
                borderRadius="1rem"
                glareColor="var(--theme-accent)"
                glareOpacity={0.42}
                glareSize={22}
                rimGlint={false}
              >
                <Image
                  src={project.coverImage ?? project.screenshots[0]}
                  alt={`${project.title} showcase`}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </GlareHover>
            </ViewTransition>
          ) : (
            <ProjectPreviewPlate project={project} />
          )}
        </div>

        {/* Title & Category */}
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-3">
            <ViewTransition name={`project-title-${project.slug}`}>
              <h3 className="font-display font-black italic uppercase text-xl tracking-tight text-white">
                {project.title}
              </h3>
            </ViewTransition>
            <span className="shrink-0 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-mono text-white/55">
              {project.year}
            </span>
          </div>
          <p className="text-xs text-white/55">{project.subtitle}</p>
        </div>

        {/* Stack Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          {visibleStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white/75"
            >
              {tech}
            </span>
          ))}
          {extraStackCount > 0 && (
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-mono text-white/50">
              +{extraStackCount}
            </span>
          )}
        </div>

        {/* Highlights */}
        <ul className="space-y-1.5 text-xs text-white/60 leading-relaxed">
          {project.highlights.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-white/40 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2.5 pt-6">
        <Magnet padding={40} magnetStrength={14} maxOffset={3} wrapperClassName="flex-1" style={{ display: 'block' }}>
          <Link
            href={`/projects/${project.slug}`}
            scroll={false}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-black uppercase tracking-[0.14em] text-[#111111] hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-fg)] active:scale-95 transition-all"
          >
            <span>DETAILS</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Magnet>
        {externalUrl && (
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} external link`}
            className="w-11 h-11 rounded-xl border border-white/12 bg-white/[0.04] hover:bg-white/12 flex items-center justify-center text-white/75 hover:text-white transition-colors shrink-0"
          >
            {usesGithubIcon ? (
              <BrandIcon id="github" className="w-4 h-4" />
            ) : (
              <Globe className="w-4 h-4" />
            )}
          </a>
        )}
      </div>
    </article>
  );
}

export function ProjectsBlock({
  id = 'projects',
  eyebrow,
  headlineLine1,
  headlineLine2,
  subtitle,
  projects,
}: ProjectsBlockProps) {
  return (
    <section
      id={id}
      className="relative scroll-mt-20 md:scroll-mt-24 px-4 sm:px-6 md:px-12 py-20 md:py-28 border-t border-[var(--theme-border)]"
    >
      <div
        className="noise-overlay pointer-events-none absolute inset-0"
        style={{ opacity: 'var(--theme-section-noise)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/50">
              {eyebrow}
            </p>
            <h2 className="font-display font-black text-4xl sm:text-5xl tracking-[-0.04em] leading-[1.05] text-[var(--theme-ink)]">
              <span className="block">{headlineLine1}</span>
              <span className="block italic text-[var(--theme-ink)]/35">{headlineLine2}</span>
            </h2>
          </div>
          <p className="text-sm text-[var(--theme-ink)]/65 max-w-md leading-relaxed">{subtitle}</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.04} className="flex min-w-0">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

