'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, Search, X } from 'lucide-react';
import type { SiteConfig } from '@/lib/content/schemas';
import { BrandIcon } from '@/components/ui/BrandIcon';
import { cn } from '@/lib/utils';

interface HeaderProps {
  site: SiteConfig;
}

export function Header({ site }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-md focus:bg-[var(--theme-dark)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        {site.navigation.skipLabel}
      </a>

      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-[100] px-4 sm:px-6 md:px-12 py-4 md:py-5 transition-all duration-500',
          scrolled
            ? 'bg-[var(--theme-bg)]/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-[90rem] mx-auto flex items-center justify-between gap-4">
          <Link
            href="/"
            className="text-2xl md:text-3xl font-black tracking-tighter text-[var(--theme-ink)] shrink-0"
          >
            {site.identity.wordmark}
            {site.identity.accentDot && (
              <span className="text-[var(--theme-ink)]/35 ml-0.5">.</span>
            )}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <nav aria-label="Primary navigation" className="flex items-center gap-5 lg:gap-7">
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

            {site.navigation.commandMenu.enabled && (
              <button
                type="button"
                onClick={openCommandMenu}
                aria-label="Open quick command menu"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--theme-border)] bg-white/50 px-2.5 py-1.5 text-[11px] font-mono font-semibold text-[var(--theme-ink)]/70 hover:bg-white hover:text-[var(--theme-ink)] transition-colors cursor-pointer"
              >
                <Search className="w-3 h-3" />
                <span>{site.navigation.commandMenu.shortcutHint}</span>
              </button>
            )}

            <a
              href={site.navigation.cta.href}
              className="rounded-md bg-[var(--theme-dark)] px-5 py-2.5 text-xs font-bold tracking-wide text-[var(--theme-ink-dark)] hover:opacity-90 active:scale-95 transition-all"
            >
              {site.navigation.cta.label}
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            {site.navigation.commandMenu.enabled && (
              <button
                type="button"
                onClick={openCommandMenu}
                aria-label="Open search menu"
                className="p-2 rounded-md border border-[var(--theme-border)] bg-white/60 text-[var(--theme-ink)]"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="p-2 rounded-md border border-[var(--theme-border)] bg-white/60 text-[var(--theme-ink)]"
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
                  className="rounded-xl border border-[var(--theme-border)] bg-white/60 px-4 py-3 text-sm font-bold text-[var(--theme-ink)]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/now"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-[var(--theme-border)] bg-white/60 px-4 py-3 text-sm font-bold text-[var(--theme-ink)]"
              >
                Now
              </Link>
              <Link
                href="/lab"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-[var(--theme-border)] bg-white/60 px-4 py-3 text-sm font-bold text-[var(--theme-ink)]"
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
                className="rounded-md bg-[var(--theme-dark)] px-4 py-2 text-xs font-bold text-white"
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

