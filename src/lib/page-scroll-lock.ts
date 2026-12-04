const activeLocks = new Set<symbol>();

let originalStyles: {
  htmlOverflow: string;
  htmlOverscrollBehavior: string;
  bodyOverflow: string;
  bodyOverscrollBehavior: string;
  bodyPaddingRight: string;
  scrollY: number;
} | null = null;

export function isPageScrollLocked() {
  return activeLocks.size > 0;
}

export function acquirePageScrollLock() {
  if (typeof document === 'undefined') return () => {};

  const token = Symbol('page-scroll-lock');
  activeLocks.add(token);

  if (activeLocks.size === 1) {
    const root = document.documentElement;
    const body = document.body;
    const scrollbarWidth = Math.max(0, window.innerWidth - root.clientWidth);

    originalStyles = {
      htmlOverflow: root.style.overflow,
      htmlOverscrollBehavior: root.style.overscrollBehavior,
      bodyOverflow: body.style.overflow,
      bodyOverscrollBehavior: body.style.overscrollBehavior,
      bodyPaddingRight: body.style.paddingRight,
      scrollY: window.scrollY,
    };

    root.style.overflow = 'hidden';
    root.style.overscrollBehavior = 'none';
    body.style.overflow = 'hidden';
    body.style.overscrollBehavior = 'none';

    if (scrollbarWidth > 0) {
      const currentPadding = Number.parseFloat(window.getComputedStyle(body).paddingRight) || 0;
      body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
    }

    window.dispatchEvent(new CustomEvent('portfolio:scroll-lock', { detail: true }));
  }

  return () => {
    if (!activeLocks.delete(token) || activeLocks.size > 0 || !originalStyles) return;

    const root = document.documentElement;
    const body = document.body;
    root.style.overflow = originalStyles.htmlOverflow;
    root.style.overscrollBehavior = originalStyles.htmlOverscrollBehavior;
    body.style.overflow = originalStyles.bodyOverflow;
    body.style.overscrollBehavior = originalStyles.bodyOverscrollBehavior;
    body.style.paddingRight = originalStyles.bodyPaddingRight;

    const { scrollY } = originalStyles;
    originalStyles = null;
    window.scrollTo({ top: scrollY, behavior: 'instant' });
    window.dispatchEvent(new CustomEvent('portfolio:scroll-lock', { detail: false }));
  };
}
