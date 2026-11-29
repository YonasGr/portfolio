import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getExperiments } from '@/lib/content/loader';
import { Reveal } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Lab',
};

export default async function LabPage() {
  const lab = await getExperiments();

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-14">
        <div className="space-y-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/55">
            {lab.eyebrow}
          </p>
          <h1 className="font-display font-black uppercase text-4xl sm:text-6xl leading-[0.9] tracking-[-0.04em]">
            <span className="block">{lab.headlineLine1}</span>
            <span className="block italic text-[var(--theme-ink)]/35">{lab.headlineLine2}</span>
          </h1>
          <p className="text-sm sm:text-base text-[var(--theme-ink)]/70 max-w-2xl leading-relaxed">
            {lab.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {lab.items.map((item, idx) => {
            const external = item.href.startsWith('http');
            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <article className="h-full rounded-[2rem] bg-[var(--theme-dark)] text-white p-7 border border-[var(--theme-border-dark-card)] flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-white/45">
                      <span>
                        {item.number} / {item.category}
                      </span>
                      <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-emerald-400">
                        {item.status}
                      </span>
                    </div>
                    <h2 className="font-display font-black italic uppercase text-2xl tracking-tight">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${item.title}`}
                        className="w-9 h-9 rounded-xl bg-white text-[#111111] flex items-center justify-center shrink-0 hover:bg-white/90"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        aria-label={`Open ${item.title}`}
                        className="w-9 h-9 rounded-xl bg-white text-[#111111] flex items-center justify-center shrink-0 hover:bg-white/90"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}

