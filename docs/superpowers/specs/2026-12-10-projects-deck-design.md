# Selected Projects: Offset Card Deck Design

## Intent & Why
Replace the tall vertical list of `ProjectPlate` cards on desktop (`lg+`) in `src/components/blocks/ProjectsBlock.tsx` with a compact, interactive stacked collage. Because the left column already displays the clickable `Projects index`, stacking the cards into a single stage makes the index an active switcher and removes redundant vertical scrolling.

## Goals, Non-Goals, Anti-Goals
- **Goals:**
  - Display the active `ProjectPlate` in front with the remaining projects stacked behind it, peeking out toward the top-right.
  - Animate a smooth GSAP shuffle transition when switching projects from the left index or by clicking a peeking card.
  - Respect `useExperience().enabled` so reduced-motion users get an instant, clean swap.
  - Keep the existing mobile/tablet (`< lg`) horizontal snap carousel intact.
- **Non-goals:** Modifying project content schemas, `ProjectPreviewPlate`, or `/projects/[slug]` detail routes.
- **Anti-goals:** Clipping peeking cards at container edges, or leaving buried cards' internal links/buttons focusable/clickable while behind the active card.

## Constraints
- Built inside `src/components/blocks/ProjectsBlock.tsx` using existing GSAP (`gsap` / `@gsap/react`), `useExperience()`, `GlareHover`, and `ViewTransition`.
- Only the active front card's interactive controls (`DETAILS`, external link, screenshot thumbs) should be reachable via pointer or keyboard; background cards act only as selectable deck tabs.

## Approaches Considered
1. **Offset Card Deck (Chosen):** Full `ProjectPlate` cards stacked in a relative stage with top-right offset, subtle scale/rotation step-down, and a GSAP shuffle animation when `active` changes.
2. **Editorial Folio / Depth Stack:** Strictly aligned Z-axis stack with crisp corner stagger; less collage-like.
3. **Interactive Split Stage:** Only the media frame stacks while text details cross-fade below; splits the card unit.

## Design Calls
- **Stack geometry (`lg+`):** Add top-right breathing room (`lg:pt-8 lg:pr-8 xl:pt-10 xl:pr-10`) on the deck container. Cards are ordered cyclically relative to `active` (`depth = (index - active + total) % total`). Each behind-card steps toward the top-right (`+x`, `-y`), scales down slightly, and tilts subtly, with a visible border/surface contrast so the top-right corner of each card reads clearly.
- **Shuffle motion:** When `active` changes and `enabled` is true, GSAP animates the outgoing front card sliding/tilting back into the deck while the selected card springs to the front (`x: 0, y: 0, scale: 1, rotation: 0`) and the rest re-seat smoothly.
- **Pointer & Keyboard:** Clicking a left-index button or clicking a peeking card sets `active` to that project. Non-active cards have `inert` (and/or `aria-hidden` + `pointer-events-auto` on a top-level click handler with inner controls disabled) so focus never lands inside a hidden card.
- **Mobile/Tablet (`< lg`):** Keep the horizontal snap carousel and dot controls unchanged.
