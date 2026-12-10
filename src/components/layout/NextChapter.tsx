'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

const pad = (n: number) => String(n).padStart(2, '0');

interface NextChapterProps {
  /** Page links in site order (the footer's non-anchor links). */
  pages: { label: string; href: string }[];
  /** Where the sequence returns to after its last page. */
  homeLabel: string;
}

/**
 * End-of-page link to the next page in the site's sequence, so the subpages read as one
 * continuous path instead of dead ends. Rendered once from the root layout; it shows only
 * on pages that are part of the sequence (the home page and project pages have their own flow).
 */
export function NextChapter({ pages, homeLabel }: NextChapterProps) {
  const pathname = usePathname();
  const index = pages.findIndex((link) => link.href === pathname);
  if (index === -1) return null;

  const next = pages[index + 1] ?? { label: homeLabel, href: '/' };

  return (
    <div className="px-4 sm:px-6 md:px-12 pt-4 pb-4">
      <div className="mx-auto max-w-7xl border-t border-[var(--theme-border)] pt-8">
        <Link
          href={next.href}
          transitionTypes={['nav-forward']}
          className="group flex items-end justify-between gap-6"
        >
          <span className="space-y-2">
            <span className="block font-mono text-[10px] font-bold tracking-[0.24em] text-[var(--theme-ink)]/40">
              {pad(index + 1)} / {pad(pages.length)}
            </span>
            <span className="block font-display font-black uppercase text-5xl sm:text-7xl lg:text-8xl leading-[0.9] tracking-[-0.05em] text-[var(--theme-ink)]/80 transition-all duration-300 group-hover:translate-x-2 group-hover:text-[var(--theme-ink)]">
              {next.label}
            </span>
          </span>
          <span className="mb-2 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--theme-btn-bg)] text-[var(--theme-btn-fg)] transition-transform duration-300 group-hover:translate-x-1 sm:h-16 sm:w-16">
            <ArrowRight className="h-5 w-5" />
          </span>
        </Link>
      </div>
    </div>
  );
}
