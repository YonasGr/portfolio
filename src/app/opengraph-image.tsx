import { ImageResponse } from 'next/og';
import { getSiteConfig, getThemeConfig } from '@/lib/content/loader';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const [site, theme] = await Promise.all([getSiteConfig(), getThemeConfig()]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          backgroundColor: theme.colors.background,
          color: theme.colors.inkPrimary,
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 22,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            opacity: 0.65,
          }}
        >
          <span>{site.identity.fullName}</span>
          <span>{site.identity.location}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', fontSize: 82, fontWeight: 900, lineHeight: 0.95, letterSpacing: '-0.04em' }}>
            {site.identity.fullName.toUpperCase()}
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, opacity: 0.65 }}>{site.identity.role}</div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(0,0,0,0.12)',
            paddingTop: 24,
            fontSize: 20,
            opacity: 0.7,
          }}
        >
          <span>{site.identity.email}</span>
          <span>{site.seo.siteUrl}</span>
        </div>
      </div>
    ),
    size
  );
}
