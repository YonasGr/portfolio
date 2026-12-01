import type { ThemeConfig, ThemePaletteSchema } from '@/lib/content/schemas';
import type { z } from 'zod';

type Palette = z.infer<typeof ThemePaletteSchema>;

function paletteToVarMap(p: Palette): Record<string, string> {
  return {
    '--theme-bg': p.background,
    '--theme-surface-muted': p.surfaceMuted,
    '--theme-card-light': p.surfaceCardLight,
    '--theme-card-light-hover': p.surfaceCardLightHover,
    '--theme-subtle': p.surfaceSubtle,
    '--theme-subtle-hover': p.surfaceSubtleHover,
    '--theme-badge-glass': p.surfaceBadgeGlass,
    '--theme-portrait-mobile': p.surfacePortraitMobile,
    '--theme-dark': p.surfaceDark,
    '--theme-media-dark': p.surfaceMediaDark,
    '--theme-btn-bg': p.buttonPrimaryBg,
    '--theme-btn-fg': p.buttonPrimaryFg,
    '--theme-ink': p.inkPrimary,
    '--theme-ink-dark': p.inkOnDark,
    '--theme-border': p.borderSubtle,
    '--theme-border-hover': p.borderHover,
    '--theme-border-dark-card': p.borderDarkCard,
    '--theme-hover-tint': p.hoverTint,
    '--theme-code-inline': p.codeInlineBg,
    '--theme-accent': p.accent,
    '--theme-accent-fg': p.accentFg,
    '--theme-portrait-halo': p.portraitHalo,
    '--theme-status-pulse': p.statusPulse ?? p.accent,
  };
}

function serializeDecl(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([k, v]) => `${k}: ${v};`)
    .join(' ');
}

/**
 * Generates server-rendered CSS rules for both `:root` (light) and `html.dark` (dark)
 * directly from `content/theme.json`, ensuring instant theme toggling and zero flash.
 */
export function buildThemeCssString(theme: ThemeConfig): string {
  const fontVar = (name: string) => {
    if (name === 'inter') return 'var(--font-inter)';
    if (name === 'jetbrains-mono') return 'var(--font-jetbrains-mono)';
    return 'var(--font-outfit)';
  };

  const lightVars: Record<string, string> = {
    ...paletteToVarMap(theme.light),
    '--theme-hero-noise': theme.texture.enableNoise ? String(theme.texture.heroNoiseOpacity) : '0',
    '--theme-section-noise': theme.texture.enableNoise ? String(theme.texture.sectionNoiseOpacity) : '0',
    '--font-display-active': fontVar(theme.typography.displayFont),
    '--font-body-active': fontVar(theme.typography.bodyFont),
  };

  const darkVars: Record<string, string> = {
    ...paletteToVarMap(theme.dark),
    '--theme-hero-noise': theme.texture.enableNoise ? String(theme.texture.darkNoiseOpacity) : '0',
    '--theme-section-noise': theme.texture.enableNoise ? String(theme.texture.darkNoiseOpacity) : '0',
  };

  return `:root { color-scheme: light; ${serializeDecl(lightVars)} }\nhtml.dark { color-scheme: dark; ${serializeDecl(darkVars)} }`;
}
