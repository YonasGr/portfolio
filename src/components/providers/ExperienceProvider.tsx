'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { isPageScrollLocked } from '@/lib/page-scroll-lock';

// Register plugins exactly once for the lifetime of the client bundle.
gsap.registerPlugin(ScrollTrigger);

// Mobile browsers resize the viewport as the URL bar collapses; without this,
// every pinned / scrubbed scene would recalculate (and jump) mid-scroll.
ScrollTrigger.config({ ignoreMobileResize: true });

<<<<<<< ours
<<<<<<< ours
=======
>>>>>>> theirs
// The live Lenis instance (null when effects are off), so programmatic jumps
// (chapter rail, anchors) travel through the same smooth-scroll engine.
let activeLenis: Lenis | null = null;

/** Smoothly scroll to an element, via Lenis when it is running, natively otherwise. */
export function scrollToElement(target: HTMLElement, offset = 0) {
  if (activeLenis) {
    activeLenis.scrollTo(target, { offset });
    return;
  }
  const top = target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

<<<<<<< ours
=======
>>>>>>> theirs
=======
>>>>>>> theirs
interface ExperienceContextValue {
  /** Motion effects are on (theme flag on AND no reduced-motion preference). */
  enabled: boolean;
  reducedMotion: boolean;
  /**
   * Desktop-only scroll "scenes" (sticky / pinned / scrubbed layouts) may run.
   * False on touch & small screens and whenever motion is reduced, so those
   * visitors always get the static layout with identical content.
   */
  scenes: boolean;
}

const ExperienceContext = createContext<ExperienceContextValue>({
  enabled: false,
  reducedMotion: false,
  scenes: false,
});

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';
const sceneQuery = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';

function subscribeTo(query: string) {
  return (onChange: () => void) => {
    const media = window.matchMedia(query);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  };
}

const subscribeToMotionPreference = subscribeTo(reducedMotionQuery);
const subscribeToSceneViewport = subscribeTo(sceneQuery);

function getReducedMotionPreference() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function getSceneViewport() {
  return window.matchMedia(sceneQuery).matches;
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
  const sceneViewport = useSyncExternalStore(
    subscribeToSceneViewport,
    getSceneViewport,
    () => false
  );
  const effectsEnabled = enableEffects && !reducedMotion;
  const scenesEnabled = effectsEnabled && sceneViewport;

  useEffect(() => {
    if (!effectsEnabled) return;

    // Lenis is driven by GSAP's ticker (not its own rAF loop) so smooth scroll,
    // ScrollTrigger and every scrubbed timeline share one clock and never fight.
    const lenis = new Lenis({
      lerp: 0.1,
      autoRaf: false,
      smoothWheel: true,
    });

<<<<<<< ours
<<<<<<< ours
    activeLenis = lenis;
=======
>>>>>>> theirs
=======
    activeLenis = lenis;
>>>>>>> theirs
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onScrollLockChange = (event: Event) => {
      if ((event as CustomEvent<boolean>).detail) lenis.stop();
      else lenis.start();
    };

    window.addEventListener('portfolio:scroll-lock', onScrollLockChange);
    if (isPageScrollLocked()) lenis.stop();

    // Drive ScrollTrigger off Lenis's smoothed position.
    lenis.on('scroll', ScrollTrigger.update);

    // Web fonts change text metrics after first paint; pinned/scrubbed scenes
    // measure layout, so re-measure once fonts have settled.
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      window.removeEventListener('portfolio:scroll-lock', onScrollLockChange);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
<<<<<<< ours
<<<<<<< ours
      if (activeLenis === lenis) activeLenis = null;
=======
>>>>>>> theirs
=======
      if (activeLenis === lenis) activeLenis = null;
>>>>>>> theirs
      lenis.destroy();
    };
  }, [effectsEnabled]);

  const value = useMemo(
    () => ({ enabled: effectsEnabled, reducedMotion, scenes: scenesEnabled }),
    [effectsEnabled, reducedMotion, scenesEnabled]
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

export function useExperience() {
  return useContext(ExperienceContext);
}
