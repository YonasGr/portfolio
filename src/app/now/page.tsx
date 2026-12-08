import type { Metadata } from 'next';
import { getNow } from '@/lib/content/loader';
import { Reveal } from '@/components/ui/Reveal';
import { PageHeader, PageSubtitle } from '@/components/layout/PageHeader';

export const metadata: Metadata = {
  title: 'Now',
};

export default async function NowPage() {
  const now = await getNow();

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 md:px-12">
      <div className="max-w-4xl mx-auto space-y-14">
        <PageHeader eyebrow={now.eyebrow} line1={now.headlineLine1} line2={now.headlineLine2}>
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--theme-ink)]/60">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-border)] bg-[var(--theme-subtle)] px-3 py-1">
              Updated {now.updatedAt}
            </span>
            <span>·</span>
            <span>{now.location}</span>
          </div>
          <PageSubtitle>{now.summary}</PageSubtitle>
        </PageHeader>

        <div className="space-y-6">
          {now.sections.map((section, idx) => (
            <Reveal key={section.id} delay={idx * 0.05}>
              <section className="rounded-[2rem] border border-[var(--theme-border)] bg-[var(--theme-card-light)] p-7 sm:p-9 space-y-4">
                <p className="text-[10px] font-mono uppercase tracking-[0.24em] text-[var(--theme-ink)]/50">
                  {section.label}
                </p>
                <h2 className="font-display font-black uppercase text-xl sm:text-2xl tracking-tight text-[var(--theme-ink)]">
                  {section.title}
                </h2>
                <ul className="space-y-2.5 text-sm text-[var(--theme-ink)]/75 leading-relaxed">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--theme-ink)] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

