'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useExperience } from '@/components/providers/ExperienceProvider';

/**
 * Hero → next chapter "descent" (desktop scenes only).
 *
 * The hero is held in place (sticky) while the next chapter rises over it like a
 * curtain, and the poster drifts apart and recedes in step with that scroll.
 * Everything is applied imperatively and reverted on cleanup, so touch devices,
 * small screens and reduced-motion visitors keep the plain, static hero.
 */
export function HeroScene({ rootId }: { rootId: string }) {
  const { scenes } = useExperience();

  useEffect(() => {
    if (!scenes) return;

    const hero = document.getElementById(rootId);
    const next = hero?.nextElementSibling as HTMLElement | null | undefined;
    if (!hero || !next) return;

    const stack = hero.querySelector<HTMLElement>('[data-hero-stack]');
    const portrait = hero.querySelector<HTMLElement>('[data-hero-portrait]');
    const meta = hero.querySelector<HTMLElement>('[data-hero-meta]');
    const lines = stack ? Array.from(stack.querySelectorAll<HTMLElement>('.split-parent')) : [];

    hero.style.position = 'sticky';
    hero.style.top = '0px';
    next.style.position = 'relative';
    next.style.zIndex = '10';
    next.style.backgroundColor = 'var(--theme-bg)';

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: next,
          start: 'top bottom',
          end: 'top top',
          scrub: true,
          invalidateOnRefresh: true,
          // Once the curtain fully covers the hero it must disappear: a sticky element stays
          // stuck for the rest of the page, so it would otherwise show through every section
          // below that has no opaque background (and its buttons would remain focusable).
          onUpdate: (self) => {
            hero.style.visibility = self.progress >= 1 ? 'hidden' : '';
          },
          onRefresh: (self) => {
            hero.style.visibility = self.progress >= 1 ? 'hidden' : '';
          },
        },
      });

      if (lines[0]) tl.to(lines[0], { xPercent: -6 }, 0);
      if (lines[1]) tl.to(lines[1], { xPercent: 6 }, 0);
      if (portrait) tl.to(portrait, { scale: 1.07, yPercent: -3 }, 0);
      if (stack) tl.to(stack, { opacity: 0.18 }, 0.2);
      if (meta) tl.to(meta, { opacity: 0 }, 0);
    }, hero);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      hero.style.removeProperty('position');
      hero.style.removeProperty('top');
      hero.style.removeProperty('visibility');
      next.style.removeProperty('position');
      next.style.removeProperty('z-index');
      next.style.removeProperty('background-color');
    };
  }, [scenes, rootId]);

  return null;
}
