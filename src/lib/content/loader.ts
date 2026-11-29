import fs from 'node:fs/promises';
import path from 'node:path';
import { cache } from 'react';
import { z } from 'zod';
import {
  AboutSchema,
  ContactSchema,
  CustomPageSchema,
  ExperienceSchema,
  ExperimentsSchema,
  HomePageSchema,
  NowSchema,
  ProjectSchema,
  ServicesSchema,
  SiteSchema,
  ThemeSchema,
  WritingSchema,
  type AboutData,
  type ContactData,
  type CustomPageData,
  type ExperienceData,
  type ExperimentsData,
  type HomePageData,
  type NowData,
  type ProjectData,
  type ServicesData,
  type SiteConfig,
  type ThemeConfig,
  type WritingData,
} from './schemas';

const DEFAULT_CONTENT_ROOT = path.join(process.cwd(), 'content');

/**
 * Parses and validates a JSON file against a Zod schema, surfacing exact file and field diagnostics.
 */
export async function readValidatedJson<T extends z.ZodTypeAny>(
  filePath: string,
  schema: T
): Promise<z.infer<T>> {
  let raw: string;
  try {
    raw = await fs.readFile(filePath, 'utf-8');
  } catch (error) {
    throw new Error(`Failed to read JSON content file at "${filePath}": ${(error as Error).message}`);
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(raw);
  } catch (error) {
    throw new Error(`Invalid JSON syntax in "${filePath}": ${(error as Error).message}`);
  }

  const result = schema.safeParse(parsedJson);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join('.') || '<root>'}: ${issue.message}`)
      .join('; ');
    throw new Error(`Schema validation failed for "${filePath}": ${details}`);
  }
  return result.data;
}

/**
 * Loads all `.json` files in a subdirectory (excluding schema references), sorted deterministically.
 */
async function readValidatedDirectory<T extends z.ZodTypeAny>(
  dirPath: string,
  schema: T
): Promise<Array<z.infer<T>>> {
  let entries: string[];
  try {
    entries = await fs.readdir(dirPath);
  } catch {
    return [];
  }

  const jsonFiles = entries.filter((name) => name.endsWith('.json') && !name.endsWith('.schema.json')).sort();
  return Promise.all(jsonFiles.map((file) => readValidatedJson(path.join(dirPath, file), schema)));
}

export function createContentLoaders(contentRoot = DEFAULT_CONTENT_ROOT) {
  const getSiteConfig = (): Promise<SiteConfig> =>
    readValidatedJson(path.join(contentRoot, 'site.json'), SiteSchema);

  const getThemeConfig = (): Promise<ThemeConfig> =>
    readValidatedJson(path.join(contentRoot, 'theme.json'), ThemeSchema);

  const getHomePage = (): Promise<HomePageData> =>
    readValidatedJson(path.join(contentRoot, 'pages', 'home.json'), HomePageSchema);

  const getServices = (): Promise<ServicesData> =>
    readValidatedJson(path.join(contentRoot, 'services.json'), ServicesSchema);

  const getExperience = (): Promise<ExperienceData> =>
    readValidatedJson(path.join(contentRoot, 'experience.json'), ExperienceSchema);

  const getAbout = (): Promise<AboutData> =>
    readValidatedJson(path.join(contentRoot, 'about.json'), AboutSchema);

  const getContact = (): Promise<ContactData> =>
    readValidatedJson(path.join(contentRoot, 'contact.json'), ContactSchema);

  const getNow = (): Promise<NowData> =>
    readValidatedJson(path.join(contentRoot, 'now.json'), NowSchema);

  const getExperiments = (): Promise<ExperimentsData> =>
    readValidatedJson(path.join(contentRoot, 'experiments.json'), ExperimentsSchema);

  const getProjects = async (): Promise<ProjectData[]> => {
    const items = await readValidatedDirectory(path.join(contentRoot, 'projects'), ProjectSchema);
    return items.sort((a, b) => a.order - b.order);
  };

  const getProjectBySlug = async (slug: string): Promise<ProjectData | null> => {
    const projects = await getProjects();
    return projects.find((project) => project.slug === slug) ?? null;
  };

  const getWritingList = async (): Promise<WritingData[]> => {
    const items = await readValidatedDirectory(path.join(contentRoot, 'writing'), WritingSchema);
    return items.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  };

  const getWritingBySlug = async (slug: string): Promise<WritingData | null> => {
    const posts = await getWritingList();
    return posts.find((post) => post.slug === slug) ?? null;
  };

  const getCustomPages = async (): Promise<CustomPageData[]> => {
    const pagesDir = path.join(contentRoot, 'pages');
    let entries: string[];
    try {
      entries = await fs.readdir(pagesDir);
    } catch {
      return [];
    }
    const pageFiles = entries
      .filter((name) => name.endsWith('.json') && name !== 'home.json' && !name.endsWith('.schema.json'))
      .sort();

    return Promise.all(
      pageFiles.map((file) => readValidatedJson(path.join(pagesDir, file), CustomPageSchema))
    );
  };

  const getCustomPageBySlug = async (slug: string): Promise<CustomPageData | null> => {
    const pages = await getCustomPages();
    return pages.find((page) => page.slug === slug) ?? null;
  };

  return {
    getSiteConfig,
    getThemeConfig,
    getHomePage,
    getServices,
    getExperience,
    getAbout,
    getContact,
    getNow,
    getExperiments,
    getProjects,
    getProjectBySlug,
    getWritingList,
    getWritingBySlug,
    getCustomPages,
    getCustomPageBySlug,
  };
}

const defaultLoaders = createContentLoaders();

export const getSiteConfig = cache(defaultLoaders.getSiteConfig);
export const getThemeConfig = cache(defaultLoaders.getThemeConfig);
export const getHomePage = cache(defaultLoaders.getHomePage);
export const getServices = cache(defaultLoaders.getServices);
export const getExperience = cache(defaultLoaders.getExperience);
export const getAbout = cache(defaultLoaders.getAbout);
export const getContact = cache(defaultLoaders.getContact);
export const getNow = cache(defaultLoaders.getNow);
export const getExperiments = cache(defaultLoaders.getExperiments);
export const getProjects = cache(defaultLoaders.getProjects);
export const getProjectBySlug = cache(defaultLoaders.getProjectBySlug);
export const getWritingList = cache(defaultLoaders.getWritingList);
export const getWritingBySlug = cache(defaultLoaders.getWritingBySlug);
export const getCustomPages = cache(defaultLoaders.getCustomPages);
export const getCustomPageBySlug = cache(defaultLoaders.getCustomPageBySlug);

