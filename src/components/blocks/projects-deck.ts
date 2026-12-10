export const MAX_VISIBLE_PEEK = 3;

export interface DeckSlot {
  depth: number;
  zIndex: number;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  opacity: number;
  visible: boolean;
  isFront: boolean;
}

/**
 * Computes the visual slot for a project card in a cyclic stacked deck.
 * Caps visible trailing cards at MAX_VISIBLE_PEEK so adding more projects
 * never pushes cards off-screen or breaks layout bounds.
 */
export function computeDeckSlot(index: number, active: number, total: number): DeckSlot {
  if (total <= 0) {
    return {
      depth: 0,
      zIndex: 0,
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      opacity: 0,
      visible: false,
      isFront: false,
    };
  }

  const safeActive = ((active % total) + total) % total;
  const depth = (index - safeActive + total) % total;
  const clampedDepth = Math.min(depth, MAX_VISIBLE_PEEK);
  const isFront = depth === 0;
  const visible = depth <= MAX_VISIBLE_PEEK;

  return {
    depth,
    zIndex: total - depth,
    x: clampedDepth * 14,
    y: isFront ? 0 : -clampedDepth * 14,
    scale: 1 - clampedDepth * 0.03,
    rotation: clampedDepth * 1.1,
    opacity: isFront ? 1 : visible ? Math.max(0.45, 1 - depth * 0.16) : 0,
    visible,
    isFront,
  };
}
