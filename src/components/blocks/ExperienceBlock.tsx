'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, MapPin } from 'lucide-react';
import type { ExperienceData } from '@/lib/content/schemas';
import { Reveal } from '@/components/ui/Reveal';
import { useExperience } from '@/components/providers/ExperienceProvider';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ExperienceBlockProps {
  id?: string;
  experience: ExperienceData;
}

const periodClass =
  'text-[11px] font-bold italic uppercase tracking-[0.18em] text-[var(--theme-ink)]/50';

/**
 * Journey: the entries hang off a vertical spine. With motion on, each entry's
 * segment of the spine fills as you scroll through it and its node lights as it
 * passes. With motion off (or reduced), the spine is simply drawn in full.
 */
export function ExperienceBlock({ id = 'experience', experience }: ExperienceBlockProps) {
  const { enabled } = useExperience();
  const list = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!enabled) return;
      gsap.utils.toArray<HTMLElement>('[data-entry]').forEach((entry) => {
        const fill = entry.querySelector<HTMLElement>('[data-spine-fill]');
        const node = entry.querySelector<HTMLElement>('[data-node]');

        if (fill) {
          gsap.fromTo(
            fill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: { trigger: entry, start: 'top 65%', end: 'bottom 65%', scrub: true },
            }
          );
        }

        if (node) {
          const light = (self: ScrollTrigger) =>
            node.setAttribute('data-active', self.progress > 0 ? 'true' : 'false');
          ScrollTrigger.create({
            trigger: entry,
            start: 'top 65%',
            end: 'bottom 65%',
            onRefresh: light,
            onUpdate: light,
          });
        }
      });
    },
    { scope: list, dependencies: [enabled], revertOnUpdate: true }
  );

  return (
    <section
      id={id}
      className="scroll-mt-20 md:scroll-mt-24 px-4 sm:px-6 md:px-12 py-20 md:py-28 border-t border-[var(--theme-border)]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <Reveal className="space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/50">
            {experience.eyebrow}
          </p>
          <h2 className="font-display font-black text-4xl sm:text-5xl tracking-[-0.04em] leading-[1.05] text-[var(--theme-ink)]">
            <span className="block">{experience.headlineLine1}</span>
            <span className="block italic text-[var(--theme-ink)]/35">
              {experience.headlineLine2}
            </span>
          </h2>
        </Reveal>

        <div ref={list}>
          {experience.entries.map((entry) => (
            <div
              key={entry.id}
              data-entry
              className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-4 lg:grid-cols-[12rem_2.5rem_minmax(0,1fr)] lg:gap-x-8"
            >
              {/* Period (desktop: beside the spine) */}
              <div className="hidden pt-[2.15rem] text-right lg:block">
                <span className={periodClass}>{entry.period}</span>
              </div>

              {/* Spine segment + node */}
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-[var(--theme-border)]"
                />
                <span
                  aria-hidden="true"
                  data-spine-fill
                  className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 origin-top bg-[var(--theme-ink)]/70"
                />
                <span
                  aria-hidden="true"
                  data-node
                  data-active="true"
                  className="absolute left-1/2 top-9 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[var(--theme-ink)] bg-[var(--theme-ink)] transition-all duration-300 data-[active=false]:scale-75 data-[active=false]:border-[var(--theme-ink)]/35 data-[active=false]:bg-[var(--theme-bg)]"
                />
              </div>

              <Reveal className="min-w-0 py-5">
                <div className="space-y-6 rounded-xl px-3 -mx-3 py-3 transition-colors hover:bg-[var(--theme-hover-tint)]">
                  <div className="space-y-2.5">
                    <span className={`${periodClass} block lg:hidden`}>{entry.period}</span>
                    <h3 className="font-display font-black italic uppercase text-lg sm:text-2xl tracking-tight text-[var(--theme-ink)]">
                      {entry.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--theme-ink)]/55">
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                        {entry.organization}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {entry.location}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 xl:grid-cols-2 xl:gap-10">
                    <p className="text-sm text-[var(--theme-ink)]/70 leading-relaxed">
                      {entry.summary}
                    </p>
                    <div className="space-y-2">
                      <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[var(--theme-ink)]/45">
                        HIGHLIGHTS
                      </p>
                      <ul className="space-y-1.5">
                        {entry.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-xs text-[var(--theme-ink)]/70 leading-relaxed"
                          >
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--theme-ink)]/45 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
