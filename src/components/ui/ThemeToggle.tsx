'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { mode, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle color theme"
      title={`Theme: ${mode} (click to toggle light/dark)`}
      className={cn(
        'inline-flex items-center justify-center rounded-md border border-[var(--theme-border)] bg-[var(--theme-subtle)] hover:bg-[var(--theme-subtle-hover)] text-[var(--theme-ink)]/75 hover:text-[var(--theme-ink)] transition-colors cursor-pointer active:scale-95',
        className
      )}
    >
      <Sun className="hidden dark:block w-3.5 h-3.5" aria-hidden="true" />
      <Moon className="block dark:hidden w-3.5 h-3.5" aria-hidden="true" />
    </button>
  );
}
