import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import type { NowData, WritingData } from '@/lib/content/schemas';
import { Reveal } from '@/components/ui/Reveal';

interface PersonalPulseBlockProps {
  id?: string;
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  posts: WritingData[];
  now: NowData;
}

/** A large "doorway" into one of the personal spaces. */
function Door({ href, number, label }: { href: string; number: string; label: string }) {
  return (
    <Link
      href={href}
      transitionTypes={['nav-forward']}
      className="group flex items-baseline justify-between gap-4 border-b border-[var(--theme-ink)]/15 pb-4 transition-colors hover:border-[var(--theme-ink)]/50"
    >
      <span className="font-mono text-[10px] font-bold tracking-[0.24em] text-[var(--theme-ink)]/40">
        {number}
      </span>
      <span className="flex-1 font-display font-black uppercase text-2xl sm:text-3xl tracking-tight text-[var(--theme-ink)] transition-transform duration-300 group-hover:translate-x-1.5">
        {label}
      </span>
    </Link>
  );
}

function DoorTile({ href, number, label }: { href: string; number: string; label: string }) {
  return (
    <Link
      href={href}
      transitionTypes={['nav-forward']}
      className="group flex min-h-[8.5rem] flex-col justify-between rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-card-light)] p-5 transition-all hover:border-[var(--theme-border-hover)] hover:bg-[var(--theme-card-light-hover)]"
    >
      <span className="font-mono text-[10px] font-bold tracking-[0.24em] text-[var(--theme-ink)]/40">
        {number}
      </span>
      <span className="font-display font-black uppercase text-xl sm:text-2xl tracking-tight text-[var(--theme-ink)] transition-transform duration-300 group-hover:translate-x-1">
        {label}
      </span>
    </Link>
  );
}

export function PersonalPulseBlock({
  id = 'personal',
  eyebrow,
  headlineLine1,
  headlineLine2,
  posts,
  now,
}: PersonalPulseBlockProps) {
  return (
    <section
      id={id}
      className="scroll-mt-20 md:scroll-mt-24 px-4 sm:px-6 md:px-12 py-20 md:py-24 border-t border-[var(--theme-border)]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <Reveal className="flex flex-col gap-4">
          <div className="space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/50">
              {eyebrow}
            </p>
            <h2 className="font-display font-black text-4xl sm:text-5xl tracking-[-0.04em] leading-[1.05] text-[var(--theme-ink)]">
              <span className="block">{headlineLine1}</span>
              <span className="block italic text-[var(--theme-ink)]/35">{headlineLine2}</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Latest Field Notes */}
          <div className="lg:col-span-7 space-y-5">
            <Door href="/writing" number="01" label="All Notes ↗" />
            <div className="space-y-3">
              {posts.map((post, idx) => (
                <Reveal key={post.slug} delay={idx * 0.05}>
                  <Link
                    href={`/writing/${post.slug}`}
                    className="group block rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-card-light)] hover:bg-[var(--theme-card-light-hover)] hover:border-[var(--theme-border-hover)] p-6 transition-all"
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--theme-ink)]/45">
                      <span>{post.publishedAt}</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <h3 className="font-display font-black text-lg sm:text-xl tracking-tight text-[var(--theme-ink)] mt-2 group-hover:underline underline-offset-4">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--theme-ink)]/65 mt-2 leading-relaxed">
                      {post.subtitle}
                    </p>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--theme-ink)] mt-4">
                      <span>READ NOTE</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: Now doorway + dark Now card, then Lab / Uses doorways */}
          <div className="lg:col-span-5 space-y-5">
            <Door href="/now" number="02" label="Now ↗" />
            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl bg-[var(--theme-dark)] text-white border border-[var(--theme-border-dark-card)] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-white/55">
                      <Sparkles className="w-3.5 h-3.5 text-[var(--theme-accent)]" />
                      NOW · {now.updatedAt}
                    </span>
                    <span className="text-[10px] font-mono text-white/40">{now.location}</span>
                  </div>
                  <h3 className="font-display font-black italic uppercase text-2xl tracking-tight">
                    {now.sections[0]?.title}
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-white/70 leading-relaxed">
                    {now.sections[0]?.items.slice(0, 2).map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-[2px] bg-[var(--theme-accent)] shrink-0" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                  <Link
                    href="/now"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-black uppercase tracking-[0.12em] text-[#111111] hover:bg-white/90"
                  >
                    <span>Full /now</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/lab"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-black uppercase tracking-[0.12em] text-white hover:bg-white/10"
                  >
                    <span>Open /lab</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
            <div className="grid grid-cols-2 gap-4">
              <DoorTile href="/lab" number="03" label="Lab ↗" />
              <DoorTile href="/uses" number="04" label="Uses ↗" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
