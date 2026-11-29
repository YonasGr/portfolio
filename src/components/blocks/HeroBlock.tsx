import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { z } from 'zod';
import type { HeroBlockSchema } from '@/lib/content/schemas';

type HeroBlockData = z.infer<typeof HeroBlockSchema>;

export function HeroBlock({ block }: { block: HeroBlockData }) {
  return (
    <section
      id={block.id}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-24 pb-8 md:pb-10 px-4 sm:px-6 md:px-12"
    >
      {/* Tactile fractal grain overlay */}
      <div
        className="noise-overlay pointer-events-none absolute inset-0"
        style={{ opacity: 'var(--theme-hero-noise)' }}
        aria-hidden="true"
      />

      {/* Mid-plane horizontal rule behind portrait */}
      <div
        className="hidden md:block pointer-events-none absolute left-0 right-0 top-[68%] h-px bg-[var(--theme-border)]"
        aria-hidden="true"
      />

      {/* Desktop Editorial Poster Stack */}
      <div className="hidden md:flex flex-1 flex-col items-center justify-center relative z-10 max-w-[90rem] w-full mx-auto pt-4">
        {/* Status Pulse */}
        <div className="inline-flex items-center gap-2.5 mb-3">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--theme-status-pulse)' }}
          />
          <span className="text-[10px] font-bold tracking-[0.26em] uppercase text-[var(--theme-ink)]/70">
            {block.availabilityBadge}
          </span>
        </div>

        {/* Hairline-flanked Eyebrow */}
        <div className="flex items-center gap-4 mb-6">
          <span className="w-8 h-px bg-[var(--theme-ink)]/30" aria-hidden="true" />
          <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-[var(--theme-ink)]/65">
            {block.eyebrow}
          </span>
          <span className="w-8 h-px bg-[var(--theme-ink)]/30" aria-hidden="true" />
        </div>

        {/* Massive Solid-Over-Outlined Display Type */}
        <div className="relative flex flex-col items-center w-full select-none">
          <p className="font-display font-black uppercase text-[clamp(4.5rem,10.8vw,10.25rem)] leading-[0.84] tracking-[-0.06em] text-[var(--theme-ink)] text-center">
            {block.displayLine1}
          </p>
          <p className="font-display font-black italic uppercase text-[clamp(4.5rem,10.8vw,10.25rem)] leading-[0.84] tracking-[-0.06em] text-stroke-ink text-center -mt-1">
            {block.displayLine2}
          </p>

          {/* Centered Monochrome Cutout Portrait */}
          {block.portrait.enabled && (
            <div className="relative -mt-[7.5vw] lg:-mt-[6.5rem] w-[260px] lg:w-[320px] aspect-[4/4.3] pointer-events-none z-10 [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)]">
              <div
                aria-hidden="true"
                className="hidden dark:block absolute inset-2 rounded-full bg-[radial-gradient(circle_at_50%_42%,rgba(242,240,235,0.16),rgba(242,240,235,0.04)_50%,transparent_72%)]"
              />
              <Image
                src={block.portrait.src}
                alt={block.portrait.alt}
                fill
                priority
                sizes="(min-width: 1024px) 320px, 260px"
                className="object-contain object-bottom grayscale contrast-[1.08] dark:brightness-110"
              />
            </div>
          )}

          {/* Overlaid Dual CTAs */}
          <div className="relative z-20 -mt-14 flex items-center gap-3">
            <a
              href={block.primaryCta.href}
              download={block.primaryCta.download}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--theme-btn-bg)] px-6 py-3 text-xs font-bold tracking-wide text-[var(--theme-btn-fg)] shadow-lg hover:opacity-90 active:scale-95 transition-all"
            >
              <span>{block.primaryCta.label}</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
            <Link
              href={block.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--theme-border)] bg-[var(--theme-subtle)] backdrop-blur-sm px-6 py-3 text-xs font-bold tracking-wide text-[var(--theme-ink)] shadow-sm hover:bg-[var(--theme-subtle-hover)] hover:border-[var(--theme-border-hover)] active:scale-95 transition-all"
            >
              <span>{block.secondaryCta.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop Bottom Corner Metadata */}
      <div className="hidden md:flex items-end justify-between gap-8 max-w-[90rem] w-full mx-auto relative z-10 pt-6">
        <div className="space-y-1 max-w-sm">
          <p className="text-xs font-bold text-[var(--theme-ink)]">{block.locationNote}</p>
          <h1 className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-ink)]/55 leading-relaxed">
            {block.seoHeading}
          </h1>
        </div>
        <div className="flex items-center gap-6">
          {block.pillars.map((pillar) => (
            <span
              key={pillar}
              className="text-[10px] font-bold uppercase tracking-[0.26em] text-[var(--theme-ink)]/55"
            >
              {pillar}
            </span>
          ))}
        </div>
      </div>

      {/* Mobile Poster Layout */}
      <div className="md:hidden relative z-10 flex flex-col gap-5 pt-2">
        <div className="inline-flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--theme-status-pulse)' }}
          />
          <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-[var(--theme-ink)]/70">
            {block.availabilityBadge}
          </span>
        </div>

        <div className="select-none">
          <p className="font-display font-black uppercase text-[14.5vw] leading-[0.86] tracking-[-0.05em] text-[var(--theme-ink)]">
            {block.displayLine1}
          </p>
          <p className="font-display font-black italic uppercase text-[14.5vw] leading-[0.86] tracking-[-0.05em] text-stroke-ink">
            {block.displayLine2}
          </p>
        </div>

        {block.portrait.enabled && (
          <div className="relative w-full aspect-[4/3.6] rounded-[2rem] bg-[var(--theme-portrait-mobile)] border border-[var(--theme-border)] overflow-hidden">
            <div
              aria-hidden="true"
              className="hidden dark:block absolute inset-4 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(242,240,235,0.14),transparent_70%)]"
            />
            <Image
              src={block.portrait.src}
              alt={block.portrait.alt}
              fill
              priority
              sizes="100vw"
              className="object-contain object-bottom grayscale contrast-[1.06] dark:brightness-110"
            />
            <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-[var(--theme-badge-glass)] backdrop-blur-sm px-3 py-1.5 border border-[var(--theme-border)]">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: 'var(--theme-status-pulse)' }}
              />
              <span className="text-[10px] font-black uppercase tracking-[0.15em]">OPEN</span>
            </div>
          </div>
        )}

        <h1 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--theme-ink)]/65 leading-relaxed">
          {block.seoHeading}
        </h1>

        <div className="grid grid-cols-2 gap-3">
          <a
            href={block.primaryCta.href}
            download={block.primaryCta.download}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[var(--theme-btn-bg)] px-4 py-3 text-xs font-bold text-[var(--theme-btn-fg)]"
          >
            <span>{block.primaryCta.label}</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
          <Link
            href={block.secondaryCta.href}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--theme-border)] bg-[var(--theme-subtle)] px-4 py-3 text-xs font-bold text-[var(--theme-ink)]"
          >
            <span>{block.secondaryCta.label}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {block.mobileSkills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[var(--theme-border)] bg-[var(--theme-subtle)] px-3 py-1 text-[11px] font-bold text-[var(--theme-ink)]/75"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
