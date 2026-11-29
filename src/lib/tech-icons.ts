import { icons as deviconSet } from '@iconify-json/devicon';
import { icons as logosSet } from '@iconify-json/logos';
import * as simpleIcons from 'simple-icons';

type IconSource = 'logos' | 'devicon';

interface CuratedIconEntry {
  source: IconSource;
  key: string;
  invertInDark?: boolean;
}

const CURATED_ICONS: Record<string, CuratedIconEntry> = {
  typescript: { source: 'logos', key: 'typescript-icon' },
  javascript: { source: 'logos', key: 'javascript' },
  python: { source: 'logos', key: 'python' },
  go: { source: 'devicon', key: 'go' },
  rust: { source: 'logos', key: 'rust', invertInDark: true },
  cplusplus: { source: 'devicon', key: 'cplusplus' },
  csharp: { source: 'devicon', key: 'csharp' },
  dart: { source: 'logos', key: 'dart' },
  html5: { source: 'logos', key: 'html-5' },
  css3: { source: 'logos', key: 'css-3' },
  sql: { source: 'devicon', key: 'azuresqldatabase' },
  react: { source: 'logos', key: 'react' },
  'react-native': { source: 'logos', key: 'react' },
  nextjs: { source: 'logos', key: 'nextjs-icon', invertInDark: true },
  tailwindcss: { source: 'logos', key: 'tailwindcss-icon' },
  threejs: { source: 'logos', key: 'threejs', invertInDark: true },
  flutter: { source: 'devicon', key: 'flutter' },
  nodejs: { source: 'logos', key: 'nodejs-icon' },
  fastapi: { source: 'logos', key: 'fastapi-icon' },
  postgresql: { source: 'logos', key: 'postgresql' },
  supabase: { source: 'logos', key: 'supabase-icon' },
  redis: { source: 'logos', key: 'redis' },
  docker: { source: 'logos', key: 'docker-icon' },
  git: { source: 'logos', key: 'git-icon' },
  github: { source: 'logos', key: 'github-icon', invertInDark: true },
  vercel: { source: 'logos', key: 'vercel-icon', invertInDark: true },
  jest: { source: 'logos', key: 'jest' },
  playwright: { source: 'logos', key: 'playwright' },
  figma: { source: 'logos', key: 'figma' },
};

function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b < 45;
}

export interface ResolvedTechIcon {
  width: number;
  height: number;
  body: string;
  invertInDark: boolean;
}

export function resolveTechIcon(name: string): ResolvedTechIcon | null {
  const normalized = name.toLowerCase().trim();
  const curated = CURATED_ICONS[normalized];

  if (curated) {
    const set = curated.source === 'logos' ? logosSet : deviconSet;
    const entry = set.icons[curated.key];
    if (entry) {
      return {
        width: entry.width ?? set.width ?? 128,
        height: entry.height ?? set.height ?? 128,
        body: entry.body,
        invertInDark: Boolean(curated.invertInDark),
      };
    }
  }

  const logoEntry = logosSet.icons[`${normalized}-icon`] ?? logosSet.icons[normalized];
  if (logoEntry) {
    return {
      width: logoEntry.width ?? logosSet.width ?? 256,
      height: logoEntry.height ?? logosSet.height ?? 256,
      body: logoEntry.body,
      invertInDark: false,
    };
  }

  const devEntry = deviconSet.icons[normalized];
  if (devEntry) {
    return {
      width: devEntry.width ?? deviconSet.width ?? 128,
      height: devEntry.height ?? deviconSet.height ?? 128,
      body: devEntry.body,
      invertInDark: false,
    };
  }

  const pascal = normalized
    .replace(/[^a-z0-9]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('');

  const si = (simpleIcons as Record<string, { path?: string; hex?: string } | undefined>)[
    `si${pascal}`
  ];
  if (si?.path) {
    const hex = si.hex ? `#${si.hex}` : 'currentColor';
    return {
      width: 24,
      height: 24,
      body: `<path fill="${hex}" d="${si.path}"/>`,
      invertInDark: Boolean(si.hex && isDarkHex(si.hex)),
    };
  }

  return null;
}
