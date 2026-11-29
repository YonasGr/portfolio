import { ArrowUpRight } from 'lucide-react';
import type { ContactData, SiteConfig } from '@/lib/content/schemas';
import { BrandIcon, DomainIcon } from '@/components/ui/BrandIcon';
import { CopyButton } from '@/components/ui/CopyButton';
import { Reveal } from '@/components/ui/Reveal';

interface ContactBlockProps {
  id?: string;
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  subtitle: string;
  site: SiteConfig;
  contact: ContactData;
}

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

  return (
    <section
      id={id}
      className="scroll-mt-20 md:scroll-mt-24 px-4 sm:px-6 md:px-12 py-20 md:py-28 border-t border-[var(--theme-border)]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <Reveal className="space-y-3 max-w-2xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/50">
            {eyebrow}
          </p>
          <h2 className="font-display font-black text-4xl sm:text-5xl tracking-[-0.04em] leading-[1.05] text-[var(--theme-ink)]">
            <span className="block">{headlineLine1}</span>
            <span className="block italic text-[var(--theme-ink)]/35">{headlineLine2}</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--theme-ink)]/65 leading-relaxed">
            {subtitle}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 2x3 Dark Social Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactSocials.map((social, idx) => (
              <Reveal key={social.id} delay={idx * 0.04}>
                <div className="group rounded-2xl bg-[var(--theme-dark)] text-white p-5 border border-[var(--theme-border-dark-card)] flex flex-col justify-between min-h-[146px] hover:-translate-y-0.5 hover:shadow-xl transition-all">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                      style={{ backgroundColor: social.accentHex }}
                    >
                      <BrandIcon id={social.id} className="w-4 h-4" />
                    </span>
                    <div className="flex items-center gap-1.5">
                      <CopyButton
                        value={social.handle}
                        label={`Copy ${social.name} handle`}
                        className="w-8 h-8 border-white/10 bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/10"
                      />
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${social.name}`}
                        className="w-8 h-8 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="pt-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
                      {social.name}
                    </p>
                    <p className="text-sm font-bold text-white mt-0.5 truncate">{social.handle}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Right Direct Rows + Status Card */}
          <div className="lg:col-span-5 space-y-3">
            {contact.direct.slice(0, 3).map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.04}>
                <div className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-card-light)] hover:bg-[var(--theme-card-light-hover)] p-4 flex items-center justify-between gap-3 transition-colors">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-[var(--theme-btn-bg)] text-[var(--theme-btn-fg)] flex items-center justify-center shrink-0">
                      <DomainIcon name={item.icon} className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--theme-ink)]/45">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-xs sm:text-sm font-bold text-[var(--theme-ink)] hover:underline truncate block"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-xs sm:text-sm font-bold text-[var(--theme-ink)] truncate">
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

            <Reveal delay={0.12}>
              <div className="rounded-2xl bg-[var(--theme-dark)] text-white border border-[var(--theme-border-dark-card)] p-6 space-y-4">
                <div className="inline-flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ backgroundColor: 'var(--theme-status-pulse)' }}
                  />
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/55">
                    {contact.availabilityCard.badge}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display font-black italic uppercase text-xl tracking-tight">
                    {contact.availabilityCard.heading}
                  </h3>
                  <p className="text-xs text-white/65 leading-relaxed">
                    {contact.availabilityCard.description}
                  </p>
                </div>
                <a
                  href={contact.availabilityCard.ctaHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-black uppercase tracking-[0.14em] text-[#111111] hover:bg-white/90 active:scale-95 transition-all"
                >
                  <span>{contact.availabilityCard.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-card-light)] px-5 py-3.5 flex items-center justify-between text-xs">
                <span className="text-[var(--theme-ink)]/55">
                  {contact.availabilityCard.responseTimeLabel}
                </span>
                <span className="font-bold text-[var(--theme-ink)]">
                  {contact.availabilityCard.responseTimeValue}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

