import fs from 'node:fs/promises';
import path from 'node:path';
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
} from '../src/lib/content/schemas';

const SCHEMA_MAP: Array<[string, z.ZodTypeAny]> = [
  ['site.schema.json', SiteSchema],
  ['theme.schema.json', ThemeSchema],
  ['services.schema.json', ServicesSchema],
  ['experience.schema.json', ExperienceSchema],
  ['about.schema.json', AboutSchema],
  ['contact.schema.json', ContactSchema],
  ['now.schema.json', NowSchema],
  ['experiments.schema.json', ExperimentsSchema],
  ['home.schema.json', HomePageSchema],
  ['custom-page.schema.json', CustomPageSchema],
  ['project.schema.json', ProjectSchema],
  ['writing.schema.json', WritingSchema],
];

async function main() {
  const outDir = path.join(process.cwd(), 'content', 'schemas');
  await fs.mkdir(outDir, { recursive: true });

  for (const [filename, schema] of SCHEMA_MAP) {
    const jsonSchema = z.toJSONSchema(schema);
    await fs.writeFile(
      path.join(outDir, filename),
      `${JSON.stringify(jsonSchema, null, 2)}\n`,
      'utf-8'
    );
  }

  console.log(`Generated ${SCHEMA_MAP.length} JSON Schemas in content/schemas/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

