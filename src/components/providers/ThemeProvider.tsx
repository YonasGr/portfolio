'use client';

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';

export type ThemeMode = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'portfolio-theme-mode';
const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function readModeSnapshot(defaultMode: ThemeMode): ThemeMode {
  if (typeof window === 'undefined') return defaultMode;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
  } catch {
    // ignore storage restriction
  }
  return defaultMode;
}

function resolveIsDark(mode: ThemeMode): boolean {
  if (mode === 'dark') return true;
  if (mode === 'light') return false;
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function applyThemeToDom(mode: ThemeMode, animate: boolean) {
  if (typeof document === 'undefined') return;
  const dark = resolveIsDark(mode);

  const commit = () => {
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  };

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const docWithVT = document as Document & {
    startViewTransition?: (cb: () => void) => void;
  };

  if (animate && !prefersReduced && typeof docWithVT.startViewTransition === 'function') {
    docWithVT.startViewTransition(commit);
  } else {
    commit();
  }
}

interface ThemeContextValue {
  mode: ThemeMode;
  setMode: (next: ThemeMode) => void;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
  children: ReactNode;
  defaultMode?: ThemeMode;
  allowToggle?: boolean;
}

export function ThemeProvider({
  children,
  defaultMode = 'system',
  allowToggle = true,
}: ThemeProviderProps) {
  const mode = useSyncExternalStore(
    subscribe,
    () => readModeSnapshot(defaultMode),
    () => defaultMode
  );

  const setMode = useCallback(
    (next: ThemeMode) => {
      if (!allowToggle) return;
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage restriction
      }
      applyThemeToDom(next, true);
      notify();
    },
    [allowToggle]
  );

  const toggle = useCallback(() => {
    const currentlyDark = resolveIsDark(readModeSnapshot(defaultMode));
    setMode(currentlyDark ? 'light' : 'dark');
  }, [defaultMode, setMode]);

  useEffect(() => {
    applyThemeToDom(mode, false);

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = () => {
      if (readModeSnapshot(defaultMode) === 'system') {
        applyThemeToDom('system', false);
        notify();
      }
    };

    const onThemeEvent = (e: Event) => {
      const detail = (e as CustomEvent<ThemeMode | 'toggle'>).detail;
      if (detail === 'toggle') {
        toggle();
      } else if (detail === 'light' || detail === 'dark' || detail === 'system') {
        setMode(detail);
      }
    };

    media.addEventListener('change', onSystemChange);
    window.addEventListener('portfolio:set-theme', onThemeEvent);
    return () => {
      media.removeEventListener('change', onSystemChange);
      window.removeEventListener('portfolio:set-theme', onThemeEvent);
    };
  }, [defaultMode, mode, setMode, toggle]);

  return (
    <ThemeContext.Provider value={{ mode, setMode, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}
