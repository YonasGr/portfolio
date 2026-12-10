# Selected Projects Offset Card Deck Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the vertical desktop project list in `ProjectsBlock` with a scalable, responsive GSAP-animated Offset Card Deck controlled by the sticky `Projects index` and peeking card clicks.

**Architecture:** Extract pure deck-slot geometry calculations (`computeDeckSlot`) into a small helper so stack depth, top-right offsets, and visibility cap (`MAX_VISIBLE_PEEK = 3`) are deterministic for any number of projects (`0` to `20+`). Render the desktop deck inside `ProjectsBlock.tsx` using a single-cell CSS Grid (`lg:grid`, `col-start-1 row-start-1`) so all stacked plates share the tallest card's height automatically, while `< lg` viewports keep the horizontal snap carousel.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, GSAP (`gsap`, `@gsap/react`), Vitest + `@testing-library/react`.

**Spec:** [docs/superpowers/specs/2026-12-10-projects-deck-design.md](../../specs/2026-12-10-projects-deck-design.md)

## Global Constraints
- Built inside `src/components/blocks/ProjectsBlock.tsx` (plus a focused helper/test) using existing GSAP, `useExperience()`, `GlareHover`, and `ViewTransition`.
- Respect `useExperience().enabled`: animate with GSAP when `enabled` is `true`, swap immediately when `false`.
- Only the active front card's interactive controls (`DETAILS`, external link, screenshot thumbs) are reachable via pointer or keyboard; background cards are `inert` and act only as selectable deck tabs.
- Mobile/tablet (`< lg`) retains the horizontal snap carousel and dot indicators.
- Scalable for `0`, `1`, `2`, or `10+` projects without clipping or overflowing the viewport.

## Review Focus
- `projects.length === 0` or `projects.length === 1`: must render cleanly without empty deck padding or division-by-zero in cyclic depth math.
- `projects.length > 4` (e.g., 10+ projects): cards beyond `MAX_VISIBLE_PEEK` (`3`) must cap their offset and fade to `opacity: 0` (`pointer-events-none`) so they don't drift off-screen, and the left index must scroll internally if taller than the viewport.
- Varying card heights (e.g., 1-line vs 3-line highlights): single-cell CSS grid stacking (`col-start-1 row-start-1`) ensures every card matches the tallest card's height so background cards never poke out at the bottom.
- Keyboard navigation & screen readers: non-active cards carry `inert` and `aria-hidden` so `Tab` never enters buried cards, while clicking a peeking card wrapper promotes it to active.
- Viewport resize between `< lg` and `lg+`: switching breakpoints must not leave stale inline GSAP transforms on mobile carousel items (`clearProps: 'transform,opacity,zIndex'` below `lg`).

---

### Task 1: Pure Deck-Slot Geometry Helper & Unit Tests

**Files:**
- Create: `src/components/blocks/projects-deck.ts`
- Test: `src/components/blocks/__tests__/projects-deck.test.ts`

**Interfaces:**
- Produces:
  - `MAX_VISIBLE_PEEK = 3`
  - `export interface DeckSlot { depth: number; zIndex: number; x: number; y: number; scale: number; rotation: number; opacity: number; visible: boolean; isFront: boolean; }`
  - `export function computeDeckSlot(index: number, active: number, total: number): DeckSlot`

- [ ] **Step 1: Write the failing tests in `src/components/blocks/__tests__/projects-deck.test.ts`**

```ts
import { describe, expect, it } from 'vitest';
import { computeDeckSlot, MAX_VISIBLE_PEEK } from '../projects-deck';

describe('computeDeckSlot', () => {
  it('places the active card at the front with zero offset', () => {
    const slot = computeDeckSlot(1, 1, 4);
    expect(slot).toEqual({
      depth: 0,
      zIndex: 4,
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      opacity: 1,
      visible: true,
      isFront: true,
    });
  });

  it('offsets trailing cards toward the top-right in cyclic order', () => {
    const next = computeDeckSlot(2, 1, 4);
    const wrapped = computeDeckSlot(0, 1, 4);
    expect(next.depth).toBe(1);
    expect(next.x).toBeGreaterThan(0);
    expect(next.y).toBeLessThan(0);
    expect(next.zIndex).toBe(3);
    expect(wrapped.depth).toBe(3);
    expect(wrapped.zIndex).toBe(1);
  });

  it('caps offset and hides cards beyond MAX_VISIBLE_PEEK for large lists', () => {
    const hidden = computeDeckSlot(5, 0, 10);
    expect(hidden.depth).toBe(5);
    expect(hidden.visible).toBe(false);
    expect(hidden.opacity).toBe(0);
    expect(hidden.x).toBe(MAX_VISIBLE_PEEK * 14);
    expect(hidden.y).toBe(-MAX_VISIBLE_PEEK * 14);
  });

  it('handles single-project and empty-list edge cases safely', () => {
    const single = computeDeckSlot(0, 0, 1);
    expect(single.isFront).toBe(true);
    expect(single.zIndex).toBe(1);
    const empty = computeDeckSlot(0, 0, 0);
    expect(empty.visible).toBe(false);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/blocks/__tests__/projects-deck.test.ts`
Expected: FAIL (cannot find module `../projects-deck`)

- [ ] **Step 3: Implement `computeDeckSlot` in `src/components/blocks/projects-deck.ts`**

Export `MAX_VISIBLE_PEEK = 3`, `DeckSlot`, and `computeDeckSlot(index, active, total)` handling `total <= 0` safely, computing cyclic `depth = (index - active + total) % total`, clamping visual `clampedDepth = Math.min(depth, MAX_VISIBLE_PEEK)`, and returning `x = clampedDepth * 14`, `y = -clampedDepth * 14`, `scale = 1 - clampedDepth * 0.03`, `rotation = clampedDepth * 1.1`, `opacity = depth === 0 ? 1 : depth <= MAX_VISIBLE_PEEK ? Math.max(0.45, 1 - depth * 0.16) : 0`, `zIndex = total - depth`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/components/blocks/__tests__/projects-deck.test.ts`
Expected: PASS

---

### Task 2: Implement Responsive Offset Card Deck & GSAP Shuffle in `ProjectsBlock.tsx`

**Files:**
- Modify: `src/components/blocks/ProjectsBlock.tsx`
- Test: `src/components/blocks/__tests__/ProjectsBlock.test.tsx`

**Interfaces:**
- Consumes: `computeDeckSlot`, `MAX_VISIBLE_PEEK` from `./projects-deck`
- Produces: Updated `ProjectsBlock` component with desktop Offset Card Deck, GSAP shuffle transition, peeking-card click selection, `inert` background cards, scalable left index, and preserved `< lg` horizontal snap carousel.

- [ ] **Step 1: Write component tests in `src/components/blocks/__tests__/ProjectsBlock.test.tsx`**

Test:
1. Renders `Projects index` buttons and marks index `0` as `aria-current="true"` initially.
2. Clicking index `1` updates `aria-current="true"` to project 2 and marks project 1's wrapper as `inert` while project 2's wrapper is not `inert`.
3. Clicking a peeking background card wrapper promotes it to active.
4. Renders safely when `projects` has `0` or `1` items (no crash, no `undefined` index).

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/blocks/__tests__/ProjectsBlock.test.tsx`
Expected: FAIL (current `ProjectsBlock` does not update `active` on index click in jsdom or mark non-active cards `inert`)

- [ ] **Step 3: Update `src/components/blocks/ProjectsBlock.tsx`**

- Replace the desktop vertical `IntersectionObserver` + scroll-parallax `useGSAP` with desktop deck layout & GSAP shuffle:
  - Keep mobile/tablet (`< lg`) horizontal snap carousel (`onScroll` updates `active`, `goTo(i)` scrolls horizontally).
  - On desktop (`lg+`):
    - Render the track as `lg:grid lg:grid-cols-1 lg:space-y-0 lg:overflow-visible` with `lg:pt-10 lg:pr-10 xl:pt-12 xl:pr-12` when `projects.length > 1`.
    - Each card wrapper uses `lg:col-start-1 lg:row-start-1` (so all cards share the tallest card's height) and `data-deck-card`.
    - Non-active cards on desktop have `inert` on the inner card container and a `button` / clickable overlay (`aria-label={`Show ${project.title}`}`) or wrapper click handler when `!slot.isFront && slot.visible` so clicking a peeking top-right edge promotes it cleanly without activating inner links.
    - `useGSAP` with `gsap.matchMedia()` for `(min-width: 1024px)`:
      - When `active` changes (tracked via `prevActive` ref), if `enabled` is `true`, animate the outgoing front card with a crisp shuffle-back arc (`x: -28, y: 12, rotation: -2` -> target `slot` values) and spring the newly active card to `(x: 0, y: 0, scale: 1, rotation: 0)` while re-seating the rest (`duration: 0.55, ease: 'power3.out'`). On initial mount or when `!enabled`, `gsap.set` applies the exact `computeDeckSlot` values immediately.
      - Below `1024px`, `gsap.matchMedia()` automatically reverts inline styles so the mobile horizontal carousel stays clean.
  - Make the left `<nav aria-label="Projects index">` `<ol>` scrollable (`lg:max-h-[calc(100vh-24rem)] lg:overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`) so adding many projects never overflows shorter viewports.
  - Allow dot indicators on `< lg` to `flex-wrap` for many projects.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/components/blocks/__tests__/ProjectsBlock.test.tsx src/components/blocks/__tests__/projects-deck.test.ts`
Expected: PASS

---

### Task 3: Full Verification (`typecheck`, `lint`, `test`, `build`)

**Files:**
- Verify all modified/created files.

- [ ] **Step 1: Run TypeScript typecheck**

Run: `npm run typecheck`
Expected: 0 errors

- [ ] **Step 2: Run ESLint**

Run: `npm run lint`
Expected: 0 errors

- [ ] **Step 3: Run full test suite**

Run: `npm test`
Expected: All tests PASS

- [ ] **Step 4: Run production build**

Run: `npm run build`
Expected: Build succeeds cleanly
