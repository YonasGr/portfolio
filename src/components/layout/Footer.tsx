import Link from 'next/link';
import type { SiteConfig } from '@/lib/content/schemas';
import { BrandIcon } from '@/components/ui/BrandIcon';

interface FooterProps {
  site: SiteConfig;
}

export function Footer({ site }: FooterProps) {
  const footerSocials = site.socials.filter((s) => s.showInFooter);

  return (
    <footer className="border-t border-[var(--theme-border)] bg-[var(--theme-surface-muted)] px-4 sm:px-6 md:px-12 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-4 space-y-2">
          <Link href="/" className="inline-block text-2xl font-black tracking-tighter text-[var(--theme-ink)]">
            {site.identity.wordmark}
            {site.identity.accentDot && <span className="text-[var(--theme-ink)]/35 ml-0.5">.</span>}
          </Link>
          <p className="text-xs text-[var(--theme-ink)]/60 max-w-xs leading-relaxed">
            {site.footer.tagline}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="md:col-span-5 flex flex-wrap md:justify-center gap-x-5 gap-y-2"
        >
          {site.footer.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--theme-ink)]/55 hover:text-[var(--theme-ink)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="md:col-span-3 flex flex-col md:items-end gap-3">
          <div className="flex items-center gap-3 text-[var(--theme-ink)]/55">
            {footerSocials.map((social) => (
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
          <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-[var(--theme-ink)]/45 md:text-right">
            {site.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}

