'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useExperience } from '@/components/providers/ExperienceProvider';

/**
 * Bookend of the hero (desktop scenes only): where the hero's poster lines drift
 * apart as you leave, the finale's headline lines converge as you arrive.
 */
export function FinaleScene({ rootId }: { rootId: string }) {
  const { scenes } = useExperience();

  useEffect(() => {
    if (!scenes) return;
    const root = document.getElementById(rootId);
    const lines = root ? Array.from(root.querySelectorAll<HTMLElement>('[data-finale-line]')) : [];
    if (!root || lines.length === 0) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root, start: 'top 85%', end: 'top 15%', scrub: true },
      });
      if (lines[0]) tl.fromTo(lines[0], { xPercent: -6 }, { xPercent: 0 }, 0);
      if (lines[1]) tl.fromTo(lines[1], { xPercent: 6 }, { xPercent: 0 }, 0);
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [scenes, rootId]);

  return null;
}
