import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { getAbout, getExperience, getSiteConfig } from '@/lib/content/loader';
import { FaqAccordion } from '@/components/about/FaqAccordion';
import { Reveal } from '@/components/ui/Reveal';
import { TechIcon } from '@/components/ui/TechIcon';
import { SectionIndex } from '@/components/about/SectionIndex';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Yonas Girma, a software engineer and full-stack developer based in Addis Ababa, Ethiopia, and explore his experience, education, and technical work.',
  alternates: { canonical: '/about' },
};

export default async function AboutPage() {
  const [about, site, experience] = await Promise.all([
    getAbout(),
    getSiteConfig(),
    getExperience(),
  ]);

  const indexItems = [
    { id: 'build', label: about.whatIBuild.eyebrow },
    { id: 'stack', label: 'TECHNICAL MATRIX' },
    { id: 'journey', label: 'Experience Summary' },
    { id: 'personal', label: about.personalBanner.eyebrow },
    { id: 'faq', label: 'Frequently Asked.' },
  ];

  return (
    <div className="pt-28 pb-20">
      {/* Editorial Intro */}
      <section className="px-4 sm:px-6 md:px-12 pb-20 border-b border-[var(--theme-border)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/55">
              ✦ {about.eyebrow}
            </p>
            <h1 className="font-display font-black uppercase text-4xl sm:text-6xl lg:text-[4.5rem] leading-[0.9] tracking-[-0.04em] text-[var(--theme-ink)]">
              <span className="block">{about.headlinePrimary}</span>
              <span className="block italic text-[var(--theme-ink)]/40">
                {about.headlineSecondary}
              </span>
              <span className="block italic text-[var(--theme-ink)]/40">
                {about.headlineTertiary}
              </span>
            </h1>

            <div className="space-y-4 max-w-2xl pt-2">
              {about.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-[var(--theme-ink)]/75 leading-relaxed"
                >
                  {text}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={site.identity.cvUrl}
                download
                className="inline-flex items-center gap-2 rounded-md bg-[var(--theme-btn-bg)] px-5 py-3 text-xs font-bold text-[var(--theme-btn-fg)] hover:opacity-90"
              >
                <span>{site.identity.cvLabel}</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--theme-border)] bg-[var(--theme-subtle)] px-5 py-3 text-xs font-bold text-[var(--theme-ink)] hover:bg-[var(--theme-subtle-hover)]"
              >
                <span>{site.navigation.cta.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/4.6] rounded-[2rem] overflow-hidden border border-[var(--theme-border)] bg-[var(--theme-portrait-mobile)]">
              <Image
                src={about.portrait.src}
                alt={about.portrait.alt}
                fill
                priority
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--theme-badge-glass)] backdrop-blur-sm border border-[var(--theme-border)] px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[var(--theme-ink)]">
                <MapPin className="w-3 h-3" />
                {about.portrait.badge}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Dossier: sticky index + the rest of the page */}
      <div className="px-4 sm:px-6 md:px-12">
        <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-[9.5rem_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[11rem_minmax(0,1fr)] xl:gap-16">
          <div className="pt-20">
            <SectionIndex items={indexItems} />
          </div>
          <div className="min-w-0">
            {/* What I Build */}
            <section
              id="build"
              className="scroll-mt-24 py-20 border-b border-[var(--theme-border)]"
            >
              <div className="space-y-10">
                <Reveal className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/50">
                    {about.whatIBuild.eyebrow}
                  </p>
                  <h2 className="font-display font-black text-3xl sm:text-4xl tracking-[-0.03em]">
                    {about.whatIBuild.heading}
                  </h2>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {about.whatIBuild.cards.map((card, idx) => (
                    <Reveal key={card.title} delay={idx * 0.05}>
                      <div className="h-full rounded-[2rem] bg-[var(--theme-dark)] text-white p-7 border border-[var(--theme-border-dark-card)] space-y-3">
                        <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/45">
                          0{idx + 1} · {card.subtitle}
                        </p>
                        <h3 className="font-display font-black italic uppercase text-xl tracking-tight">
                          {card.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            {/* Categorized Stack */}
            <section
              id="stack"
              className="scroll-mt-24 py-20 border-b border-[var(--theme-border)]"
            >
              <div className="space-y-12">
                <Reveal className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/50">
                    TECHNICAL MATRIX
                  </p>
                  <h2 className="font-display font-black text-3xl sm:text-4xl tracking-[-0.03em]">
                    Languages, Frameworks &amp; Systems.
                  </h2>
                </Reveal>

                <div className="space-y-10">
                  {about.techCategories.map((cat) => (
                    <div key={cat.id} className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                        <h3 className="font-display font-black uppercase text-lg tracking-tight">
                          {cat.title}
                        </h3>
                        <p className="text-xs text-[var(--theme-ink)]/55">{cat.description}</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                        {cat.skills.map((skill) => (
                          <div
                            key={skill.name}
                            className="group rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-card-light)] hover:bg-[var(--theme-card-light-hover)] hover:border-[var(--theme-border-hover)] p-5 flex items-start gap-4 transition-all"
                          >
                            <div className="w-11 h-11 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-subtle)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
                              <TechIcon name={skill.icon} label={skill.name} className="w-6 h-6" />
                            </div>
                            <div className="min-w-0 flex-1 space-y-1.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-bold text-sm text-[var(--theme-ink)] truncate">
                                  {skill.name}
                                </span>
                                <span className="rounded-full bg-[var(--theme-code-inline)] px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-[var(--theme-ink)]/65 shrink-0">
                                  {skill.tier}
                                </span>
                              </div>
                              <p className="text-xs text-[var(--theme-ink)]/65 leading-relaxed">
                                {skill.detail}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Experience, Education & Languages */}
            <section
              id="journey"
              className="scroll-mt-24 py-20 border-b border-[var(--theme-border)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-7 space-y-6">
                  <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight">
                    Experience Summary
                  </h2>
                  <div className="divide-y divide-[var(--theme-border)] border-y border-[var(--theme-border)]">
                    {experience.entries.map((entry) => (
                      <div key={entry.id} className="py-5 space-y-1.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-display font-black italic uppercase text-base">
                            {entry.role}
                          </h3>
                          <span className="text-[11px] font-mono text-[var(--theme-ink)]/50">
                            {entry.period}
                          </span>
                        </div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-ink)]/60">
                          {entry.organization} · {entry.location}
                        </p>
                        <p className="text-sm text-[var(--theme-ink)]/70 leading-relaxed pt-1">
                          {entry.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-8">
                  <div className="space-y-4">
                    <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight">
                      Education
                    </h2>
                    {about.education.map((edu) => (
                      <div
                        key={edu.institution}
                        className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-card-light)] p-6 space-y-2.5"
                      >
                        <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--theme-ink)]/50">
                          {edu.period} · {edu.location}
                        </p>
                        <h3 className="font-display font-black uppercase text-base">
                          {edu.degree}
                        </h3>
                        <p className="text-xs font-bold text-[var(--theme-ink)]/70">
                          {edu.institution}
                        </p>
                        <ul className="space-y-1 text-xs text-[var(--theme-ink)]/70 pt-1">
                          {edu.highlights.map((h) => (
                            <li key={h}>• {h}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight">
                      Languages
                    </h2>
                    <div className="grid grid-cols-1 gap-2.5">
                      {about.languages.map((lang) => (
                        <div
                          key={lang.name}
                          className="rounded-xl border border-[var(--theme-border)] bg-[var(--theme-card-light)] px-4 py-3 flex items-center justify-between text-xs"
                        >
                          <span className="font-bold text-[var(--theme-ink)]">{lang.name}</span>
                          <span className="text-[var(--theme-ink)]/60">{lang.level}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Personal Sketchbook & Links Banner */}
            <section
              id="personal"
              className="scroll-mt-24 py-20 border-b border-[var(--theme-border)]"
            >
              <div className="rounded-[2rem] border border-[var(--theme-border)] bg-[var(--theme-card-light)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
                <div className="lg:col-span-7 p-8 sm:p-12 space-y-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--theme-ink)]/50">
                    {about.personalBanner.eyebrow}
                  </p>
                  <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
                    {about.personalBanner.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--theme-ink)]/70 leading-relaxed max-w-xl">
                    {about.personalBanner.caption}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    {about.personalBanner.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--theme-btn-bg)] px-4 py-2.5 text-xs font-bold text-[var(--theme-btn-fg)] hover:opacity-90"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px]">
                  <Image
                    src={about.personalBanner.image}
                    alt={about.personalBanner.title}
                    fill
                    sizes="(min-width: 1024px) 520px, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="scroll-mt-24 pt-20">
              <div className="max-w-4xl space-y-8">
                <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
                  Frequently Asked.
                </h2>
                <FaqAccordion items={about.faq} />
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
