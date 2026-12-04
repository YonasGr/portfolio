'use client';

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { isPageScrollLocked } from '@/lib/page-scroll-lock';

// Register plugins exactly once for the lifetime of the client bundle.
gsap.registerPlugin(ScrollTrigger);

interface ExperienceContextValue {
  enabled: boolean;
  reducedMotion: boolean;
}

const ExperienceContext = createContext<ExperienceContextValue>({
  enabled: false,
  reducedMotion: false,
});

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function subscribeToMotionPreference(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

function getReducedMotionPreference() {
  return window.matchMedia(reducedMotionQuery).matches;
}

interface ExperienceProviderProps {
  children: ReactNode;
  /** Master switch from theme.motion.enableRevealAnimations — when false, all effects stay static. */
  enableEffects?: boolean;
}

export function ExperienceProvider({ children, enableEffects = true }: ExperienceProviderProps) {
  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getReducedMotionPreference,
    () => false
  );
  const effectsEnabled = enableEffects && !reducedMotion;

  useEffect(() => {
    if (!effectsEnabled) return;

    const lenis = new Lenis({
      lerp: 0.1,
      autoRaf: true,
      smoothWheel: true,
    });

    const onScrollLockChange = (event: Event) => {
      if ((event as CustomEvent<boolean>).detail) lenis.stop();
      else lenis.start();
    };

    window.addEventListener('portfolio:scroll-lock', onScrollLockChange);
    if (isPageScrollLocked()) lenis.stop();

    // Drive ScrollTrigger's refresh off Lenis's smooth scroll, so every
    // scrubbed/pinned timeline samples the smoothed position.
    lenis.on('scroll', ScrollTrigger.update);

    return () => {
      window.removeEventListener('portfolio:scroll-lock', onScrollLockChange);
      lenis.destroy();
    };
  }, [effectsEnabled]);

  const value = useMemo(
    () => ({ enabled: effectsEnabled, reducedMotion }),
    [effectsEnabled, reducedMotion]
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

export function useExperience() {
  return useContext(ExperienceContext);
}
