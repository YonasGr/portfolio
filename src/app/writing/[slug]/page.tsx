import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getWritingBySlug, getWritingList } from '@/lib/content/loader';
import type { WritingBlock } from '@/lib/content/schemas';

export async function generateStaticParams() {
  const posts = await getWritingList();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getWritingBySlug(slug);
  if (!post) return { title: 'Note Not Found' };
  return {
    title: post.title,
    description: post.subtitle,
    alternates: { canonical: `/writing/${post.slug}` },
  };
}

function renderWritingBlock(block: WritingBlock, idx: number) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={idx} className="text-base text-[var(--theme-ink)]/80 leading-[1.8]">
          {block.text}
        </p>
      );
    case 'heading':
      return (
        <h2
          key={idx}
          className="font-display font-black text-2xl sm:text-3xl tracking-tight text-[var(--theme-ink)] pt-4"
        >
          {block.text}
        </h2>
      );
    case 'code':
      return (
        <pre
          key={idx}
          className="rounded-2xl bg-[var(--theme-dark)] text-white p-5 font-mono text-xs overflow-x-auto border border-white/10"
        >
          <code>{block.code}</code>
        </pre>
      );
    case 'quote':
      return (
        <blockquote
          key={idx}
          className="border-l-4 border-[var(--theme-ink)] pl-5 py-1 italic text-lg text-[var(--theme-ink)]/85"
        >
          <p>{block.text}</p>
          {block.cite && (
            <footer className="text-xs font-mono not-italic text-[var(--theme-ink)]/50 mt-2">
              — {block.cite}
            </footer>
          )}
        </blockquote>
      );
    case 'callout':
      return (
        <div
          key={idx}
          className="rounded-2xl bg-[var(--theme-dark)] text-white p-6 space-y-1.5"
        >
          <p className="text-[10px] font-mono uppercase tracking-[0.24em] text-emerald-400">
            {block.label}
          </p>
          <p className="text-sm text-white/85 leading-relaxed">{block.text}</p>
        </div>
      );
    case 'list':
      return (
        <ul key={idx} className="space-y-2 pl-1">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--theme-ink)]/80">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--theme-ink)] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'image':
      return (
        <figure key={idx} className="space-y-2">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-[var(--theme-border)]">
            <Image src={block.src} alt={block.alt} fill sizes="800px" className="object-cover" />
          </div>
          {block.caption && (
            <figcaption className="text-xs text-[var(--theme-ink)]/55 text-center">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
  }
}

export default async function WritingArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getWritingBySlug(slug);
  if (!post) notFound();

  return (
    <article className="pt-28 pb-24 px-4 sm:px-6 md:px-12">
      <div className="max-w-3xl mx-auto space-y-10">
        <Link
          href="/writing"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-[var(--theme-ink)]/60 hover:text-[var(--theme-ink)]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Writing</span>
        </Link>

        <header className="space-y-4 pb-8 border-b border-[var(--theme-border)]">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--theme-ink)]/50">
            <span>{post.publishedAt}</span>
            <span>·</span>
            <span>{post.readingTime}</span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--theme-ink)]">
            {post.title}
          </h1>
          <p className="text-base text-[var(--theme-ink)]/70 leading-relaxed">{post.subtitle}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--theme-border)] bg-[var(--theme-subtle)] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--theme-ink)]/75"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="space-y-6">{post.blocks.map(renderWritingBlock)}</div>
      </div>
    </article>
  );
}

