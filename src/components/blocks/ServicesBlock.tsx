'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import type { ServicesData } from '@/lib/content/schemas';
import { DomainIcon } from '@/components/ui/BrandIcon';
import { Reveal } from '@/components/ui/Reveal';
import { usePageScrollLock } from '@/hooks/usePageScrollLock';

interface ServicesBlockProps {
  id?: string;
  services: ServicesData;
}

export function ServicesBlock({ id = 'services', services }: ServicesBlockProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = services.items.find((item) => item.id === selectedId) ?? null;

  usePageScrollLock(selected !== null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section
      id={id}
      className="scroll-mt-20 md:scroll-mt-24 px-4 sm:px-6 md:px-12 py-20 md:py-28 border-t border-[var(--theme-border)]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Heading */}
        <Reveal className="space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/50">
            {services.eyebrow}
          </p>
          <h2 className="font-display font-black text-4xl sm:text-5xl tracking-[-0.04em] leading-[1.05] text-[var(--theme-ink)]">
            <span className="block">{services.headlineLine1}</span>
            <span className="block italic text-[var(--theme-ink)]/35">{services.headlineLine2}</span>
          </h2>
        </Reveal>

        {/* Interactive Rows */}
        <div className="space-y-3">
          {services.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.03}>
              <button
                type="button"
                onClick={() => setSelectedId(item.id)}
                className="group relative w-full text-left overflow-hidden rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-card-light)] hover:bg-[var(--theme-card-light-hover)] hover:border-[var(--theme-border-hover)] hover:shadow-lg transition-all duration-300 px-5 sm:px-7 py-5 cursor-pointer"
              >
                {/* Hover Left Gradient Stripe */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    backgroundImage: `linear-gradient(to bottom, ${item.accentFrom}, ${item.accentTo})`,
                  }}
                />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-6 flex items-center gap-4 min-w-0">
                    <span className="text-xs font-mono font-bold text-[var(--theme-ink)]/40 w-6 shrink-0">
                      {item.number}
                    </span>
                    <span
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300"
                      style={{
                        backgroundImage: `linear-gradient(135deg, ${item.accentFrom}, ${item.accentTo})`,
                      }}
                    >
                      <DomainIcon name={item.icon} className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display font-black uppercase text-sm sm:text-base tracking-tight text-[var(--theme-ink)]">
                          {item.title}
                        </h3>
                        {item.popular && (
                          <span className="rounded-full bg-[var(--theme-code-inline)] px-2.5 py-0.5 text-[9px] font-black uppercase tracking-[0.18em] text-[var(--theme-ink)]/65">
                            POPULAR
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[var(--theme-ink)]/55 mt-0.5">{item.tagline}</p>
                    </div>
                  </div>

                  <p className="md:col-span-5 text-xs sm:text-sm text-[var(--theme-ink)]/60 md:text-right leading-relaxed">
                    {item.summary}
                  </p>

                  <div className="hidden md:flex md:col-span-1 justify-end">
                    <span className="w-9 h-9 rounded-lg border border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-ink)]/55 group-hover:bg-[var(--theme-btn-bg)] group-hover:text-[var(--theme-btn-fg)] group-hover:border-transparent transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Stat Tiles */}
        <Reveal className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {services.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-card-light)] p-6 space-y-1"
            >
              <p className="font-display font-black text-3xl sm:text-4xl tracking-tight text-[var(--theme-ink)]">
                {stat.value}
              </p>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--theme-ink)]/55">
                {stat.label}
              </p>
            </div>
          ))}
        </Reveal>

        {/* Dark CTA Banner */}
        <Reveal>
          <div className="rounded-2xl bg-[var(--theme-dark)] text-[var(--theme-ink-dark)] border border-[var(--theme-border-dark-card)] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">
                {services.ctaBanner.eyebrow}
              </p>
              <h3 className="font-display font-black uppercase text-2xl sm:text-3xl tracking-tight">
                {services.ctaBanner.headline}
              </h3>
              <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                {services.ctaBanner.description}
              </p>
            </div>
            <Link
              href={services.ctaBanner.buttonHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-xs font-black uppercase tracking-[0.14em] text-[#111111] hover:bg-white/90 active:scale-95 transition-all shrink-0"
            >
              <span>{services.ctaBanner.buttonLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Service Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          data-lenis-prevent
          className="fixed inset-0 z-[250] flex items-center justify-center overflow-y-auto overscroll-contain bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[calc(100dvh-2rem)] rounded-3xl bg-[#111111] text-white border border-white/10 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="h-1.5 w-full"
              style={{
                backgroundImage: `linear-gradient(to right, ${selected.accentFrom}, ${selected.accentTo})`,
              }}
            />
            <div data-lenis-prevent className="max-h-[calc(100dvh-2.5rem)] overflow-y-auto overscroll-contain p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${selected.accentFrom}, ${selected.accentTo})`,
                    }}
                  >
                    <DomainIcon name={selected.icon} className="w-6 h-6" />
                  </span>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/45">
                      CAPABILITY {selected.number}
                    </p>
                    <h3 className="font-display font-black uppercase text-xl sm:text-2xl tracking-tight">
                      {selected.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close service details"
                  className="rounded-full p-2 bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-white/75 leading-relaxed">{selected.description}</p>

              <div className="space-y-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-white/45">
                  WHAT YOU GET
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selected.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 text-xs text-white/80"
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-white/10">
                <Link
                  href="/contact"
                  onClick={() => setSelectedId(null)}
                  className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-xs font-black uppercase tracking-[0.14em] text-[#111111] hover:bg-white/90 transition-colors"
                >
                  <span>{selected.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

