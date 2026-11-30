# Yonas Girma — Modular JSON-Driven Portfolio & Personal Site

Built with **Next.js 16** (App Router, Turbopack, React 19 Server Components, `<ViewTransition>`, Intercepting Routes), **Tailwind CSS v4**, **Motion**, and **Zod-validated JSON content**.

> **For AI Agents & Contributors:** Read [DESIGN_DIRECTIVE.md](./DESIGN_DIRECTIVE.md) before modifying content or adding features.

## Content Architecture (`content/`)

Every piece of copy, theme styling, project, service, milestone, essay, and dynamic page lives in `.json`:

| File / Directory | Controls |
| --- | --- |
| `content/site.json` | Wordmark, bio metadata, header/footer links, socials, SEO, `⌘K` command menu |
| `content/theme.json` | Dual `light` & `dark` palettes, `defaultMode` (`system`/`light`/`dark`), fractal grain opacity, fonts, and motion toggles |
| `content/pages/home.json` | Ordered homepage section blocks (`hero`, `foundations`, `services`, `experience`, `projects`, `personal-pulse`, `contact`, plus custom blocks) |
| `content/services.json` | Capabilities rows, modal deliverables, stat cards, and CTA banner |
| `content/experience.json` | Career & education milestones |
| `content/projects/*.json` | Case studies (auto-generates cards, modals & `/projects/[slug]`) |
| `content/writing/*.json` | Structured JSON essays/field notes (auto-generates `/writing/[slug]`) |
| `content/now.json` | Living `/now` page snapshot |
| `content/experiments.json` | `/lab` experiments & prototypes |
| `content/pages/*.json` | Arbitrary custom pages (e.g. `uses.json` → `/uses`) |

## Commands

```bash
npm run dev               # Start local Turbopack dev server
npm run content:new project my-app "My App Title"
npm run content:new writing my-note "My Note Title"
npm run content:new page uses "Uses"
npm run content:validate  # Validate all JSON files against Zod schemas
npm run content:schemas   # Regenerate JSON Schemas for IDE autocomplete
npm run typecheck         # Run TypeScript check
npm run lint              # Run ESLint
npm test                  # Run Vitest unit & schema tests
npm run build             # Production Next.js build
```

