#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';

const [, , kind, rawSlug, ...restTitle] = process.argv;

if (!kind || !rawSlug || !['project', 'writing', 'page'].includes(kind)) {
  console.error('Usage: npm run content:new <project|writing|page> <slug> [Title]');
  process.exit(1);
}

const slug = rawSlug.toLowerCase().replace(/[^a-z0-9-]/g, '-');
const title = restTitle.length > 0 ? restTitle.join(' ') : slug.replace(/-/g, ' ').toUpperCase();
const today = new Date().toISOString().slice(0, 10);

async function run() {
  if (kind === 'project') {
    const dir = path.join(process.cwd(), 'content', 'projects');
    const existing = (await fs.readdir(dir)).filter((f) => f.endsWith('.json'));
    const nextNum = String(existing.length + 1).padStart(2, '0');
    const file = path.join(dir, `${nextNum}-${slug}.json`);
    const payload = {
      $schema: '../schemas/project.schema.json',
      slug,
      order: existing.length + 1,
      featured: true,
      title,
      subtitle: 'Short project subtitle',
      category: 'Full-Stack Engineering',
      year: today.slice(0, 4),
      hasVideo: false,
      screenshots: [],
      previewVariant: 'default',
      platforms: ['Web'],
      stack: ['Next.js', 'TypeScript'],
      highlights: ['Key architectural highlight'],
      overview: 'Detailed project overview.',
      metrics: [{ label: 'Performance', value: '99+' }],
      keyFeatures: ['Feature one'],
      architecture: 'Modular Architecture',
      roadmap: ['Upcoming milestone'],
      links: {},
    };
    await fs.writeFile(file, `${JSON.stringify(payload, null, 2)}\n`, 'utf-8');
    console.log(`Created ${file}`);
  } else if (kind === 'writing') {
    const dir = path.join(process.cwd(), 'content', 'writing');
    const existing = (await fs.readdir(dir)).filter((f) => f.endsWith('.json'));
    const nextNum = String(existing.length + 1).padStart(2, '0');
    const file = path.join(dir, `${nextNum}-${slug}.json`);
    const payload = {
      $schema: '../schemas/writing.schema.json',
      slug,
      title,
      subtitle: 'Short article summary',
      publishedAt: today,
      readingTime: '3 min read',
      tags: ['Engineering'],
      featured: true,
      blocks: [
        { type: 'paragraph', text: 'Opening paragraph...' },
      ],
    };
    await fs.writeFile(file, `${JSON.stringify(payload, null, 2)}\n`, 'utf-8');
    console.log(`Created ${file}`);
  } else {
    const dir = path.join(process.cwd(), 'content', 'pages');
    const file = path.join(dir, `${slug}.json`);
    const payload = {
      $schema: '../schemas/custom-page.schema.json',
      slug,
      eyebrow: `PERSONAL / ${slug.toUpperCase()}`,
      headlineLine1: title,
      headlineLine2: 'PAGE.',
      subtitle: 'Custom JSON-driven page.',
      sections: [
        {
          id: 'overview',
          type: 'custom-prose',
          visible: true,
          eyebrow: '01 / NOTES',
          title: 'Overview',
          paragraphs: ['Edit this page directly inside JSON.'],
        },
      ],
    };
    await fs.writeFile(file, `${JSON.stringify(payload, null, 2)}\n`, 'utf-8');
    console.log(`Created ${file}`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

