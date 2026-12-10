'use client';

import type { ReactNode } from 'react';
import { ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Globe } from 'lucide-react';
import type { ProjectData } from '@/lib/content/schemas';
import { BrandIcon } from '@/components/ui/BrandIcon';
import { Reveal } from '@/components/ui/Reveal';
import { ProjectPreviewPlate } from '@/components/blocks/ProjectPreviewPlate';

interface ProjectCaseStudyProps {
  project: ProjectData;
  prev: ProjectData | null;
  next: ProjectData | null;
}

/** A labelled row of the case-study "dossier": sticky label left, content right. */
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Reveal>
      <section className="grid grid-cols-1 gap-5 border-t border-[var(--theme-border)] py-10 lg:grid-cols-12 lg:gap-10 lg:py-14">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--theme-ink)]/50 lg:col-span-3 lg:sticky lg:top-28 lg:self-start">
          {label}
        </h2>
        <div className="lg:col-span-9">{children}</div>
      </section>
    </Reveal>
  );
}

function leadMedia(project: ProjectData) {
  // Keep the shared-element morph from the home plate: it only exists for single-cover projects.
  const sharesCover =
    project.screenshots.length <= 1 &&
    Boolean(project.coverImage || project.screenshots.length === 1);
  const src = project.coverImage ?? project.screenshots[0];
  if (!src) return <ProjectPreviewPlate project={project} />;

  const image = (
    <Image
      src={src}
      alt={`${project.title} showcase`}
      fill
      priority
      sizes="(min-width: 1280px) 1200px, 100vw"
      className="object-cover"
    />
  );
  return sharesCover ? (
    <ViewTransition name={`project-cover-${project.slug}`}>{image}</ViewTransition>
  ) : (
    image
  );
}

export function ProjectCaseStudy({ project, prev, next }: ProjectCaseStudyProps) {
  const nextCover = next ? (next.coverImage ?? next.screenshots[0]) : null;

  return (
    <div className="pt-24 md:pt-28 pb-20">
      {/* ── Stage: title, links, lead media, metrics ─────────────────────── */}
      <div className="px-4 sm:px-6 md:px-12">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[var(--theme-border-dark-card)] bg-[var(--theme-dark)] text-[var(--theme-ink-dark)]">
          <div className="flex flex-col gap-8 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:p-12">
            <div className="space-y-3 lg:max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-white/55">
                <span>{project.category}</span>
                <span>·</span>
                <span>{project.year}</span>
                {project.platforms.length > 0 && (
                  <>
                    <span>·</span>
                    <span>{project.platforms.join(' / ')}</span>
                  </>
                )}
              </div>
              <ViewTransition name={`project-title-${project.slug}`}>
                <h1 className="font-display font-black italic uppercase text-4xl sm:text-5xl lg:text-7xl leading-[0.95] tracking-tight text-white">
                  {project.title}
                </h1>
              </ViewTransition>
              <p className="text-xs sm:text-sm text-white/60 uppercase tracking-wider">
                {project.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0 lg:justify-end">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#111111] hover:bg-white/90"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Live</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10"
                >
                  <BrandIcon id="github" className="w-3.5 h-3.5" />
                  <span>Code</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              )}
              <Link
                href="/#projects"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white/80 hover:bg-white/10"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Projects</span>
              </Link>
            </div>
          </div>

          <div className="px-3 sm:px-4 lg:px-6">
            <div className="relative h-60 overflow-hidden rounded-2xl border border-white/8 bg-[var(--theme-media-dark)] sm:h-80 lg:h-[30rem]">
              {leadMedia(project)}
            </div>
          </div>

          {project.metrics.length > 0 && (
            <div className="mt-6 grid grid-cols-2 border-t border-white/10 sm:grid-cols-4">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="space-y-1 border-white/10 p-5 sm:p-6 lg:p-8 [&:not(:first-child)]:border-l [&:nth-child(3)]:border-l-0 sm:[&:nth-child(3)]:border-l"
                >
                  <p className="font-display font-black text-3xl lg:text-4xl text-white">
                    {metric.value}
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-white/45">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Dossier rows ─────────────────────────────────────────────────── */}
      <div className="mt-6 px-4 sm:px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <Row label="OVERVIEW">
            <p className="text-lg font-medium leading-relaxed text-[var(--theme-ink)] sm:text-xl lg:text-2xl">
              {project.overview}
            </p>
          </Row>

          {project.keyFeatures.length > 0 && (
            <Row label="KEY FEATURES">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.keyFeatures.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-2.5 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-subtle)] p-4 text-sm leading-relaxed text-[var(--theme-ink)]/80"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </Row>
          )}

          <Row label="CORE STACK">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--theme-border)] bg-[var(--theme-subtle)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--theme-ink)]/75"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Row>

          <Row label="ARCHITECTURE">
            <div className="space-y-8">
              <p className="font-mono text-sm leading-relaxed text-[var(--theme-ink)]/80">
                {project.architecture}
              </p>
              {project.roadmap.length > 0 && (
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[var(--theme-ink)]/45">
                    ROADMAP
                  </p>
                  <ul className="space-y-1.5 text-sm text-[var(--theme-ink)]/70">
                    {project.roadmap.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Row>

          {project.hasVideo && project.videoUrl && (
            <Row label="VIDEO">
              <div className="aspect-video w-full overflow-hidden rounded-2xl border border-[var(--theme-border)] bg-black">
                <video src={project.videoUrl} controls className="h-full w-full object-contain" />
              </div>
            </Row>
          )}

          {project.screenshots.length > 0 && (
            <Row label={`SCREENSHOTS (${project.screenshots.length})`}>
              <div className="space-y-4">
                {project.screenshots.map((src, idx) => (
                  <div
                    key={src}
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--theme-border-dark-card)] bg-[var(--theme-media-dark)]"
                  >
                    <Image
                      src={src}
                      alt={`${project.title} screenshot ${idx + 1}`}
                      fill
                      sizes="(min-width: 1280px) 900px, 100vw"
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            </Row>
          )}
        </div>
      </div>

      {/* ── Sequence: previous link + next-case portal ───────────────────── */}
      <div className="mt-6 px-4 sm:px-6 md:px-12">
        <div className="mx-auto max-w-7xl space-y-6">
          {prev && (
            <Link
              href={`/projects/${prev.slug}`}
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-[var(--theme-ink)]/70 hover:text-[var(--theme-ink)]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{prev.title}</span>
            </Link>
          )}

          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className="group relative flex min-h-[16rem] flex-col justify-end overflow-hidden rounded-[2rem] border border-[var(--theme-border-dark-card)] bg-[var(--theme-dark)] p-6 text-[var(--theme-ink-dark)] sm:p-10 lg:min-h-[22rem]"
            >
              {nextCover && (
                <Image
                  src={nextCover}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 1200px, 100vw"
                  className="object-cover opacity-30 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-45"
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--theme-dark)] via-[var(--theme-dark)]/60 to-transparent" />
              <div className="relative flex items-end justify-between gap-6">
                <div className="space-y-2">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-white/50">
                    {next.category} · {next.year}
                  </p>
                  <ViewTransition name={`project-title-${next.slug}`}>
                    <p className="font-display text-3xl font-black italic uppercase leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-6xl">
                      {next.title}
                    </p>
                  </ViewTransition>
                  <p className="text-xs uppercase tracking-wider text-white/60">{next.subtitle}</p>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-[#111111] transition-all group-hover:bg-[var(--theme-accent)] group-hover:text-[var(--theme-accent-fg)] group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
