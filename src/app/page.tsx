import {
  getContact,
  getExperience,
  getHomePage,
  getNow,
  getProjects,
  getServices,
  getSiteConfig,
  getWritingList,
} from '@/lib/content/loader';
import { BlockRenderer } from '@/components/blocks/BlockRenderer';
import { ChapterRegistry } from '@/components/providers/ChapterProvider';
import { ChapterRail } from '@/components/layout/ChapterRail';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

function personJsonLd(site: Awaited<ReturnType<typeof getSiteConfig>>) {
  const profileUrls = site.socials
    .filter((social) => ['github', 'linkedin', 'x', 'instagram', 'leetcode'].includes(social.id))
    .map((social) => social.url);

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${site.seo.siteUrl.replace(/\/$/, '')}/#person`,
    name: site.identity.fullName,
    url: site.seo.siteUrl,
    jobTitle: 'Software Engineer',
    description: site.seo.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Addis Ababa',
      addressCountry: 'ET',
    },
    image: `${site.seo.siteUrl.replace(/\/$/, '')}/media/portrait-desk.webp`,
    sameAs: profileUrls,
  };
}

export default async function HomePage() {
  const [site, home, services, experience, projects, writing, now, contact] = await Promise.all([
    getSiteConfig(),
    getHomePage(),
    getServices(),
    getExperience(),
    getProjects(),
    getWritingList(),
    getNow(),
    getContact(),
  ]);

  const chapters = home.blocks
    .filter((block) => block.visible && block.chapter)
    .map((block) => ({ id: block.id, label: block.chapter as string }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(site)).replace(/</g, '\\u003c') }}
      />
      <ChapterRegistry chapters={chapters} />
      <BlockRenderer
        blocks={home.blocks}
        site={site}
        services={services}
        experience={experience}
        projects={projects}
        writing={writing}
        now={now}
        contact={contact}
      />
      {/* Fixed-position, so it sits last in DOM/tab order: page content comes first for keyboard users. */}
      <ChapterRail />
    </>
  );
}
