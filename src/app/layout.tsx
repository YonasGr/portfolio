import type { Metadata } from 'next';
import { ViewTransition, type ReactNode } from 'react';
import { Inter, JetBrains_Mono, Outfit } from 'next/font/google';
import './globals.css';
import {
  getCustomPages,
  getProjects,
  getSiteConfig,
  getThemeConfig,
  getWritingList,
} from '@/lib/content/loader';
import { buildThemeCssString } from '@/lib/theme';
import { ExperienceProvider } from '@/components/providers/ExperienceProvider';
import { ChapterProvider } from '@/components/providers/ChapterProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { NextChapter } from '@/components/layout/NextChapter';
import { CommandMenu, type CommandEntry } from '@/components/layout/CommandMenu';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteConfig();
  return {
    metadataBase: new URL(site.seo.siteUrl),
    title: {
      default: site.seo.title,
      template: site.seo.titleTemplate,
    },
    description: site.seo.description,
    keywords: site.seo.keywords,
    icons: site.identity.logoUrl ? [{ rel: 'icon', url: site.identity.logoUrl }] : undefined,
    openGraph: {
      title: site.seo.title,
      description: site.seo.description,
      type: 'website',
      url: site.seo.siteUrl,
      siteName: site.identity.fullName,
      images: ['/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title: site.seo.title,
      description: site.seo.description,
      images: ['/opengraph-image'],
    },
  };
}

export default async function RootLayout({
  children,
  modal,
}: {
  children: ReactNode;
  modal: ReactNode;
}) {
  const [site, theme, projects, writingList, customPages] = await Promise.all([
    getSiteConfig(),
    getThemeConfig(),
    getProjects(),
    getWritingList(),
    getCustomPages(),
  ]);

  const themeCss = buildThemeCssString(theme);
  const themeInitScript = `(function(){try{var d=document.documentElement;var s=localStorage.getItem('portfolio-theme-mode');var def='${theme.defaultMode}';var m=s==='light'||s==='dark'||s==='system'?s:def;var dark=m==='dark'||(m==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);d.classList.toggle('dark',dark);d.style.colorScheme=dark?'dark':'light';}catch(e){}})();`;

  const commandEntries: CommandEntry[] = [
    ...site.navigation.items.map((item) => ({
      id: `nav-${item.href}`,
      group: 'Navigation' as const,
      label: item.label,
      subtitle: item.href,
      href: item.href,
    })),
    {
      id: 'page-now',
      group: 'Pages',
      label: 'Now',
      subtitle: 'Current focus & builds',
      href: '/now',
    },
    {
      id: 'page-lab',
      group: 'Pages',
      label: 'Lab & Experiments',
      subtitle: 'Prototypes & benchmarks',
      href: '/lab',
    },
    ...customPages.map((page) => ({
      id: `custom-${page.slug}`,
      group: 'Pages' as const,
      label: `${page.headlineLine1} ${page.headlineLine2}`,
      subtitle: `/${page.slug}`,
      href: `/${page.slug}`,
    })),
    ...projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Projects' as const,
      label: p.title,
      subtitle: p.subtitle,
      href: `/projects/${p.slug}`,
    })),
    ...writingList.map((post) => ({
      id: `post-${post.slug}`,
      group: 'Writing' as const,
      label: post.title,
      subtitle: `${post.publishedAt} · ${post.readingTime}`,
      href: `/writing/${post.slug}`,
    })),
    ...(theme.allowToggle
      ? [
          {
            id: 'theme-toggle',
            group: 'Actions' as const,
            label: 'Theme: Toggle Dark / Light',
            subtitle: 'Switch between Stone Light and Obsidian Dark',
            themeAction: 'toggle' as const,
          },
          {
            id: 'theme-dark',
            group: 'Actions' as const,
            label: 'Theme: Dark Mode',
            subtitle: 'Obsidian editorial charcoal',
            themeAction: 'dark' as const,
          },
          {
            id: 'theme-light',
            group: 'Actions' as const,
            label: 'Theme: Light Mode',
            subtitle: 'Warm editorial stone',
            themeAction: 'light' as const,
          },
          {
            id: 'theme-system',
            group: 'Actions' as const,
            label: 'Theme: Follow System',
            subtitle: 'Match OS appearance preference',
            themeAction: 'system' as const,
          },
        ]
      : []),
    {
      id: 'action-copy-email',
      group: 'Actions',
      label: 'Copy Email Address',
      subtitle: site.identity.email,
      copyValue: site.identity.email,
    },
    {
      id: 'action-cv',
      group: 'Actions',
      label: site.identity.cvLabel,
      subtitle: site.identity.cvUrl,
      href: site.identity.cvUrl,
    },
  ];

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <style id="theme-json-vars" dangerouslySetInnerHTML={{ __html: themeCss }} />
        <script id="theme-init" dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased selection:bg-[var(--theme-btn-bg)] selection:text-[var(--theme-btn-fg)]">
        <ThemeProvider defaultMode={theme.defaultMode} allowToggle={theme.allowToggle}>
          <ExperienceProvider enableEffects={theme.motion.enableRevealAnimations}>
            <ChapterProvider>
              <Header site={site} allowThemeToggle={theme.allowToggle} />
              <main id="main" className="min-h-screen">
                <ViewTransition
                  default="none"
                  update={{ 'nav-forward': 'vt-page', default: 'none' }}
                >
                  {children}
                  <NextChapter
                    pages={site.footer.links.filter((link) => !link.href.startsWith('/#'))}
                    homeLabel={site.identity.wordmark}
                  />
                </ViewTransition>
              </main>
              {modal}
              <Footer site={site} />
              <CommandMenu
                enabled={site.navigation.commandMenu.enabled}
                placeholder={site.navigation.commandMenu.placeholder}
                entries={commandEntries}
              />
            </ChapterProvider>
          </ExperienceProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
