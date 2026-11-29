import { Briefcase, MapPin } from 'lucide-react';
import type { ExperienceData } from '@/lib/content/schemas';
import { Reveal } from '@/components/ui/Reveal';

interface ExperienceBlockProps {
  id?: string;
  experience: ExperienceData;
}

export function ExperienceBlock({ id = 'experience', experience }: ExperienceBlockProps) {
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

        <div>
          {experience.entries.map((entry, idx) => (
            <Reveal key={entry.id} delay={idx * 0.04}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-8 px-3 -mx-3 rounded-xl border-t border-[var(--theme-border)] hover:bg-[var(--theme-hover-tint)] transition-colors">
                <div className="lg:col-span-3">
                  <span className="text-[11px] font-bold italic uppercase tracking-[0.18em] text-[var(--theme-ink)]/50">
                    {entry.period}
                  </span>
                </div>

                <div className="lg:col-span-6 space-y-2.5">
                  <h3 className="font-display font-black italic uppercase text-lg sm:text-xl tracking-tight text-[var(--theme-ink)]">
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
                  <p className="text-sm text-[var(--theme-ink)]/70 leading-relaxed pt-1">
                    {entry.summary}
                  </p>
                </div>

                <div className="lg:col-span-3 space-y-2">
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

