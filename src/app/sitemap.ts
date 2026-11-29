import type { MetadataRoute } from 'next';
import { getCustomPages, getProjects, getSiteConfig, getWritingList } from '@/lib/content/loader';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [site, projects, writing, customPages] = await Promise.all([
    getSiteConfig(),
    getProjects(),
    getWritingList(),
    getCustomPages(),
  ]);

  const baseUrl = site.seo.siteUrl.replace(/\/$/, '');
  const now = new Date();

  const staticRoutes = ['', '/about', '/contact', '/writing', '/now', '/lab'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: now,
  }));

  const writingRoutes = writing.map((post) => ({
    url: `${baseUrl}/writing/${post.slug}`,
    lastModified: new Date(post.publishedAt),
  }));

  const customRoutes = customPages.map((page) => ({
    url: `${baseUrl}/${page.slug}`,
    lastModified: now,
  }));

  return [...staticRoutes, ...projectRoutes, ...writingRoutes, ...customRoutes];
}

