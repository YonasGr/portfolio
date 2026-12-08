'use client';

import type { MouseEvent } from 'react';
import { scrollToElement } from '@/components/providers/ExperienceProvider';
import { useChapters } from '@/components/providers/ChapterProvider';
import { cn } from '@/lib/utils';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Slim fixed chapter index (desktop). Real links, so keyboard, screen readers and
 * no-JS all work; JS only upgrades the jump to a smooth scroll.
 */
export function ChapterRail() {
  const { chapters, activeId } = useChapters();
  if (chapters.length < 2) return null;

  const onJump = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    scrollToElement(el);
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <nav
      aria-label="Page chapters"
      className="hidden lg:block fixed right-6 xl:right-8 top-1/2 -translate-y-1/2 z-[90]"
    >
      <div className="relative">
        {/* Track + scroll progress */}
        <span
          aria-hidden="true"
          className="absolute right-[5px] top-2 bottom-2 w-px bg-[var(--theme-border)]"
        />
        <span
          aria-hidden="true"
          className="absolute right-[5px] top-2 bottom-2 w-px origin-top bg-[var(--theme-ink)]/60"
          style={{ transform: 'scaleY(var(--page-progress, 0))' }}
        />
        <ol className="relative flex flex-col items-end gap-4">
          {chapters.map((chapter, index) => {
            const active = chapter.id === activeId;
            return (
              <li key={chapter.id}>
                <a
                  href={`#${chapter.id}`}
                  onClick={(event) => onJump(event, chapter.id)}
                  aria-current={active ? 'true' : undefined}
                  aria-label={`${pad(index)} ${chapter.label}`}
                  className="group flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em]"
                >
                  <span
                    className={cn(
                      'rounded-md border border-[var(--theme-border)] bg-[var(--theme-bg)]/90 px-2 py-1 backdrop-blur-sm transition-all duration-300',
                      active
                        ? 'translate-x-0 opacity-100 text-[var(--theme-ink)]'
                        : 'translate-x-1 opacity-0 text-[var(--theme-ink)]/60 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100'
                    )}
                  >
                    {pad(index)} · {chapter.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'block rounded-full border transition-all duration-300 bg-[var(--theme-bg)]',
                      active
                        ? 'h-[11px] w-[11px] border-[var(--theme-ink)] bg-[var(--theme-ink)]'
                        : 'h-[11px] w-[11px] scale-[0.55] border-[var(--theme-ink)]/45 group-hover:scale-75'
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
