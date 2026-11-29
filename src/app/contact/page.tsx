import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { getContact, getSiteConfig } from '@/lib/content/loader';
import { BrandIcon, DomainIcon } from '@/components/ui/BrandIcon';
import { CopyButton } from '@/components/ui/CopyButton';
import { Reveal } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Contact',
};

export default async function ContactPage() {
  const [contact, site] = await Promise.all([getContact(), getSiteConfig()]);

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 md:px-12">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Intro */}
        <div className="space-y-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/55">
            {contact.eyebrow}
          </p>
          <h1 className="font-display font-black uppercase text-4xl sm:text-6xl leading-[0.9] tracking-[-0.04em]">
            <span className="block">{contact.headlineLine1}</span>
            <span className="block italic text-[var(--theme-ink)]/35">{contact.headlineLine2}</span>
          </h1>
          <p className="text-sm sm:text-base text-[var(--theme-ink)]/70 max-w-2xl leading-relaxed">
            {contact.subtitle}
          </p>
        </div>

        {/* Direct Directory */}
        <Reveal className="space-y-4">
          <p className="text-[10px] font-black uppercase tracking-[0.26em] text-[var(--theme-ink)]/45">
            DIRECT CHANNELS
          </p>
          <div className="divide-y divide-[var(--theme-border)] border-y border-[var(--theme-border)]">
            {contact.direct.map((row) => (
              <div
                key={row.label}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--theme-hover-tint)] px-3 -mx-3 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-xl bg-[var(--theme-btn-bg)] text-[var(--theme-btn-fg)] flex items-center justify-center shrink-0">
                    <DomainIcon name={row.icon} className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--theme-ink)]/45">
                      {row.label}
                    </p>
                    <p className="text-sm sm:text-base font-bold text-[var(--theme-ink)]">
                      {row.value}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  {row.copyValue && (
                    <CopyButton
                      value={row.copyValue}
                      label={`Copy ${row.label}`}
                      className="w-9 h-9 border-[var(--theme-border)] bg-[var(--theme-subtle)] text-[var(--theme-ink)]/70 hover:text-[var(--theme-ink)] hover:bg-[var(--theme-subtle-hover)]"
                    />
                  )}
                  {row.href && (
                    <a
                      href={row.href}
                      target={row.href.startsWith('http') ? '_blank' : undefined}
                      rel={row.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--theme-btn-bg)] px-4 py-2 text-xs font-bold text-[var(--theme-btn-fg)] hover:opacity-90"
                    >
                      <span>Open</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Profiles Directory */}
        <Reveal className="space-y-4">
          <p className="text-[10px] font-black uppercase tracking-[0.26em] text-[var(--theme-ink)]/45">
            PROFILES &amp; NETWORKS
          </p>
          <div className="divide-y divide-[var(--theme-border)] border-y border-[var(--theme-border)]">
            {site.socials.map((social) => (
              <div
                key={social.id}
                className="py-4 flex items-center justify-between gap-4 hover:bg-[var(--theme-hover-tint)] px-3 -mx-3 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: social.accentHex }}
                  >
                    <BrandIcon id={social.id} className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-black uppercase tracking-wider text-[var(--theme-ink)]">
                      {social.name}
                    </p>
                    <p className="text-xs text-[var(--theme-ink)]/60 truncate">{social.handle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <CopyButton
                    value={social.handle}
                    label={`Copy ${social.name}`}
                    className="w-8 h-8 border-[var(--theme-border)] bg-[var(--theme-subtle)] text-[var(--theme-ink)]/65 hover:bg-[var(--theme-subtle-hover)]"
                  />
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${social.name}`}
                    className="w-8 h-8 rounded-lg border border-[var(--theme-border)] bg-[var(--theme-subtle)] flex items-center justify-center text-[var(--theme-ink)]/70 hover:bg-[var(--theme-btn-bg)] hover:text-[var(--theme-btn-fg)] transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

