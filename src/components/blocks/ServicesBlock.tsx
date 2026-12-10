'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import type { ServicesData } from '@/lib/content/schemas';
import { DomainIcon } from '@/components/ui/BrandIcon';
import { Reveal } from '@/components/ui/Reveal';
import { useExperience } from '@/components/providers/ExperienceProvider';
import { cn } from '@/lib/utils';

interface ServicesBlockProps {
  id?: string;
  services: ServicesData;
}

type ServiceItem = ServicesData['items'][number];

/** Everything a capability has to say. Used inline (mobile) and in the sticky panel (desktop). */
function ServiceDetail({ item, showSummary }: { item: ServiceItem; showSummary: boolean }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <span
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0"
          style={{
            backgroundImage: `linear-gradient(135deg, ${item.accentFrom}, ${item.accentTo})`,
          }}
        >
          <DomainIcon name={item.icon} className="w-6 h-6" />
        </span>
        <div>
          <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/45">
            CAPABILITY {item.number}
          </p>
          <h3 className="font-display font-black uppercase text-xl sm:text-2xl tracking-tight">
            {item.title}
          </h3>
        </div>
      </div>

      {showSummary && <p className="text-sm text-white/55 leading-relaxed">{item.summary}</p>}
      <p className="text-sm text-white/75 leading-relaxed">{item.description}</p>

      <div className="space-y-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-white/45">
          WHAT YOU GET
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {item.deliverables.map((deliverable) => (
            <div
              key={deliverable}
              className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 text-xs text-white/80"
            >
              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
              <span>{deliverable}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-end pt-2 border-t border-white/10">
        <Link
          href="/contact"
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-xs font-black uppercase tracking-[0.14em] text-[#111111] hover:bg-white/90 transition-colors"
        >
          <span>{item.ctaLabel}</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches;

const panelClass =
  'rounded-3xl bg-[var(--theme-dark)] text-[var(--theme-ink-dark)] border border-[var(--theme-border-dark-card)] overflow-hidden';

export function ServicesBlock({ id = 'services', services }: ServicesBlockProps) {
  const { enabled } = useExperience();
  // `null` = nothing chosen yet: desktop shows the first capability, mobile keeps every row collapsed.
  const [openId, setOpenId] = useState<string | null>(null);
  const selected = services.items.find((item) => item.id === openId) ?? services.items[0];
  const panel = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // Soft cross-fade of the desktop panel whenever the selection changes.
  // Whatever happens to the tween (finished, killed, motion switched off mid-flight), the
  // panel's inline styles are cleared afterwards so it can never be left hidden.
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const restore = () => gsap.set(el, { clearProps: 'opacity,visibility,transform' });

    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (!enabled) {
      restore();
      return;
    }
    const tween = gsap.fromTo(
      el,
      { autoAlpha: 0, y: 12 },
      { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power3.out', onComplete: restore }
    );
    return () => {
      tween.kill();
      restore();
    };
  }, [selected.id, enabled]);

  return (
    <section
      id={id}
      className="scroll-mt-20 md:scroll-mt-24 px-4 sm:px-6 md:px-12 py-20 md:py-28 border-t border-[var(--theme-border)]"
    >
      <div className="max-w-7xl mx-auto space-y-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Heading + capability list */}
          <div className="space-y-10 lg:col-span-6">
            <Reveal className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/50">
                {services.eyebrow}
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl tracking-[-0.04em] leading-[1.05] text-[var(--theme-ink)]">
                <span className="block">{services.headlineLine1}</span>
                <span className="block italic text-[var(--theme-ink)]/35">
                  {services.headlineLine2}
                </span>
              </h2>
            </Reveal>

            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label={services.eyebrow}
              className="space-y-3"
              onKeyDown={(event) => {
                // ARIA tabs pattern: arrows / Home / End move between tabs.
                const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];
                if (!keys.includes(event.key)) return;
                const tabs = Array.from(
                  event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')
                );
                const current = tabs.indexOf(document.activeElement as HTMLButtonElement);
                if (current === -1) return;
                event.preventDefault();
                const next =
                  event.key === 'Home'
                    ? 0
                    : event.key === 'End'
                      ? tabs.length - 1
                      : (current + (event.key === 'ArrowDown' ? 1 : -1) + tabs.length) %
                        tabs.length;
                tabs[next].focus();
                if (!isDesktop()) setOpenId(services.items[next].id);
              }}
            >
              {services.items.map((item, idx) => {
                const isSelected = item.id === selected.id;
                const isOpenOnMobile = item.id === openId;
                return (
                  <Reveal key={item.id} delay={idx * 0.03}>
                    <div
                      className={cn(
                        'group relative overflow-hidden rounded-2xl border bg-[var(--theme-card-light)] transition-all duration-300',
                        isSelected
                          ? 'lg:border-[var(--theme-border-hover)] lg:shadow-lg border-[var(--theme-border)]'
                          : 'border-[var(--theme-border)] hover:bg-[var(--theme-card-light-hover)] hover:border-[var(--theme-border-hover)]'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute left-0 top-0 bottom-0 w-1 transition-opacity duration-300',
                          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                        )}
                        style={{
                          backgroundImage: `linear-gradient(to bottom, ${item.accentFrom}, ${item.accentTo})`,
                        }}
                      />
                      <button
                        type="button"
                        role="tab"
                        id={`service-tab-${item.id}`}
                        aria-selected={isSelected}
                        aria-controls={
                          isOpenOnMobile
                            ? `service-panel-${item.id}`
                            : isSelected
                              ? 'service-panel-desktop'
                              : undefined
                        }
                        aria-expanded={isOpenOnMobile}
                        // Desktop: click / focus / hover simply select. Mobile: tap toggles the accordion row.
                        onClick={() =>
                          setOpenId((prev) => (isDesktop() || prev !== item.id ? item.id : null))
                        }
                        onFocus={() => {
                          if (isDesktop()) setOpenId(item.id);
                        }}
                        onMouseEnter={() => {
                          if (isDesktop() && window.matchMedia('(hover: hover)').matches)
                            setOpenId(item.id);
                        }}
                        className="flex w-full items-center gap-4 px-5 py-4 text-left cursor-pointer sm:px-6"
                      >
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
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="font-display font-black uppercase text-sm sm:text-base tracking-tight text-[var(--theme-ink)]">
                              {item.title}
                            </span>
                            {item.popular && (
                              <span className="rounded-full bg-[var(--theme-code-inline)] px-2.5 py-0.5 text-[9px] font-black uppercase tracking-[0.18em] text-[var(--theme-ink)]/65">
                                POPULAR
                              </span>
                            )}
                          </span>
                          <span className="mt-0.5 block text-xs text-[var(--theme-ink)]/55">
                            {item.tagline}
                          </span>
                        </span>
                        <span className="hidden lg:flex w-9 h-9 shrink-0 items-center justify-center rounded-lg border border-[var(--theme-border)] text-[var(--theme-ink)]/55">
                          <ArrowRight
                            className={cn(
                              'w-4 h-4 transition-transform duration-300',
                              isSelected && 'translate-x-0.5'
                            )}
                          />
                        </span>
                        <ChevronDown
                          className={cn(
                            'w-4 h-4 shrink-0 text-[var(--theme-ink)]/55 transition-transform duration-300 lg:hidden',
                            isOpenOnMobile && 'rotate-180'
                          )}
                        />
                      </button>

                      {/* Mobile: the capability opens in place */}
                      {isOpenOnMobile && (
                        <div
                          role="tabpanel"
                          id={`service-panel-${item.id}`}
                          aria-labelledby={`service-tab-${item.id}`}
                          className="m-2 mt-0 lg:hidden"
                        >
                          <div className={cn(panelClass, 'p-5 sm:p-6')}>
                            <ServiceDetail item={item} showSummary />
                          </div>
                        </div>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Desktop: sticky detail panel */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-28">
              <div
                ref={panel}
                role="tabpanel"
                id="service-panel-desktop"
                aria-labelledby={`service-tab-${selected.id}`}
                className={panelClass}
              >
                <div
                  className="h-1.5 w-full"
                  style={{
                    backgroundImage: `linear-gradient(to right, ${selected.accentFrom}, ${selected.accentTo})`,
                  }}
                />
                <div className="p-8 xl:p-10">
                  <ServiceDetail item={selected} showSummary />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stat strip */}
        <Reveal className="grid grid-cols-1 border-y border-[var(--theme-border)] sm:grid-cols-3">
          {services.stats.map((stat) => (
            <div
              key={stat.label}
              className="space-y-1 border-[var(--theme-border)] py-7 sm:px-8 sm:py-9 [&:not(:first-child)]:border-t sm:[&:not(:first-child)]:border-t-0 sm:[&:not(:first-child)]:border-l sm:first:pl-0"
            >
              <p className="font-display font-black text-4xl sm:text-5xl tracking-tight text-[var(--theme-ink)]">
                {stat.value}
              </p>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--theme-ink)]/55">
                {stat.label}
              </p>
            </div>
          ))}
        </Reveal>

        {/* Dark CTA banner: hands the visitor on to the finale */}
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
    </section>
  );
}
