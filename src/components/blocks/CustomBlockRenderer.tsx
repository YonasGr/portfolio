import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { CustomSection } from '@/lib/content/schemas';
import { Reveal } from '@/components/ui/Reveal';

export function CustomBlockRenderer({ section }: { section: CustomSection }) {
  if (!section.visible) return null;

  return (
    <section
      id={section.id}
      className="scroll-mt-20 md:scroll-mt-24 px-4 sm:px-6 md:px-12 py-16 md:py-20 border-t border-[var(--theme-border)]"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        <Reveal className="space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/50">
            {section.eyebrow}
          </p>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-[-0.03em] text-[var(--theme-ink)]">
            {section.title}
          </h2>
        </Reveal>

        {section.type === 'custom-bento' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {section.cards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-card-light)] p-6 space-y-2"
              >
                {card.meta && (
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--theme-ink)]/45">
                    {card.meta}
                  </p>
                )}
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-black uppercase text-base tracking-tight text-[var(--theme-ink)]">
                    {card.title}
                  </h3>
                  {card.href && (
                    <Link href={card.href} aria-label={card.title}>
                      <ArrowUpRight className="w-4 h-4 text-[var(--theme-ink)]/60" />
                    </Link>
                  )}
                </div>
                <p className="text-sm text-[var(--theme-ink)]/70 leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {section.type === 'custom-list' && (
          <div className="divide-y divide-[var(--theme-border)] border-y border-[var(--theme-border)]">
            {section.items.map((item) => (
              <div
                key={item.label}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 items-center"
              >
                <span className="md:col-span-4 text-xs font-black uppercase tracking-[0.16em] text-[var(--theme-ink)]">
                  {item.label}
                </span>
                <span className="md:col-span-6 text-sm text-[var(--theme-ink)]/75">
                  {item.value}
                </span>
                <span className="md:col-span-2 text-[11px] font-mono uppercase tracking-widest text-[var(--theme-ink)]/45 md:text-right">
                  {item.note}
                </span>
              </div>
            ))}
          </div>
        )}

        {section.type === 'custom-prose' && (
          <div className="space-y-4 max-w-3xl">
            {section.paragraphs.map((text, i) => (
              <p key={i} className="text-sm sm:text-base text-[var(--theme-ink)]/75 leading-relaxed">
                {text}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

