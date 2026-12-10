import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { z } from 'zod';
import type { HeroBlockSchema } from '@/lib/content/schemas';
import SplitText from '@/components/react-bits/SplitText';
import Magnet from '@/components/react-bits/Magnet';
import { HeroScene } from '@/components/blocks/HeroScene';

type HeroBlockData = z.infer<typeof HeroBlockSchema>;

export function HeroBlock({ block }: { block: HeroBlockData }) {
  return (
    <section
      id={block.id}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-24 pb-8 md:pb-10 px-4 sm:px-6 md:px-12"
    >
      <HeroScene rootId={block.id} />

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
      <div
        data-hero-stack
        className="hidden md:flex flex-1 flex-col items-center justify-center relative z-10 max-w-[90rem] w-full mx-auto pt-4"
      >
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
          <SplitText
            text={block.displayLine1}
            className="font-display font-black uppercase text-[clamp(4.5rem,10.8vw,10.25rem)] leading-[0.84] tracking-[-0.06em] text-[var(--theme-ink)] text-center"
            trigger="load"
            effect="rise"
            delay={64}
            duration={1.15}
          />
          <SplitText
            text={block.displayLine2}
            className="font-display font-black italic uppercase text-[clamp(4.5rem,10.8vw,10.25rem)] leading-[0.84] tracking-[-0.06em] text-stroke-ink text-center -mt-1 px-[0.3em] -mx-[0.3em]"
            trigger="load"
            effect="rise"
            delay={64}
            duration={1.15}
          />

          {/* Centered Monochrome Cutout Portrait */}
          {block.portrait.enabled && (
            <div
              data-hero-portrait
              className="relative -mt-[7.5vw] lg:-mt-[6.5rem] w-[260px] lg:w-[320px] aspect-[4/4.3] pointer-events-none z-10 [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-full"
                style={{ background: 'var(--theme-portrait-halo)' }}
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
            <Magnet padding={80} magnetStrength={9} maxOffset={5}>
              <a
                href={block.primaryCta.href}
                download={block.primaryCta.download}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--theme-btn-bg)] px-6 py-3 text-xs font-bold tracking-wide text-[var(--theme-btn-fg)] shadow-lg hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-fg)] active:scale-95 transition-all"
              >
                <span>{block.primaryCta.label}</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </Magnet>
            <Magnet padding={80} magnetStrength={9} maxOffset={5}>
              <Link
                href={block.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--theme-border)] bg-[var(--theme-subtle)] backdrop-blur-sm px-6 py-3 text-xs font-bold tracking-wide text-[var(--theme-ink)] shadow-sm hover:bg-[var(--theme-subtle-hover)] hover:border-[var(--theme-border-hover)] active:scale-95 transition-all"
              >
                <span>{block.secondaryCta.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Magnet>
          </div>
        </div>
      </div>

      {/* Desktop Bottom Corner Metadata */}
      <div
        data-hero-meta
        className="hidden md:flex items-end justify-between gap-8 max-w-[90rem] w-full mx-auto relative z-10 pt-6"
      >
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
        <div className="select-none">
          <SplitText
            text={block.displayLine1}
            className="!block font-display font-black uppercase text-[14.5vw] leading-[0.86] tracking-[-0.05em] text-[var(--theme-ink)]"
            trigger="load"
            effect="rise"
            delay={64}
            duration={1.15}
          />
          <SplitText
            text={block.displayLine2}
            className="!block font-display font-black italic uppercase text-[14.5vw] leading-[0.86] tracking-[-0.05em] text-stroke-ink px-[0.3em] -mx-[0.3em]"
            trigger="load"
            effect="rise"
            delay={64}
            duration={1.15}
          />
        </div>

        {block.portrait.enabled && (
          <div className="relative w-full aspect-[4/3.6] rounded-[2rem] bg-[var(--theme-portrait-mobile)] border border-[var(--theme-border)] overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full"
              style={{ background: 'var(--theme-portrait-halo)' }}
            />
            <Image
              src={block.portrait.src}
              alt={block.portrait.alt}
              fill
              priority
              sizes="100vw"
              className="object-contain object-bottom grayscale contrast-[1.06] dark:brightness-110"
            />
          </div>
        )}

        <h1 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--theme-ink)]/65 leading-relaxed">
          {block.seoHeading}
        </h1>

        <div className="grid grid-cols-2 gap-3">
          <Magnet
            padding={60}
            magnetStrength={10}
            maxOffset={3}
            style={{ display: 'block', width: '100%' }}
          >
            <a
              href={block.primaryCta.href}
              download={block.primaryCta.download}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--theme-btn-bg)] px-4 py-3 text-xs font-bold text-[var(--theme-btn-fg)]"
            >
              <span>{block.primaryCta.label}</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </Magnet>
          <Magnet
            padding={60}
            magnetStrength={10}
            maxOffset={3}
            style={{ display: 'block', width: '100%' }}
          >
            <Link
              href={block.secondaryCta.href}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[var(--theme-border)] bg-[var(--theme-subtle)] px-4 py-3 text-xs font-bold text-[var(--theme-ink)]"
            >
              <span>{block.secondaryCta.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </Magnet>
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
