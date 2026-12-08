'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface Chapter {
  /** DOM id of the section this chapter points at. */
  id: string;
  label: string;
}

interface ChapterContextValue {
  chapters: Chapter[];
  /** Id of the chapter currently crossing the reading line, or null off the home page. */
  activeId: string | null;
  activeIndex: number;
  setChapters: (chapters: Chapter[]) => void;
}

const ChapterContext = createContext<ChapterContextValue>({
  chapters: [],
  activeId: null,
  activeIndex: -1,
  setChapters: () => {},
});

/** Fraction of the viewport height at which a chapter counts as "current". */
const READING_LINE = 0.4;

export function ChapterProvider({ children }: { children: ReactNode }) {
  const [chapters, setChaptersState] = useState<Chapter[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const setChapters = useCallback((next: Chapter[]) => {
    setChaptersState((prev) =>
      prev.length === next.length && prev.every((c, i) => c.id === next[i].id && c.label === next[i].label)
        ? prev
        : next
    );
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    if (chapters.length === 0) {
      root.style.removeProperty('--page-progress');
      return;
    }

    let frame = 0;

    const measure = () => {
      frame = 0;
      const line = window.innerHeight * READING_LINE;
      let current = chapters[0].id;
      for (const chapter of chapters) {
        const el = document.getElementById(chapter.id);
        if (el && el.getBoundingClientRect().top <= line) current = chapter.id;
      }
      setActiveId((prev) => (prev === current ? prev : current));

      // Progress lives in a CSS variable so scrolling never re-renders React.
      const max = root.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      root.style.setProperty('--page-progress', progress.toFixed(4));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
      root.style.removeProperty('--page-progress');
    };
  }, [chapters]);

  const value = useMemo<ChapterContextValue>(() => {
    // Off a chaptered page there is no active chapter, whatever was measured last.
    const currentId = chapters.some((c) => c.id === activeId) ? activeId : null;
    return {
      chapters,
      activeId: currentId,
      activeIndex: currentId ? chapters.findIndex((c) => c.id === currentId) : -1,
      setChapters,
    };
  }, [chapters, activeId, setChapters]);

  return <ChapterContext.Provider value={value}>{children}</ChapterContext.Provider>;
}

export function useChapters() {
  return useContext(ChapterContext);
}

/** Rendered by a page to declare its chapters; clears them again on leave. */
export function ChapterRegistry({ chapters }: { chapters: Chapter[] }) {
  const { setChapters } = useChapters();
  const signature = chapters.map((c) => `${c.id}:${c.label}`).join('|');

  useEffect(() => {
    setChapters(chapters);
    return () => setChapters([]);
    // `signature` is the stable identity of `chapters`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature, setChapters]);

  return null;
}
