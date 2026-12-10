import { ArrowUpRight } from 'lucide-react';
import type { ContactData, SiteConfig } from '@/lib/content/schemas';
import { BrandIcon, DomainIcon } from '@/components/ui/BrandIcon';
import { CopyButton } from '@/components/ui/CopyButton';
import { Reveal } from '@/components/ui/Reveal';
import { FinaleScene } from '@/components/blocks/FinaleScene';

interface ContactBlockProps {
  id?: string;
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  subtitle: string;
  site: SiteConfig;
  contact: ContactData;
}

/**
 * Finale: bookends the hero. A poster-scale headline, then a funnel that narrows
 * from the primary action to direct channels to the wider set of socials.
 * (The full directory lives on /contact.)
 */
export function ContactBlock({
  id = 'contact',
  eyebrow,
  headlineLine1,
  headlineLine2,
  subtitle,
  site,
  contact,
}: ContactBlockProps) {
  const contactSocials = site.socials.filter((s) => s.showInContact).slice(0, 6);
  const card = contact.availabilityCard;

  return (
    <section
      id={id}
      className="relative scroll-mt-20 md:scroll-mt-24 overflow-hidden px-4 sm:px-6 md:px-12 pt-20 md:pt-28 pb-14 md:pb-16 border-t border-[var(--theme-border)]"
    >
      <FinaleScene rootId={id} />

      <div className="max-w-7xl mx-auto space-y-14 md:space-y-16">
        {/* Poster headline */}
        <Reveal className="space-y-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/50">
            {eyebrow}
          </p>
          <h2 className="font-display font-black uppercase text-[clamp(2.75rem,8.4vw,7.75rem)] leading-[0.9] tracking-[-0.05em] text-[var(--theme-ink)]">
            <span data-finale-line className="block">
              {headlineLine1}
            </span>
            <span data-finale-line className="block italic text-[var(--theme-ink)]/35">
              {headlineLine2}
            </span>
          </h2>
          <p className="max-w-2xl text-sm sm:text-base text-[var(--theme-ink)]/65 leading-relaxed">
            {subtitle}
          </p>
        </Reveal>

        {/* Primary action */}
        <Reveal>
          <div className="flex flex-col gap-8 rounded-3xl border border-[var(--theme-border-dark-card)] bg-[var(--theme-dark)] p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-4 lg:max-w-2xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/55">
                {card.badge}
              </p>
              <h3 className="font-display font-black italic uppercase text-3xl sm:text-4xl tracking-tight">
                {card.heading}
              </h3>
              <p className="text-xs sm:text-sm text-white/65 leading-relaxed">{card.description}</p>
            </div>
            <div className="flex flex-col gap-5 lg:items-end lg:shrink-0">
              <a
                href={card.ctaHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-black uppercase tracking-[0.14em] text-[#111111] hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-fg)] active:scale-95 transition-all"
              >
                <span>{card.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <p className="flex items-center gap-3 text-xs">
                <span className="text-white/55">{card.responseTimeLabel}</span>
                <span className="font-bold text-white">{card.responseTimeValue}</span>
              </p>
            </div>
          </div>
        </Reveal>

        {/* Direct channels */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {contact.direct.slice(0, 3).map((item, idx) => (
            <Reveal key={item.label} delay={idx * 0.04}>
              <div className="flex h-full items-center justify-between gap-3 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-card-light)] p-4 transition-colors hover:bg-[var(--theme-card-light-hover)]">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="w-10 h-10 shrink-0 rounded-xl bg-[var(--theme-btn-bg)] text-[var(--theme-btn-fg)] flex items-center justify-center">
                    <DomainIcon name={item.icon} className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--theme-ink)]/45">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="block truncate text-xs sm:text-sm font-bold text-[var(--theme-ink)] hover:underline"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="truncate text-xs sm:text-sm font-bold text-[var(--theme-ink)]">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
                {item.copyValue && (
                  <CopyButton
                    value={item.copyValue}
                    label={`Copy ${item.label}`}
                    className="w-8 h-8 border-[var(--theme-border)] bg-[var(--theme-subtle)] text-[var(--theme-ink)]/65 hover:text-[var(--theme-ink)] hover:bg-[var(--theme-subtle-hover)] shrink-0"
                  />
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Socials: one compact row on desktop */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {contactSocials.map((social, idx) => (
            <Reveal key={social.id} delay={idx * 0.03}>
              <div className="group flex h-full flex-col justify-between gap-5 rounded-2xl border border-[var(--theme-border-dark-card)] bg-[var(--theme-dark)] p-4 text-white transition-all hover:-translate-y-0.5 hover:shadow-xl">
                <div className="flex items-start justify-between gap-2">
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-white"
                    style={{ backgroundColor: social.accentHex }}
                  >
                    <BrandIcon id={social.id} className="w-4 h-4" />
                  </span>
                  <div className="flex items-center gap-1">
                    <CopyButton
                      value={social.handle}
                      label={`Copy ${social.name} handle`}
                      className="w-7 h-7 border-white/10 bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/10"
                    />
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${social.name}`}
                      className="w-7 h-7 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
                    {social.name}
                  </p>
                  <p className="mt-0.5 truncate text-xs font-bold text-white">{social.handle}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
