'use client';

import { useEffect, useRef, useState, useSyncExternalStore, ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowRight, Globe, Play } from 'lucide-react';
import type { ProjectData } from '@/lib/content/schemas';
import { BrandIcon } from '@/components/ui/BrandIcon';
import { Reveal } from '@/components/ui/Reveal';
import { ProjectPreviewPlate } from '@/components/blocks/ProjectPreviewPlate';
import GlareHover from '@/components/react-bits/GlareHover';
import Magnet from '@/components/react-bits/Magnet';
import { useExperience } from '@/components/providers/ExperienceProvider';
import { computeDeckSlot } from '@/components/blocks/projects-deck';
import { cn } from '@/lib/utils';

gsap.registerPlugin(useGSAP);

const desktopQuery = '(min-width: 1024px)';
const subscribeDesktop = (onChange: () => void) => {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};
const getDesktopSnapshot = () => window.matchMedia(desktopQuery).matches;
const getDesktopServerSnapshot = () => false;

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
}: {
  project: ProjectData;
  index: number;
  total: number;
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
      className="group flex h-full flex-col rounded-[2rem] border border-white/12 bg-[#161616] p-4 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] sm:p-6"
    >
      {/* Media frame */}
      <div className="relative h-52 sm:h-64 lg:h-[24rem] rounded-2xl bg-[var(--theme-media-dark)] border border-white/8 overflow-hidden">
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
                <h3 className="font-display text-xl lg:text-3xl leading-[1.04] font-black italic uppercase tracking-tight text-white">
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
  const { enabled } = useExperience();
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  );
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const prevActiveRef = useRef(0);

  const safeActive = projects.length > 0 ? Math.min(active, projects.length - 1) : 0;

  // Mobile/tablet carousel: track plate nearest the scroller's centre.
  useEffect(() => {
    const el = track.current;
    if (!el || projects.length === 0) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>('[data-deck-card]'));

    const onScroll = () => {
      if (window.matchMedia(desktopQuery).matches) return;
      const center = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDistance = Infinity;
      cards.forEach((card, i) => {
        const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      });
      setActive(best);
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [projects.length]);

  // Desktop Offset Card Deck: GSAP shuffle when active changes; instant snap when motion is off.
  useGSAP(
    () => {
      const container = track.current;
      if (!container || projects.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add(desktopQuery, () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-deck-card]', container);
        const prevActive = prevActiveRef.current;
        const isTransition = prevActive !== safeActive && enabled;

        cards.forEach((card, idx) => {
          const slot = computeDeckSlot(idx, safeActive, projects.length);

          if (!isTransition) {
            gsap.set(card, {
              x: slot.x,
              y: slot.y,
              scale: slot.scale,
              rotation: slot.rotation,
              opacity: slot.opacity,
              zIndex: slot.zIndex,
              transformOrigin: 'center center',
            });
            return;
          }

          if (idx === prevActive) {
            const tl = gsap.timeline();
            tl.to(card, {
              x: -32,
              y: 14,
              rotation: -2.2,
              scale: 0.97,
              duration: 0.18,
              ease: 'power2.in',
              overwrite: 'auto',
            })
              .set(card, { zIndex: slot.zIndex })
              .to(card, {
                x: slot.x,
                y: slot.y,
                rotation: slot.rotation,
                scale: slot.scale,
                opacity: slot.opacity,
                duration: 0.4,
                ease: 'power3.out',
              });
          } else {
            gsap.to(card, {
              x: slot.x,
              y: slot.y,
              scale: slot.scale,
              rotation: slot.rotation,
              opacity: slot.opacity,
              zIndex: slot.zIndex,
              duration: 0.5,
              ease: 'power3.out',
              overwrite: 'auto',
            });
          }
        });

        prevActiveRef.current = safeActive;
      });

      return () => mm.revert();
    },
    { scope: section, dependencies: [safeActive, enabled, projects.length] }
  );

  const goTo = (index: number) => {
    if (index < 0 || index >= projects.length) return;
    setActive(index);
    const el = track.current;
    if (!el || window.matchMedia(desktopQuery).matches) return;
    const card = el.querySelectorAll<HTMLElement>('[data-deck-card]')[index];
    if (!card) return;
    el.scrollTo({
      left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2,
      behavior: enabled ? 'smooth' : 'auto',
    });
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
            <ol className="border-t border-white/10 lg:max-h-[calc(100vh-24rem)] lg:overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {projects.map((project, i) => {
                const current = i === safeActive;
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

        {/* Offset Card Deck on desktop, horizontal snap carousel below */}
        <div className="min-w-0">
          {projects.length > 0 && (
            <Reveal>
              <div
                ref={track}
                className={cn(
                  '-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 md:-mx-12 md:px-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:grid lg:grid-cols-1 lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0 lg:snap-none',
                  projects.length > 1 && 'lg:pt-10 lg:pr-10 xl:pt-12 xl:pr-12'
                )}
              >
                {projects.map((project, idx) => {
                  const slot = computeDeckSlot(idx, safeActive, projects.length);
                  const isBuriedDesktop = isDesktop && !slot.isFront;
                  const canClickPeek = !slot.isFront && slot.visible;

                  return (
                    <div
                      key={project.slug}
                      data-deck-card
                      aria-hidden={isBuriedDesktop ? true : undefined}
                      className={cn(
                        'relative w-[88%] shrink-0 snap-center sm:w-[70%] md:w-[58%] lg:col-start-1 lg:row-start-1 lg:w-full',
                        !slot.visible && 'lg:pointer-events-none'
                      )}
                    >
                      <div
                        inert={isBuriedDesktop ? true : undefined}
                        className="h-full"
                      >
                        <ProjectPlate
                          project={project}
                          index={idx}
                          total={projects.length}
                        />
                      </div>

                      {canClickPeek && (
                        <button
                          type="button"
                          onClick={() => goTo(idx)}
                          aria-label={`Show ${project.title}`}
                          className="hidden lg:block absolute inset-0 z-30 cursor-pointer rounded-[2rem] transition-colors hover:border hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)]"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </Reveal>
          )}

          {/* Carousel position (hidden on desktop, where the index does this job) */}
          {projects.length > 1 && (
            <div className="mt-4 flex items-center justify-between gap-4 lg:hidden">
              <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-white/60 shrink-0">
                {pad(safeActive + 1)} / {pad(projects.length)}
              </p>
              <div className="flex flex-wrap items-center justify-end gap-2">
                {projects.map((project, i) => (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show ${project.title}`}
                    aria-current={i === safeActive ? 'true' : undefined}
                    className={cn(
                      'h-1.5 rounded-full transition-all duration-300',
                      i === safeActive ? 'w-6 bg-white' : 'w-1.5 bg-white/30'
                    )}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
