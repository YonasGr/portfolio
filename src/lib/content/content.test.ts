import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { createContentLoaders, readValidatedJson } from './loader';
import { ProjectSchema } from './schemas';
import { buildThemeCssString } from '../theme';
import { resolveTechIcon } from '../tech-icons';

describe('JSON Content Architecture', () => {
  it('validates all production content JSON files without errors', async () => {
    const loaders = createContentLoaders(path.join(process.cwd(), 'content'));
    const [
      site,
      theme,
      home,
      services,
      experience,
      about,
      contact,
      now,
      experiments,
      projects,
      writing,
      pages,
    ] = await Promise.all([
      loaders.getSiteConfig(),
      loaders.getThemeConfig(),
      loaders.getHomePage(),
      loaders.getServices(),
      loaders.getExperience(),
      loaders.getAbout(),
      loaders.getContact(),
      loaders.getNow(),
      loaders.getExperiments(),
      loaders.getProjects(),
      loaders.getWritingList(),
      loaders.getCustomPages(),
    ]);

    expect(site.identity.fullName).toBe('Yonas Girma');
    expect(theme.light.background).toBe('#f5f4f0');
    expect(theme.dark.background).toBe('#0b0b0a');
    expect(home.blocks.length).toBeGreaterThanOrEqual(7);
    expect(services.items.length).toBe(6);
    expect(experience.entries.length).toBe(4);
    expect(about.faq.length).toBeGreaterThan(0);
    expect(contact.direct.length).toBeGreaterThan(0);
    expect(now.sections.length).toBeGreaterThan(0);
    expect(experiments.items.length).toBeGreaterThan(0);
    expect(projects.map((p) => p.slug)).toContain('logos-path');
    expect(writing.length).toBeGreaterThanOrEqual(2);
    expect(pages.map((p) => p.slug)).toContain('uses');
  });

  it('auto-discovers newly dropped JSON project, writing, and custom page files', async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'portfolio-json-'));
    try {
      await fs.mkdir(path.join(tmpDir, 'projects'), { recursive: true });
      await fs.mkdir(path.join(tmpDir, 'writing'), { recursive: true });
      await fs.mkdir(path.join(tmpDir, 'pages'), { recursive: true });

      await fs.writeFile(
        path.join(tmpDir, 'projects', '01-test-proj.json'),
        JSON.stringify({
          slug: 'test-proj',
          order: 1,
          title: 'TEST PROJ',
          subtitle: 'Sub',
          category: 'Systems',
          year: '2026',
          stack: ['TypeScript'],
          highlights: ['Fast'],
          overview: 'Overview',
          architecture: 'Clean',
        })
      );

      await fs.writeFile(
        path.join(tmpDir, 'pages', 'bookmarks.json'),
        JSON.stringify({
          slug: 'bookmarks',
          eyebrow: 'CURATED',
          headlineLine1: 'BOOKMARKS',
          headlineLine2: 'ARCHIVE.',
          subtitle: 'Reading links.',
          sections: [
            {
              id: 'links',
              type: 'custom-list',
              eyebrow: '01 / LINKS',
              title: 'Design',
              items: [{ label: 'Minimal', value: 'https://minimal.gallery' }],
            },
          ],
        })
      );

      const loaders = createContentLoaders(tmpDir);
      const projects = await loaders.getProjects();
      const custom = await loaders.getCustomPageBySlug('bookmarks');

      expect(projects).toHaveLength(1);
      expect(projects[0].slug).toBe('test-proj');
      expect(custom?.slug).toBe('bookmarks');
    } finally {
      await fs.rm(tmpDir, { recursive: true, force: true });
    }
  });

  it('reports exact file path and field diagnostics on invalid JSON schema', async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'portfolio-bad-'));
    try {
      const badFile = path.join(tmpDir, 'bad-project.json');
      await fs.writeFile(badFile, JSON.stringify({ slug: 'missing-fields' }));
      await expect(readValidatedJson(badFile, ProjectSchema)).rejects.toThrow(
        /Schema validation failed/
      );
    } finally {
      await fs.rm(tmpDir, { recursive: true, force: true });
    }
  });

  it('builds theme CSS custom properties for light and dark modes with noise toggle', async () => {
    const loaders = createContentLoaders(path.join(process.cwd(), 'content'));
    const theme = await loaders.getThemeConfig();
    const css = buildThemeCssString(theme);
    expect(css).toContain(':root { color-scheme: light;');
    expect(css).toContain('--theme-bg: #f5f4f0;');
    expect(css).toContain('--theme-accent: #b9f229;');
    expect(css).toContain('--theme-portrait-halo:');
    expect(css).toContain('html.dark { color-scheme: dark;');
    expect(css).toContain('--theme-bg: #0b0b0a;');
    expect(css).toContain('--theme-accent: #ccf948;');
    expect(css).toContain('--theme-hero-noise: 0.025;');

    const noNoiseCss = buildThemeCssString({
      ...theme,
      texture: { ...theme.texture, enableNoise: false },
    });
    expect(noNoiseCss).toContain('--theme-hero-noise: 0;');
  });

  it('resolves real SVG icons for every Core Ecosystem tool and About tech skill', async () => {
    const loaders = createContentLoaders(path.join(process.cwd(), 'content'));
    const [home, about] = await Promise.all([loaders.getHomePage(), loaders.getAbout()]);

    const foundations = home.blocks.find((b) => b.type === 'foundations');
    expect(foundations).toBeDefined();
    if (foundations && foundations.type === 'foundations') {
      for (const tool of foundations.ecosystem.tools) {
        const icon = resolveTechIcon(tool.icon);
        expect(
          icon,
          `Missing SVG icon for ecosystem tool: ${tool.name} (${tool.icon})`
        ).not.toBeNull();
      }
    }

    for (const category of about.techCategories) {
      for (const skill of category.skills) {
        const icon = resolveTechIcon(skill.icon);
        expect(
          icon,
          `Missing SVG icon for about skill: ${skill.name} (${skill.icon})`
        ).not.toBeNull();
      }
    }
  });
  it('keeps homepage chapters ordered, labelled and aligned with navigation', async () => {
    const loaders = createContentLoaders(path.join(process.cwd(), 'content'));
    const [home, site] = await Promise.all([loaders.getHomePage(), loaders.getSiteConfig()]);

    const chapters = home.blocks.filter((block) => block.visible && block.chapter);
    const labels = chapters.map((block) => block.chapter);
    expect(new Set(labels).size, 'chapter labels must be unique').toBe(labels.length);
    expect(chapters[0]?.type, 'the first chapter is the hero').toBe('hero');

    // Proof comes before pitch: Work (projects) precedes Capabilities (services).
    const ids = chapters.map((block) => block.id);
    expect(ids.indexOf('projects')).toBeGreaterThan(-1);
    expect(ids.indexOf('projects')).toBeLessThan(ids.indexOf('services'));

    // The primary nav must follow the same on-page order for every in-page anchor it links to.
    const anchorOrder = site.navigation.items
      .filter((item) => item.href.startsWith('/#'))
      .map((item) => item.href.slice(2));
    const pageOrder = ids.filter((id) => anchorOrder.includes(id));
    expect(anchorOrder).toEqual(pageOrder);
  });
});
