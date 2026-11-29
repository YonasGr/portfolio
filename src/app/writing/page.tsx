import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getWritingList } from '@/lib/content/loader';
import { Reveal } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Writing',
};

export default async function WritingIndexPage() {
  const posts = await getWritingList();

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 md:px-12">
      <div className="max-w-5xl mx-auto space-y-14">
        <div className="space-y-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/55">
            PERSONAL / FIELD NOTES
          </p>
          <h1 className="font-display font-black uppercase text-4xl sm:text-6xl leading-[0.9] tracking-[-0.04em]">
            <span className="block">WRITING &amp;</span>
            <span className="block italic text-[var(--theme-ink)]/35">ENGINEERING NOTES.</span>
          </h1>
          <p className="text-sm sm:text-base text-[var(--theme-ink)]/70 max-w-2xl leading-relaxed">
            Essays and technical notes rendered directly from typed JSON blocks inside{' '}
            <code className="font-mono text-xs bg-[var(--theme-code-inline)] px-1.5 py-0.5 rounded">
              content/writing/*.json
            </code>
            .
          </p>
        </div>

        <div className="divide-y divide-[var(--theme-border)] border-y border-[var(--theme-border)]">
          {posts.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.04}>
              <Link
                href={`/writing/${post.slug}`}
                className="group block py-8 px-3 -mx-3 rounded-xl hover:bg-[var(--theme-hover-tint)] transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--theme-ink)]/50">
                  <span>{post.publishedAt}</span>
                  <span>{post.readingTime}</span>
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight text-[var(--theme-ink)] mt-2 group-hover:underline underline-offset-4">
                  {post.title}
                </h2>
                <p className="text-sm text-[var(--theme-ink)]/70 mt-2 leading-relaxed max-w-3xl">
                  {post.subtitle}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--theme-border)] bg-[var(--theme-subtle)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--theme-ink)]/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.14em]">
                    <span>READ</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

