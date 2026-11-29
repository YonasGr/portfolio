import Link from 'next/link';
import { ArrowUpRight, ShieldCheck, Zap } from 'lucide-react';
import type { z } from 'zod';
import type { FoundationsBlockSchema } from '@/lib/content/schemas';
import { Reveal } from '@/components/ui/Reveal';

type FoundationsData = z.infer<typeof FoundationsBlockSchema>;

export function FoundationsBlock({ block }: { block: FoundationsData }) {
  return (
    <section
      id={block.id}
      className="scroll-mt-20 md:scroll-mt-24 px-4 sm:px-6 md:px-12 py-20 md:py-28 border-t border-[var(--theme-border)]"
    >
      <div className="max-w-[90rem] mx-auto space-y-12">
        {/* Header Split */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/50">
              {block.eyebrow}
            </p>
            <h2 className="font-display font-black uppercase text-4xl sm:text-5xl lg:text-[4.25rem] leading-[0.9] tracking-[-0.04em] text-[var(--theme-ink)]">
              <span className="block">{block.headlineLine1}</span>
              <span className="block italic text-[var(--theme-ink)]/35">{block.headlineLine2}</span>
            </h2>
          </div>
          <p className="lg:col-span-4 text-sm sm:text-base text-[var(--theme-ink)]/65 leading-relaxed">
            {block.leadSummary}
          </p>
        </Reveal>

        {/* Swiss-Grid Architectural Frame */}
        <Reveal delay={0.05} className="border border-[var(--theme-border)] rounded-2xl overflow-hidden bg-[var(--theme-card-light)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 8-col Philosophy Cell */}
            <div className="lg:col-span-8 p-7 sm:p-10 md:p-12 border-b lg:border-b-0 lg:border-r border-[var(--theme-border)] flex flex-col justify-between gap-10">
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-[1.2] text-[var(--theme-ink)] max-w-2xl">
                {block.statementPrefix}{' '}
                <span className="underline decoration-4 underline-offset-8">
                  {block.statementUnderline}
                </span>{' '}
                {block.statementSuffix}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-[var(--theme-border)]">
                <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[var(--theme-ink)]/45">
                    {block.vision.label}
                  </p>
                  <p className="text-sm text-[var(--theme-ink)]/75 leading-relaxed">
                    {block.vision.text}
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[var(--theme-ink)]/45">
                    {block.strategy.label}
                  </p>
                  <p className="text-sm text-[var(--theme-ink)]/75 leading-relaxed">
                    {block.strategy.text}
                  </p>
                </div>
              </div>
            </div>

            {/* Right 4-col Metric + Security Stack */}
            <div className="lg:col-span-4 flex flex-col">
              <div className="p-8 md:p-10 bg-[var(--theme-dark)] text-[var(--theme-ink-dark)] flex flex-col justify-between min-h-[210px]">
                <Zap className="w-5 h-5 text-white/40" aria-hidden="true" />
                <div className="space-y-1.5 pt-6">
                  <p className="font-display font-black text-5xl sm:text-6xl tracking-tighter">
                    {block.metricCard.value}
                  </p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/55">
                    {block.metricCard.label}
                  </p>
                </div>
              </div>

              <div className="p-8 md:p-10 flex-1 flex flex-col justify-between gap-4 border-t border-[var(--theme-border)]">
                <ShieldCheck className="w-5 h-5 text-[var(--theme-ink)]/45" aria-hidden="true" />
                <div className="space-y-2">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[var(--theme-ink)]">
                    {block.secondaryCard.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--theme-ink)]/65 leading-relaxed">
                    {block.secondaryCard.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Core Ecosystem Row */}
          <div className="border-t border-[var(--theme-border)] p-6 sm:p-8 bg-[var(--theme-hover-tint)] space-y-6">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.26em] text-[var(--theme-ink)]/50">
              <span>{block.ecosystem.label}</span>
              <span>{block.ecosystem.countLabel}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2.5">
              {block.ecosystem.tools.map((tool) => (
                <div
                  key={tool.name}
                  title={tool.name}
                  className="group flex flex-col items-center gap-1.5 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-card-light)] px-2 py-2.5 hover:bg-[var(--theme-card-light-hover)] hover:border-[var(--theme-border-hover)] transition-all"
                >
                  <span
                    className="w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-mono font-bold text-white shadow-xs group-hover:scale-105 transition-transform"
                    style={{
                      backgroundColor: tool.accent,
                      color: tool.accent.toUpperCase() === '#F7DF1E' ? '#111111' : '#ffffff',
                    }}
                  >
                    {tool.short}
                  </span>
                  <span className="text-[9px] font-bold text-[var(--theme-ink)]/65 truncate max-w-full">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--theme-border)]">
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--theme-ink)]/50">
                {block.ecosystem.footerLeft}
              </span>
              <Link
                href={block.ecosystem.footerCtaHref}
                className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-[var(--theme-ink)] hover:opacity-70 transition-opacity"
              >
                <span>{block.ecosystem.footerCtaLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
