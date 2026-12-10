import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  eyebrow: string;
  /** First headline line (upper-case display weight). */
  line1: string;
  /** Second headline line (italic, muted). */
  line2: string;
  /** Vertical rhythm between the header parts. */
  className?: string;
  /** Anything that follows the headline: subtitle, meta chips, etc. */
  children?: ReactNode;
}

/**
 * Shared chapter header for every subpage (/now, /lab, /writing, /contact, custom pages).
 * One implementation so the whole site opens its pages the same way.
 */
export function PageHeader({
  eyebrow,
  line1,
  line2,
  className = 'space-y-4',
  children,
}: PageHeaderProps) {
  return (
    <div className={className}>
      <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/55">
        {eyebrow}
      </p>
      <h1 className="font-display font-black uppercase text-4xl sm:text-6xl leading-[0.9] tracking-[-0.04em]">
        <span className="block">{line1}</span>
        <span className="block italic text-[var(--theme-ink)]/35">{line2}</span>
      </h1>
      {children}
    </div>
  );
}

/** Standard lead paragraph that sits under a PageHeader headline. */
export function PageSubtitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'text-sm sm:text-base text-[var(--theme-ink)]/70 max-w-2xl leading-relaxed',
        className
      )}
    >
      {children}
    </p>
  );
}
