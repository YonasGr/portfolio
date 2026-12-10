'use client';

import { useEffect, useRef, useState, ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Globe, Play } from 'lucide-react';
import type { ProjectData } from '@/lib/content/schemas';
import { BrandIcon } from '@/components/ui/BrandIcon';
import { Reveal } from '@/components/ui/Reveal';
import { ProjectPreviewPlate } from '@/components/blocks/ProjectPreviewPlate';
import GlareHover from '@/components/react-bits/GlareHover';
import Magnet from '@/components/react-bits/Magnet';
import { scrollToElement, useExperience } from '@/components/providers/ExperienceProvider';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ProjectsBlockProps {
  id?: string;
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  subtitle: string;
  projects: ProjectData[];
}

const pad = (n: number) => String(n).padStart(2, '0');

function ProjectPlate({
  project,
  index,
  total,
  lead,
}: {
  project: ProjectData;
  index: number;
  total: number;
  lead: boolean;
}) {
  const [activeThumb, setActiveThumb] = useState(0);
  const visibleStack = project.stack.slice(0, 4);
  const extraStackCount = Math.max(0, project.stack.length - 4);
  const externalUrl = project.links.live || project.links.store || project.links.github;
  const usesGithubIcon =
    !project.links.live && !project.links.store && Boolean(project.links.github);

  return (
    <article
      id={`project-${project.slug}`}
      data-plate
      className="group flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.03] p-4 sm:p-6"
    >
      {/* Media frame */}
      <div
        className={cn(
          'relative h-52 sm:h-64 rounded-2xl bg-[var(--theme-media-dark)] border border-white/8 overflow-hidden',
          lead ? 'lg:h-[27rem]' : 'lg:h-[22rem]'
        )}
      >
        {project.hasVideo && (
          <span className="absolute top-3 left-3 z-20 inline-flex items-center gap-1 rounded-full bg-black/75 backdrop-blur-sm border border-white/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-white">
            <Play className="w-2.5 h-2.5 fill-current" />
            HAS VIDEO
          </span>
        )}

        <div data-plate-media className="absolute inset-0">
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
              <div className="flex h-full w-full gap-2 p-2.5">
                {project.screenshots.slice(0, 4).map((src, idx) => {
                  const expanded = activeThumb === idx;
                  return (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveThumb(idx)}
                      aria-label={`Preview screenshot ${idx + 1} of ${project.title}`}
                      className={cn(
                        'relative h-full min-w-0 rounded-xl overflow-hidden border transition-[flex-grow,opacity,border-color] duration-500 cursor-pointer',
                        expanded
                          ? 'flex-[3.4] border-white opacity-100'
                          : 'flex-1 border-white/10 opacity-60 hover:opacity-90'
                      )}
                    >
                      <Image
                        src={src}
                        alt={`${project.title} screenshot ${idx + 1}`}
                        fill
                        sizes="(min-width: 1024px) 560px, 80vw"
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
                  sizes="(min-width: 1024px) 940px, 90vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </GlareHover>
            </ViewTransition>
          ) : (
            <ProjectPreviewPlate project={project} />
          )}
        </div>
      </div>

      {/* Info */}
      <div className="mt-6 grid flex-1 grid-cols-1 grid-rows-[auto_1fr] gap-6 lg:grid-cols-12 lg:grid-rows-none lg:gap-10">
        <div className="space-y-4 lg:col-span-5">
          <p className="font-mono text-[10px] font-bold tracking-[0.24em] text-white/55">
            {pad(index + 1)} / {pad(total)}
          </p>
          <div className="space-y-1.5">
            <div className="flex items-start justify-between gap-3">
              <ViewTransition name={`project-title-${project.slug}`}>
                <h3
                  className={cn(
                    'font-display font-black italic uppercase tracking-tight text-white',
                    lead
                      ? 'text-2xl lg:text-4xl leading-[1.02]'
                      : 'text-xl lg:text-3xl leading-[1.04]'
                  )}
                >
                  {project.title}
                </h3>
              </ViewTransition>
              <span className="shrink-0 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-mono text-white/55">
                {project.year}
              </span>
            </div>
            <p className="text-xs lg:text-sm text-white/55">{project.subtitle}</p>
          </div>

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
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-7">
          <ul className="space-y-2 text-xs lg:text-sm text-white/60 leading-relaxed">
            {project.highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 w-1 h-1 rounded-full bg-white/40 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <Magnet
              padding={40}
              magnetStrength={14}
              maxOffset={3}
              wrapperClassName="flex-1 lg:flex-none lg:w-56"
              style={{ display: 'block' }}
            >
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
        </div>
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
  const { scenes } = useExperience();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Which project is "current": desktop = plate crossing the middle band of the
  // viewport; mobile/tablet carousel = plate nearest the scroller's centre.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const plates = Array.from(el.querySelectorAll<HTMLElement>('[data-plate]'));
    const desktop = window.matchMedia('(min-width: 1024px)');

    const observer = new IntersectionObserver(
      (entries) => {
        if (!desktop.matches) return;
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(plates.indexOf(entry.target as HTMLElement));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    plates.forEach((plate) => observer.observe(plate));

    const onScroll = () => {
      if (desktop.matches) return;
      const center = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDistance = Infinity;
      plates.forEach((plate, i) => {
        const wrapper = plate.parentElement as HTMLElement;
        const distance = Math.abs(wrapper.offsetLeft + wrapper.offsetWidth / 2 - center);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      });
      setActive(best);
    };
    el.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      el.removeEventListener('scroll', onScroll);
    };
  }, [projects.length]);

  // Desktop scene: each project's media drifts gently against the scroll.
  useGSAP(
    () => {
      if (!scenes) return;
      gsap.utils.toArray<HTMLElement>('[data-plate]').forEach((plate) => {
        const media = plate.querySelector<HTMLElement>('[data-plate-media]');
        if (!media) return;
        gsap.fromTo(
          media,
          { yPercent: -4, scale: 1.07 },
          {
            yPercent: 4,
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: plate, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });
    },
    { scope: section, dependencies: [scenes, projects.length], revertOnUpdate: true }
  );

  const goTo = (index: number) => {
    const el = track.current;
    const plate = el?.querySelectorAll<HTMLElement>('[data-plate]')[index];
    if (!el || !plate) return;
    if (window.matchMedia('(min-width: 1024px)').matches) {
      scrollToElement(plate, -112);
    } else {
      const wrapper = plate.parentElement as HTMLElement;
      el.scrollTo({
        left: wrapper.offsetLeft - (el.clientWidth - wrapper.offsetWidth) / 2,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      ref={section}
      id={id}
      className="relative scroll-mt-20 md:scroll-mt-24 overflow-hidden bg-[var(--theme-dark)] text-[var(--theme-ink-dark)] py-20 md:py-28"
    >
      <div
        className="noise-overlay pointer-events-none absolute inset-0"
        style={{ opacity: 'var(--theme-section-noise)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[19rem_minmax(0,1fr)] xl:gap-16">
        {/* Chapter header + index (sticky on desktop) */}
        <div className="lg:sticky lg:top-28 lg:self-start space-y-8 pb-10 lg:pb-0">
          <Reveal className="space-y-4">
            <div className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-white/50">
                {eyebrow}
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl tracking-[-0.04em] leading-[1.05] text-white">
                <span className="block">{headlineLine1}</span>
                <span className="block italic text-white/35">{headlineLine2}</span>
              </h2>
            </div>
            <p className="text-sm text-white/65 max-w-md leading-relaxed">{subtitle}</p>
          </Reveal>

          <nav aria-label="Projects index" className="hidden lg:block">
            <ol className="border-t border-white/10">
              {projects.map((project, i) => {
                const current = i === active;
                return (
                  <li key={project.slug} className="border-b border-white/10">
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={current ? 'true' : undefined}
                      className={cn(
                        'group/index flex w-full items-baseline gap-3 py-3 text-left transition-colors cursor-pointer',
                        current ? 'text-white' : 'text-white/55 hover:text-white/85'
                      )}
                    >
                      <span className="font-mono text-[10px] font-bold tracking-[0.2em]">
                        {pad(i + 1)}
                      </span>
                      <span className="flex-1 truncate font-display text-xs font-black uppercase italic tracking-tight">
                        {project.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'h-px bg-white transition-all duration-300',
                          current
                            ? 'w-6 opacity-100'
                            : 'w-0 opacity-0 group-hover/index:w-3 group-hover/index:opacity-60'
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>

        {/* Plates: vertical stack on desktop, snap carousel below */}
        <div className="min-w-0">
          <div
            ref={track}
            className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 md:-mx-12 md:px-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:block lg:space-y-10 lg:overflow-visible lg:px-0 lg:pb-0 lg:snap-none"
          >
            {projects.map((project, idx) => (
              <Reveal
                key={project.slug}
                className="w-[88%] shrink-0 snap-center sm:w-[70%] md:w-[58%] lg:w-auto"
              >
                <ProjectPlate
                  project={project}
                  index={idx}
                  total={projects.length}
                  lead={idx === 0}
                />
              </Reveal>
            ))}
          </div>

          {/* Carousel position (hidden on desktop, where the index does this job) */}
          <div className="mt-4 flex items-center justify-between lg:hidden">
            <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-white/60">
              {pad(active + 1)} / {pad(projects.length)}
            </p>
            <div className="flex items-center gap-2">
              {projects.map((project, i) => (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show ${project.title}`}
                  aria-current={i === active ? 'true' : undefined}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300',
                    i === active ? 'w-6 bg-white' : 'w-1.5 bg-white/30'
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
