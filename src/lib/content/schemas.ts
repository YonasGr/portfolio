import { z } from 'zod';

const schemaRef = z.string().optional();

export const SocialItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  url: z.string().min(1),
  handle: z.string().min(1),
  accentHex: z.string().min(1),
  showInHeader: z.boolean().default(true),
  showInContact: z.boolean().default(true),
  showInFooter: z.boolean().default(true),
});

export const SiteSchema = z.object({
  $schema: schemaRef,
  identity: z.object({
    wordmark: z.string().min(1),
    accentDot: z.boolean().default(true),
    fullName: z.string().min(1),
    role: z.string().min(1),
    location: z.string().min(1),
    availabilityText: z.string().min(1),
    email: z.string().email(),
    phone: z.string().min(1),
    cvUrl: z.string().min(1),
    cvLabel: z.string().min(1),
    logoUrl: z.string().optional(),
  }),
  seo: z.object({
    title: z.string().min(1),
    titleTemplate: z.string().min(1),
    description: z.string().min(1),
    siteUrl: z.string().url(),
    keywords: z.array(z.string()).default([]),
  }),
  navigation: z.object({
    skipLabel: z.string().default('Skip to content'),
    items: z.array(
      z.object({
        label: z.string().min(1),
        href: z.string().min(1),
      })
    ),
    cta: z.object({
      label: z.string().min(1),
      href: z.string().min(1),
    }),
    commandMenu: z.object({
      enabled: z.boolean().default(true),
      placeholder: z.string().default('Jump to a section, project, note, or page...'),
      shortcutHint: z.string().default('⌘K'),
    }),
  }),
  socials: z.array(SocialItemSchema),
  footer: z.object({
    tagline: z.string().min(1),
    links: z.array(
      z.object({
        label: z.string().min(1),
        href: z.string().min(1),
      })
    ),
    copyright: z.string().min(1),
  }),
});

export const ThemePaletteSchema = z.object({
  background: z.string().min(1),
  surfaceMuted: z.string().min(1),
  surfaceCardLight: z.string().min(1),
  surfaceCardLightHover: z.string().min(1),
  surfaceSubtle: z.string().min(1),
  surfaceSubtleHover: z.string().min(1),
  surfaceBadgeGlass: z.string().min(1),
  surfacePortraitMobile: z.string().min(1),
  surfaceDark: z.string().min(1),
  surfaceMediaDark: z.string().min(1),
  buttonPrimaryBg: z.string().min(1),
  buttonPrimaryFg: z.string().min(1),
  inkPrimary: z.string().min(1),
  inkOnDark: z.string().min(1),
  borderSubtle: z.string().min(1),
  borderHover: z.string().min(1),
  borderDarkCard: z.string().min(1),
  hoverTint: z.string().min(1),
  codeInlineBg: z.string().min(1),
  accent: z.string().min(1),
  accentFg: z.string().min(1),
  portraitHalo: z.string().min(1),
  statusPulse: z.string().min(1).optional(),
});

export const ThemeSchema = z.object({
  $schema: schemaRef,
  defaultMode: z.enum(['system', 'light', 'dark']).default('system'),
  allowToggle: z.boolean().default(true),
  light: ThemePaletteSchema,
  dark: ThemePaletteSchema,
  texture: z.object({
    enableNoise: z.boolean().default(true),
    heroNoiseOpacity: z.number().min(0).max(0.25).default(0.025),
    sectionNoiseOpacity: z.number().min(0).max(0.25).default(0.05),
    darkNoiseOpacity: z.number().min(0).max(0.25).default(0.035),
  }),
  typography: z.object({
    displayFont: z.enum(['outfit', 'inter']).default('outfit'),
    bodyFont: z.enum(['outfit', 'inter']).default('outfit'),
    monoFont: z.enum(['jetbrains-mono']).default('jetbrains-mono'),
  }),
  motion: z.object({
    enableRevealAnimations: z.boolean().default(true),
    enableViewTransitions: z.boolean().default(true),
  }),
});

export const ServicesSchema = z.object({
  $schema: schemaRef,
  eyebrow: z.string().min(1),
  headlineLine1: z.string().min(1),
  headlineLine2: z.string().min(1),
  items: z.array(
    z.object({
      id: z.string().min(1),
      number: z.string().min(1),
      title: z.string().min(1),
      tagline: z.string().min(1),
      summary: z.string().min(1),
      popular: z.boolean().default(false),
      accentFrom: z.string().min(1),
      accentTo: z.string().min(1),
      icon: z.string().min(1),
      description: z.string().min(1),
      deliverables: z.array(z.string().min(1)).min(1),
      ctaLabel: z.string().min(1),
    })
  ),
  stats: z.array(
    z.object({
      value: z.string().min(1),
      label: z.string().min(1),
    })
  ),
  ctaBanner: z.object({
    eyebrow: z.string().min(1),
    headline: z.string().min(1),
    description: z.string().min(1),
    buttonLabel: z.string().min(1),
    buttonHref: z.string().min(1),
  }),
});

export const ExperienceSchema = z.object({
  $schema: schemaRef,
  eyebrow: z.string().min(1),
  headlineLine1: z.string().min(1),
  headlineLine2: z.string().min(1),
  entries: z.array(
    z.object({
      id: z.string().min(1),
      period: z.string().min(1),
      role: z.string().min(1),
      organization: z.string().min(1),
      location: z.string().min(1),
      summary: z.string().min(1),
      highlights: z.array(z.string().min(1)).min(1),
    })
  ),
});

export const ProjectSchema = z.object({
  $schema: schemaRef,
  slug: z.string().min(1),
  order: z.number().int().nonnegative().default(99),
  featured: z.boolean().default(true),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  category: z.string().min(1),
  year: z.string().min(1),
  hasVideo: z.boolean().default(false),
  videoUrl: z.string().optional(),
  coverImage: z.string().optional(),
  screenshots: z.array(z.string()).default([]),
  previewVariant: z
    .enum([
      'mobile-showcase',
      'webgl-configurator',
      'distributed-pipeline',
      'telehealth-mesh',
      'terminal-cli',
      'token-matrix',
      'default',
    ])
    .default('default'),
  platforms: z.array(z.string()).default([]),
  stack: z.array(z.string().min(1)).min(1),
  highlights: z.array(z.string().min(1)).min(1),
  overview: z.string().min(1),
  metrics: z
    .array(
      z.object({
        label: z.string().min(1),
        value: z.string().min(1),
      })
    )
    .default([]),
  keyFeatures: z.array(z.string().min(1)).default([]),
  architecture: z.string().min(1),
  roadmap: z.array(z.string().min(1)).default([]),
  links: z
    .object({
      live: z.string().optional(),
      github: z.string().optional(),
      store: z.string().optional(),
    })
    .default({}),
});

export const WritingBlockSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('paragraph'), text: z.string().min(1) }),
  z.object({ type: z.literal('heading'), text: z.string().min(1) }),
  z.object({
    type: z.literal('code'),
    language: z.string().default('ts'),
    code: z.string().min(1),
  }),
  z.object({ type: z.literal('quote'), text: z.string().min(1), cite: z.string().optional() }),
  z.object({ type: z.literal('callout'), label: z.string().min(1), text: z.string().min(1) }),
  z.object({
    type: z.literal('image'),
    src: z.string().min(1),
    alt: z.string().min(1),
    caption: z.string().optional(),
  }),
  z.object({ type: z.literal('list'), items: z.array(z.string().min(1)).min(1) }),
]);

export const WritingSchema = z.object({
  $schema: schemaRef,
  slug: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  publishedAt: z.string().min(1),
  readingTime: z.string().min(1),
  tags: z.array(z.string().min(1)).default([]),
  featured: z.boolean().default(true),
  blocks: z.array(WritingBlockSchema).min(1),
});

export const AboutSchema = z.object({
  $schema: schemaRef,
  eyebrow: z.string().min(1),
  headlinePrimary: z.string().min(1),
  headlineSecondary: z.string().min(1),
  headlineTertiary: z.string().min(1),
  paragraphs: z.array(z.string().min(1)).min(1),
  portrait: z.object({
    src: z.string().min(1),
    alt: z.string().min(1),
    badge: z.string().min(1),
  }),
  statusPill: z.string().min(1).optional(),
  whatIBuild: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    cards: z.array(
      z.object({
        title: z.string().min(1),
        subtitle: z.string().min(1),
        description: z.string().min(1),
      })
    ),
  }),
  techCategories: z.array(
    z.object({
      id: z.string().min(1),
      title: z.string().min(1),
      description: z.string().min(1),
      skills: z.array(
        z.object({
          name: z.string().min(1),
          icon: z.string().min(1),
          tier: z.string().min(1),
          detail: z.string().min(1),
        })
      ),
    })
  ),
  education: z.array(
    z.object({
      institution: z.string().min(1),
      degree: z.string().min(1),
      period: z.string().min(1),
      location: z.string().min(1),
      highlights: z.array(z.string().min(1)),
    })
  ),
  languages: z.array(
    z.object({
      name: z.string().min(1),
      level: z.string().min(1),
    })
  ),
  personalBanner: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    image: z.string().min(1),
    caption: z.string().min(1),
    links: z.array(z.object({ label: z.string().min(1), href: z.string().min(1) })),
  }),
  faq: z.array(
    z.object({
      question: z.string().min(1),
      answer: z.string().min(1),
    })
  ),
});

export const ContactSchema = z.object({
  $schema: schemaRef,
  eyebrow: z.string().min(1),
  headlineLine1: z.string().min(1),
  headlineLine2: z.string().min(1),
  subtitle: z.string().min(1),
  direct: z.array(
    z.object({
      label: z.string().min(1),
      value: z.string().min(1),
      href: z.string().optional(),
      copyValue: z.string().optional(),
      icon: z.string().min(1),
    })
  ),
  availabilityCard: z.object({
    badge: z.string().min(1),
    heading: z.string().min(1),
    description: z.string().min(1),
    ctaLabel: z.string().min(1),
    ctaHref: z.string().min(1),
    responseTimeLabel: z.string().min(1),
    responseTimeValue: z.string().min(1),
  }),
});

export const NowSchema = z.object({
  $schema: schemaRef,
  eyebrow: z.string().min(1),
  headlineLine1: z.string().min(1),
  headlineLine2: z.string().min(1),
  updatedAt: z.string().min(1),
  location: z.string().min(1),
  summary: z.string().min(1),
  sections: z.array(
    z.object({
      id: z.string().min(1),
      label: z.string().min(1),
      title: z.string().min(1),
      items: z.array(z.string().min(1)).min(1),
    })
  ),
});

export const ExperimentsSchema = z.object({
  $schema: schemaRef,
  eyebrow: z.string().min(1),
  headlineLine1: z.string().min(1),
  headlineLine2: z.string().min(1),
  subtitle: z.string().min(1),
  items: z.array(
    z.object({
      id: z.string().min(1),
      number: z.string().min(1),
      title: z.string().min(1),
      category: z.string().min(1),
      status: z.string().min(1),
      year: z.string().min(1),
      summary: z.string().min(1),
      stack: z.array(z.string().min(1)),
      href: z.string().min(1),
    })
  ),
});

export const CustomSectionSchema = z.discriminatedUnion('type', [
  z.object({
    id: z.string().min(1),
    type: z.literal('custom-bento'),
    visible: z.boolean().default(true),
    chapter: z.string().min(1).optional(),
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    cards: z.array(
      z.object({
        title: z.string().min(1),
        meta: z.string().optional(),
        description: z.string().min(1),
        href: z.string().optional(),
      })
    ),
  }),
  z.object({
    id: z.string().min(1),
    type: z.literal('custom-list'),
    visible: z.boolean().default(true),
    chapter: z.string().min(1).optional(),
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    items: z.array(
      z.object({
        label: z.string().min(1),
        value: z.string().min(1),
        note: z.string().optional(),
        href: z.string().optional(),
      })
    ),
  }),
  z.object({
    id: z.string().min(1),
    type: z.literal('custom-prose'),
    visible: z.boolean().default(true),
    chapter: z.string().min(1).optional(),
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    paragraphs: z.array(z.string().min(1)).min(1),
  }),
]);

export const CustomPageSchema = z.object({
  $schema: schemaRef,
  slug: z.string().min(1),
  eyebrow: z.string().min(1),
  headlineLine1: z.string().min(1),
  headlineLine2: z.string().min(1),
  subtitle: z.string().min(1),
  sections: z.array(CustomSectionSchema).min(1),
});

export const HeroBlockSchema = z.object({
  id: z.string().min(1),
  type: z.literal('hero'),
  visible: z.boolean().default(true),
  chapter: z.string().min(1).optional(),
  availabilityBadge: z.string().min(1).optional(),
  eyebrow: z.string().min(1),
  displayLine1: z.string().min(1),
  displayLine2: z.string().min(1),
  seoHeading: z.string().min(1),
  locationNote: z.string().min(1),
  pillars: z.array(z.string().min(1)),
  portrait: z.object({
    enabled: z.boolean().default(true),
    src: z.string().min(1),
    alt: z.string().min(1),
  }),
  mobileSkills: z.array(z.string().min(1)),
  primaryCta: z.object({
    label: z.string().min(1),
    href: z.string().min(1),
    download: z.boolean().optional(),
  }),
  secondaryCta: z.object({
    label: z.string().min(1),
    href: z.string().min(1),
  }),
});

export const FoundationsBlockSchema = z.object({
  id: z.string().min(1),
  type: z.literal('foundations'),
  visible: z.boolean().default(true),
  chapter: z.string().min(1).optional(),
  eyebrow: z.string().min(1),
  headlineLine1: z.string().min(1),
  headlineLine2: z.string().min(1),
  leadSummary: z.string().min(1),
  statementPrefix: z.string().min(1),
  statementUnderline: z.string().min(1),
  statementSuffix: z.string().min(1),
  vision: z.object({ label: z.string().min(1), text: z.string().min(1) }),
  strategy: z.object({ label: z.string().min(1), text: z.string().min(1) }),
  metricCard: z.object({ value: z.string().min(1), label: z.string().min(1) }),
  secondaryCard: z.object({ title: z.string().min(1), description: z.string().min(1) }),
  ecosystem: z.object({
    label: z.string().min(1),
    countLabel: z.string().min(1),
    tools: z.array(
      z.object({
        name: z.string().min(1),
        icon: z.string().min(1),
        short: z.string().optional(),
        accent: z.string().optional(),
      })
    ),
    footerLeft: z.string().min(1),
    footerCtaLabel: z.string().min(1),
    footerCtaHref: z.string().min(1),
  }),
});

export const HomeBlockSchema = z.discriminatedUnion('type', [
  HeroBlockSchema,
  FoundationsBlockSchema,
  z.object({
    id: z.string().min(1),
    type: z.literal('services'),
    visible: z.boolean().default(true),
    chapter: z.string().min(1).optional(),
  }),
  z.object({
    id: z.string().min(1),
    type: z.literal('experience'),
    visible: z.boolean().default(true),
    chapter: z.string().min(1).optional(),
  }),
  z.object({
    id: z.string().min(1),
    type: z.literal('projects'),
    visible: z.boolean().default(true),
    chapter: z.string().min(1).optional(),
    eyebrow: z.string().min(1),
    headlineLine1: z.string().min(1),
    headlineLine2: z.string().min(1),
    subtitle: z.string().min(1),
    showAll: z.boolean().default(true),
  }),
  z.object({
    id: z.string().min(1),
    type: z.literal('personal-pulse'),
    visible: z.boolean().default(true),
    chapter: z.string().min(1).optional(),
    eyebrow: z.string().min(1),
    headlineLine1: z.string().min(1),
    headlineLine2: z.string().min(1),
    maxWritingItems: z.number().int().positive().default(2),
  }),
  z.object({
    id: z.string().min(1),
    type: z.literal('contact'),
    visible: z.boolean().default(true),
    chapter: z.string().min(1).optional(),
    eyebrow: z.string().min(1),
    headlineLine1: z.string().min(1),
    headlineLine2: z.string().min(1),
    subtitle: z.string().min(1),
  }),
  ...CustomSectionSchema.options,
]);

export const HomePageSchema = z.object({
  $schema: schemaRef,
  blocks: z.array(HomeBlockSchema).min(1),
});

export type SiteConfig = z.infer<typeof SiteSchema>;
export type ThemeConfig = z.infer<typeof ThemeSchema>;
export type ServicesData = z.infer<typeof ServicesSchema>;
export type ExperienceData = z.infer<typeof ExperienceSchema>;
export type ProjectData = z.infer<typeof ProjectSchema>;
export type WritingData = z.infer<typeof WritingSchema>;
export type WritingBlock = z.infer<typeof WritingBlockSchema>;
export type AboutData = z.infer<typeof AboutSchema>;
export type ContactData = z.infer<typeof ContactSchema>;
export type NowData = z.infer<typeof NowSchema>;
export type ExperimentsData = z.infer<typeof ExperimentsSchema>;
export type CustomPageData = z.infer<typeof CustomPageSchema>;
export type CustomSection = z.infer<typeof CustomSectionSchema>;
export type HomePageData = z.infer<typeof HomePageSchema>;
export type HomeBlock = z.infer<typeof HomeBlockSchema>;
