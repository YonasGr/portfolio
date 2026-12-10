# AI Agent & Engineering Design Directive

This document is the authoritative architectural and visual rulebook for **any AI agent or developer** modifying this portfolio and personal website. Read this before proposing or editing any file.

---

## 1. Golden Rule: JSON-First, Zero Hardcoding

**Never hardcode content, projects, career milestones, services, essays, navigation items, theme colors, or copy inside `.ts` or `.tsx` files.**

* All website data lives in `content/**/*.json`.
* All `.json` files are strictly validated on the server via Zod schemas in `src/lib/content/schemas.ts` and loaded via React `cache()` in `src/lib/content/loader.ts`.
* Before touching any `.tsx` file, ask: *"Can this be accomplished by adding or editing `.json` in `content/` (and assets in `public/`)?"* If yes, **touch ONLY `.json` and assets**.

### Content Map

| File / Directory | Purpose | Schema |
| --- | --- | --- |
| `content/site.json` | Wordmark, identity, header/footer nav, socials, SEO, `⌘K` palette config | `content/schemas/site.schema.json` |
| `content/theme.json` | Dual `light` & `dark` color tokens, `defaultMode`, grain opacity, font roles, motion flags | `content/schemas/theme.schema.json` |
| `content/pages/home.json` | Ordered homepage blocks (`hero`, `foundations`, `services`, `experience`, `projects`, `personal-pulse`, `contact`, plus custom blocks) | `content/schemas/home.schema.json` |
| `content/services.json` | Capabilities rows, detail modal deliverables, stat cards, CTA banner | `content/schemas/services.schema.json` |
| `content/experience.json` | Career & education milestones | `content/schemas/experience.schema.json` |
| `content/about.json` | `/about` intro, `What I Build`, categorized tech skills (`Languages, Frameworks & Systems`), education, languages, FAQ | `content/schemas/about.schema.json` |
| `content/contact.json` | `/contact` direct channels + `OPEN FOR HIRE` status card | `content/schemas/contact.schema.json` |
| `content/now.json` | `/now` personal living focus page | `content/schemas/now.schema.json` |
| `content/experiments.json` | `/lab` technical playground & prototypes | `content/schemas/experiments.schema.json` |
| `content/projects/*.json` | Case studies; auto-discovered for cards, `@modal/(.)projects/[slug]`, `/projects/[slug]`, `⌘K`, and `sitemap.xml` | `content/schemas/project.schema.json` |
| `content/writing/*.json` | Structured JSON essays/field notes; auto-discovered for `/writing` and `/writing/[slug]` | `content/schemas/writing.schema.json` |
| `content/pages/*.json` | Custom dynamic pages (`slug` → `/[slug]`, e.g., `uses.json` → `/uses`) built from `custom-bento`, `custom-list`, `custom-prose` | `content/schemas/custom-page.schema.json` |

---

## 2. Exact Playbooks for Content & Feature Changes

### A. Adding, Editing, or Removing a Project (`Selected Works`)
1. **Do NOT edit React components.**
2. To add a project, run:
   ```bash
   npm run content:new project <slug> "<TITLE>"
   ```
   Or create `content/projects/<NN>-<slug>.json` referencing `"$schema": "../schemas/project.schema.json"`.
3. **Visual Media Rules:**
   * If you have screenshots/covers, place them in `public/media/projects/` and populate `coverImage` and `screenshots: [...]`.
   * If no screenshots exist yet, leave `screenshots: []` and set `"previewVariant": "default"`. `ProjectPreviewPlate` (`src/components/blocks/ProjectPreviewPlate.tsx`) dynamically renders the project's `category`, `year`, `architecture`, and top 2 `metrics` directly from JSON—do **not** add project-specific hardcoded cases to `ProjectPreviewPlate.tsx`.
4. To remove a project, delete its `.json` file under `content/projects/` (or set `"featured": false` and `"showAll": false` in `content/pages/home.json`).
5. Routes `/projects/[slug]`, intercepting modal `@modal/(.)projects/[slug]`, `⌘K` search, and `sitemap.xml` update automatically.

### B. Adding a Personal Page or Homepage Section
* **New standalone page (e.g., `/books`, `/talks`):** Run `npm run content:new page <slug> "<TITLE>"` or create `content/pages/<slug>.json`. `src/app/[slug]/page.tsx` renders it automatically using `CustomBlockRenderer` (`custom-bento`, `custom-list`, `custom-prose`). Add a link in `content/site.json` (`navigation.items` or `footer.links`) if desired.
* **New homepage section:** Add a `custom-bento`, `custom-list`, or `custom-prose` entry directly inside `content/pages/home.json` (`blocks[]`), or reorder/hide existing blocks via `"visible": false`.
* **Homepage chapters & order:** `blocks[]` order *is* the page order, and it must match the order of the in-page anchors in `content/site.json` (`navigation.items`, `footer.links`); a test enforces this. Give a block an optional short `chapter` label (e.g. `"Work"`) to put it in the chapter rail and header indicator; blocks without one are simply not listed. Labels must be unique and the first chapter must be the hero. Page order is deliberately *proof before pitch* (Manifesto → Work → Capabilities → Journey → Pulse → Contact).
* **New essay / field note:** Run `npm run content:new writing <slug> "<Title>"` and author typed content blocks (`paragraph`, `heading`, `code`, `quote`, `callout`, `image`, `list`).

### C. Adding Tech Stack Items (`CORE ECOSYSTEM` or `/about#stack`)
* Edit `ecosystem.tools[]` in `content/pages/home.json` or `techCategories[].skills[]` in `content/about.json`.
* Specify `"icon": "<slug>"` using a clean lowercase slug (e.g., `"typescript"`, `"python"`, `"postgresql"`, `"docker"`).
* `TechIcon` (`src/components/ui/TechIcon.tsx` + `src/lib/tech-icons.ts`) resolves official colored brand SVGs **on the server** from `@iconify-json/logos`, `@iconify-json/devicon`, and `simple-icons`, applying `dark:invert` to monochrome dark logos automatically.
* **Never** use 2-letter text placeholders instead of SVG icons, and **never** import `@iconify-json/*` or `simple-icons` inside `'use client'` components (keep icon resolution strictly server-side so client bundles stay lean).

### D. Updating Colors, Fonts, Noise Grain, or Motion
* Edit `content/theme.json` only.
* `src/lib/theme.ts` (`buildThemeCssString`) compiles both `:root` (light tokens) and `html.dark` (dark tokens) into `<style id="theme-json-vars">` in `src/app/layout.tsx`, paired with the blocking `<script id="theme-init">` in `<head>` for zero-flash Light / Dark / System resolution.
* When updating `public/yonasgr-resume.pdf`, keep the path aligned with `identity.cvUrl` in `content/site.json` and `hero.primaryCta.href` in `content/pages/home.json`.

---

## 3. Aesthetic & UI/UX Guardrails (Do Not Break the Craft)

1. **Preserve the Editorial Poster & Swiss-Grid Identity:**
   * Warm stone paper light canvas (`#f5f4f0` / `#eeede9`) and warm obsidian charcoal dark canvas (`#0b0b0a` / `#121210`) with subtle fractal SVG grain (`.noise-overlay`).
   * Crisp `1px` structural borders (`var(--theme-border)`) and high-contrast dark anchor monoliths (`var(--theme-dark)` for project cards, metric anchors, modals, and social cards).
   * Zero generic AI-slop templates: no purple/indigo neon gradients, no bloated multi-tier mega-navbars, no unrequested heavy 3D canvases blocking page load.
2. **Typography Rules:**
   * Primary display & UI typeface is `Outfit` (`font-display`) loaded via `next/font/google`, paired with `Inter` fallback and `JetBrains Mono` (`font-mono`) for micro-eyebrows/metadata.
   * **Never** remove `font-display` from hero display headlines, and keep `.text-stroke-ink` using `paint-order: stroke fill` (`color: var(--theme-bg)`) so variable-font `Outfit` glyph joints render with clean outer outlines.
3. **Strict Semantic Token Rule (Light + Dark Mode Safety):**
   * **Never** add raw `bg-white`, `bg-black`, `text-black`, `border-black`, or hardcoded light-only hex colors to page surfaces or interactive controls.
   * Always use the semantic CSS variables injected from `content/theme.json`:
     * Page & surfaces: `var(--theme-bg)`, `var(--theme-surface-muted)`, `var(--theme-card-light)`, `var(--theme-card-light-hover)`, `var(--theme-subtle)`, `var(--theme-subtle-hover)`, `var(--theme-badge-glass)`
     * Primary buttons & ink: `var(--theme-btn-bg)`, `var(--theme-btn-fg)`, `var(--theme-ink)`, `var(--theme-hover-tint)`, `var(--theme-code-inline)`
     * Dark anchor monoliths: `var(--theme-dark)`, `var(--theme-media-dark)`, `var(--theme-ink-dark)`, `var(--theme-border-dark-card)`
     * Borders & acid accent: `var(--theme-border)`, `var(--theme-border-hover)`, `var(--theme-accent)`, `var(--theme-accent-fg)`, `var(--theme-portrait-halo)`
   * Note: Tailwind `dark:` variants work via `@custom-variant dark (&:where(.dark, .dark *));` in `src/app/globals.css`.
4. **Performance & Motion Discipline:**
   * Keep `src/lib/content/loader.ts` and `src/lib/tech-icons.ts` strictly on the server (React Server Components).
   * Motion is **GSAP + ScrollTrigger + Lenis** (no `motion/react`; there is no `MotionProvider`). `src/components/providers/ExperienceProvider.tsx` is the single owner: Lenis is driven by `gsap.ticker` (never its own rAF loop), `ScrollTrigger` is configured once there, and it exposes `useExperience()` → `{ enabled, reducedMotion, scenes }`.
   * **Scenes** (sticky / pinned / scrubbed layouts: hero descent, Work plate drift, Journey spine, Finale converge) run only when `scenes` is true (≥1024px, hover + fine pointer, motion allowed). Every scene must be fully reverted on cleanup (`gsap.context().revert()` or explicit style removal) and the non-scene layout must show **identical content**. Never hijack the wheel; map native scroll to animation (scrub) instead.
   * Anything a tween can leave hidden (`autoAlpha`, `opacity`, `visibility`) must be restored on completion *and* cancellation (`clearProps`) so reduced-motion and interrupted states can never strand content invisible.
   * Never write per-frame state to CSS variables on `:root` (it invalidates style for the whole document and was measured at ~20x more long tasks). Write directly to the few elements that need it (see `data-page-progress` in `ChapterProvider`).
   * Page-to-page transitions use the `<ViewTransition>` boundary in `src/app/layout.tsx`: only links with `transitionTypes={['nav-forward']}` animate (the Next-chapter link and Pulse doorways); plain navigation and Back stay instant. Reduced motion disables the animation in CSS.
   * Respect `prefers-reduced-motion` everywhere (the `scenes`/`enabled` flags already do).
   * Preserve Next.js Intercepting Routes (`src/app/@modal/(.)projects/[slug]/page.tsx`) and React `<ViewTransition>` shared transitions.

---

## 3b. Site Structure: Chapters, Not Boxes

The homepage is a sequence of **chapters**, each with its own composition rather than a shared card grid: Hero (descends under the next chapter) → Manifesto → **Work** (full-bleed dark chapter: sticky project index + large plates; snap carousel below `lg`) → **Capabilities** (master-detail with a sticky panel; accordion below `lg`; no modal) → **Journey** (spine that fills on scroll) → **Pulse** (four doorways) → **Contact** (poster-scale finale that mirrors the hero). Keep it that way:

* A new chapter should get a distinct composition and a `chapter` label, not another copy of the eyebrow + headline + grid skeleton.
* Subpages share `PageHeader`; `NextChapter` (rendered once in the root layout from `footer.links`) chains them (Writing → Now → Lab → Uses → About → Contact → Home). Add a page to the sequence by adding it to `footer.links` in `site.json`; do not hand-roll next/prev links.
* `/projects/[slug]` is a case-study page (`ProjectCaseStudy`); the intercepting-route modal (`ProjectDetailView`) is the quick-look and must keep working.
* The fixed chapter rail renders **last** in the DOM so page content is first in the tab order; dots/track use blend-mode so they read on both light canvas and dark chapters.
* Preserve all content strings exactly when restructuring; verify by diffing extracted text per section against the previous version.

---

## 4. Extending Code Architecture (Only When Adding New Component Capabilities)

If a future feature genuinely requires a new block type or schema field (not achievable via existing `custom-*` blocks or `.json` domains):
1. Update the Zod schema in `src/lib/content/schemas.ts`.
2. Regenerate JSON Schemas immediately so IDE validation stays in sync:
   ```bash
   npm run content:schemas
   ```
3. Implement the UI block in `src/components/blocks/` using semantic `--theme-*` CSS variables and register it cleanly in `src/components/blocks/BlockRenderer.tsx` (or `CustomBlockRenderer.tsx`).
4. Update the corresponding `content/**/*.json` file(s).
5. Add or update unit tests in `src/lib/content/content.test.ts` covering the new schema and loader behavior.

---

## 5. Mandatory Verification Gate (Run Before Finishing Any Change)

Every AI agent modifying code or `.json` content **must** run and pass all checks from the repository root:

```bash
npm run content:schemas   # Required whenever src/lib/content/schemas.ts changes
npm run content:validate  # Validates every JSON file in content/ against Zod
npm run typecheck         # TypeScript strict check (tsc --noEmit)
npm run lint              # ESLint check
npm test                  # Vitest suite (schemas, discovery, theme tokens, tech icons)
npm run build             # Production Next.js Turbopack build & static route generation
```

Do not report a task complete if any of these commands fail, and never push to `origin` unless the user explicitly asks to push.
