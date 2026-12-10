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
    expect(empty.isFront).toBe(false);
  });
});
