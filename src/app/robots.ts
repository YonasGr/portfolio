import type { MetadataRoute } from 'next';
import { getSiteConfig } from '@/lib/content/loader';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getSiteConfig();
  const baseUrl = site.seo.siteUrl.replace(/\/$/, '');

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

