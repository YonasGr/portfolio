'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import { scrollToElement } from '@/components/providers/ExperienceProvider';
import { cn } from '@/lib/utils';

export interface SectionIndexItem {
  id: string;
  label: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Sticky, scroll-aware table of contents for long pages (desktop). Real in-page links. */
export function SectionIndex({ items }: { items: SectionIndexItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = items[0]?.id ?? '';
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = item.id;
      }
      setActiveId(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  const jump = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    scrollToElement(el);
  };

  return (
    <nav aria-label="On this page" className="hidden lg:block lg:sticky lg:top-28 lg:self-start">
      <ol className="border-t border-[var(--theme-border)]">
        {items.map((item, i) => {
          const active = item.id === activeId;
          return (
            <li key={item.id} className="border-b border-[var(--theme-border)]">
              <a
                href={`#${item.id}`}
                onClick={(event) => jump(event, item.id)}
                aria-current={active ? 'true' : undefined}
                className={cn(
                  'flex items-baseline gap-3 py-3 transition-colors',
                  active
                    ? 'text-[var(--theme-ink)]'
                    : 'text-[var(--theme-ink)]/55 hover:text-[var(--theme-ink)]/85'
                )}
              >
                <span className="font-mono text-[10px] font-bold tracking-[0.2em]">
                  {pad(i + 1)}
                </span>
                <span className="text-[10px] font-bold uppercase leading-snug tracking-[0.14em]">
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
