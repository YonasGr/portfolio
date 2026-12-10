'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, Search, X } from 'lucide-react';
import type { SiteConfig } from '@/lib/content/schemas';
import { BrandIcon } from '@/components/ui/BrandIcon';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useChapters } from '@/components/providers/ChapterProvider';
import { cn } from '@/lib/utils';

interface HeaderProps {
  site: SiteConfig;
  allowThemeToggle?: boolean;
}

export function Header({ site, allowThemeToggle = true }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { chapters, activeIndex } = useChapters();
  const activeChapter = activeIndex > 0 ? chapters[activeIndex] : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerSocials = site.socials.filter((s) => s.showInHeader);

  function openCommandMenu() {
    window.dispatchEvent(new CustomEvent('portfolio:open-command-menu'));
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-md focus:bg-[var(--theme-btn-bg)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[var(--theme-btn-fg)]"
      >
        {site.navigation.skipLabel}
      </a>

      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-[100] px-4 sm:px-6 md:px-12 py-4 md:py-5 transition-all duration-500',
          scrolled
            ? 'bg-[var(--theme-bg)]/92 backdrop-blur-md shadow-[0_1px_0_var(--theme-border)]'
            : 'bg-transparent'
        )}
      >
        {chapters.length > 0 && (
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 bottom-0 h-px origin-left bg-[var(--theme-ink)]/70"
            data-page-progress="x"
            style={{ transform: 'scaleX(0)' }}
          />
        )}
        <div className="max-w-[90rem] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-4 min-w-0">
            <Link
              href="/"
              className="text-2xl md:text-3xl font-black tracking-tighter text-[var(--theme-ink)] shrink-0"
            >
              {site.identity.wordmark}
              {site.identity.accentDot && (
                <span className="text-[var(--theme-ink)]/35 ml-0.5">.</span>
              )}
            </Link>
            {/* Current chapter, only while a page with chapters is past its intro */}
            <span
              aria-hidden="true"
              className={cn(
                // Only where there is room: the compact (mobile) header and wide desktops, never the tight tablet nav.
                'hidden min-[380px]:max-md:block xl:block font-mono text-[10px] font-bold uppercase tracking-[0.1em] md:tracking-[0.22em] text-[var(--theme-ink)]/55 transition-opacity duration-300 truncate',
                activeChapter ? 'opacity-100' : 'opacity-0'
              )}
            >
              {activeChapter
                ? `${String(activeIndex).padStart(2, '0')} · ${activeChapter.label}`
                : '\u00a0'}
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5 lg:gap-7">
            <nav aria-label="Primary navigation" className="flex items-center gap-5 lg:gap-6">
              {site.navigation.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-xs font-bold tracking-wide text-[var(--theme-ink)]/55 hover:text-[var(--theme-ink)] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="h-4 w-px bg-[var(--theme-border)]" aria-hidden="true" />

            <div className="flex items-center gap-3 text-[var(--theme-ink)]/55">
              {headerSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target={social.url.startsWith('http') ? '_blank' : undefined}
                  rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.name}
                  className="hover:text-[var(--theme-ink)] transition-colors"
                >
                  <BrandIcon id={social.id} className="w-4 h-4" />
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {allowThemeToggle && <ThemeToggle className="h-8 w-8" />}

              {site.navigation.commandMenu.enabled && (
                <button
                  type="button"
                  onClick={openCommandMenu}
                  aria-label="Open quick command menu"
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--theme-border)] bg-[var(--theme-subtle)] px-2.5 text-[11px] font-mono font-semibold text-[var(--theme-ink)]/70 hover:bg-[var(--theme-subtle-hover)] hover:text-[var(--theme-ink)] transition-colors cursor-pointer"
                >
                  <Search className="w-3 h-3" />
                  <span>{site.navigation.commandMenu.shortcutHint}</span>
                </button>
              )}

              <a
                href={site.navigation.cta.href}
                className="rounded-md bg-[var(--theme-btn-bg)] px-5 py-2 text-xs font-bold tracking-wide text-[var(--theme-btn-fg)] hover:opacity-90 active:scale-95 transition-all"
              >
                {site.navigation.cta.label}
              </a>
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            {allowThemeToggle && <ThemeToggle className="w-9 h-9" />}
            {site.navigation.commandMenu.enabled && (
              <button
                type="button"
                onClick={openCommandMenu}
                aria-label="Open search menu"
                className="p-2 rounded-md border border-[var(--theme-border)] bg-[var(--theme-subtle)] text-[var(--theme-ink)]"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="p-2 rounded-md border border-[var(--theme-border)] bg-[var(--theme-subtle)] text-[var(--theme-ink)]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden mt-3 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-bg)]/98 backdrop-blur-xl p-5 shadow-xl space-y-5">
            <nav className="grid grid-cols-2 gap-3" aria-label="Mobile navigation">
              {site.navigation.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-[var(--theme-border)] bg-[var(--theme-subtle)] px-4 py-3 text-sm font-bold text-[var(--theme-ink)]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/now"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-[var(--theme-border)] bg-[var(--theme-subtle)] px-4 py-3 text-sm font-bold text-[var(--theme-ink)]"
              >
                Now
              </Link>
              <Link
                href="/lab"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-[var(--theme-border)] bg-[var(--theme-subtle)] px-4 py-3 text-sm font-bold text-[var(--theme-ink)]"
              >
                Lab
              </Link>
            </nav>

            <div className="flex items-center justify-between pt-3 border-t border-[var(--theme-border)]">
              <div className="flex items-center gap-3 text-[var(--theme-ink)]/70">
                {headerSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="hover:text-[var(--theme-ink)]"
                  >
                    <BrandIcon id={social.id} className="w-4 h-4" />
                  </a>
                ))}
              </div>
              <a
                href={site.navigation.cta.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md bg-[var(--theme-btn-bg)] px-4 py-2 text-xs font-bold text-[var(--theme-btn-fg)]"
              >
                {site.navigation.cta.label}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
