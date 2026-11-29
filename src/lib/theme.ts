import type { CSSProperties } from 'react';
import type { ThemeConfig } from '@/lib/content/schemas';

/**
 * Converts validated `theme.json` tokens into root CSS custom properties injected server-side
 * so there is zero flash of unstyled colors or typography.
 */
export function buildThemeCssVars(theme: ThemeConfig): CSSProperties {
  const fontVar = (name: string) => {
    if (name === 'inter') return 'var(--font-inter)';
    if (name === 'jetbrains-mono') return 'var(--font-jetbrains-mono)';
    return 'var(--font-outfit)';
  };

  return {
    '--theme-bg': theme.colors.background,
    '--theme-surface-muted': theme.colors.surfaceMuted,
    '--theme-card-light': theme.colors.surfaceCardLight,
    '--theme-card-light-hover': theme.colors.surfaceCardLightHover,
    '--theme-portrait-mobile': theme.colors.surfacePortraitMobile,
    '--theme-dark': theme.colors.surfaceDark,
    '--theme-media-dark': theme.colors.surfaceMediaDark,
    '--theme-ink': theme.colors.inkPrimary,
    '--theme-ink-dark': theme.colors.inkOnDark,
    '--theme-border': theme.colors.borderSubtle,
    '--theme-border-hover': theme.colors.borderHover,
    '--theme-border-dark-card': theme.colors.borderDarkCard,
    '--theme-status-pulse': theme.colors.statusPulse,
    '--theme-hero-noise': theme.texture.enableNoise ? String(theme.texture.heroNoiseOpacity) : '0',
    '--theme-section-noise': theme.texture.enableNoise ? String(theme.texture.sectionNoiseOpacity) : '0',
    '--font-display-active': fontVar(theme.typography.displayFont),
    '--font-body-active': fontVar(theme.typography.bodyFont),
  } as CSSProperties;
}

