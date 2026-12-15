import { ImageResponse } from 'next/og';

/**
 * Shared Open Graph card (1200×630) for the generated `opengraph-image` routes.
 * One look for every page that has no image of its own: dark slate, the faint
 * green grid from the homepage, the LF mark, and the page's own title.
 */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

const BG = '#020617';
const EMERALD = '#22c55e';
const TEXT = '#f8fafc';
const MUTED = '#94a3b8';
const GRID = 'rgba(34, 197, 94, 0.08)';

export type OgCard = {
  /** Small uppercase line above the title, e.g. "Case study". */
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Up to four pills along the bottom, e.g. the case study's pillars. */
  tags?: string[];
};

function titleSize(title: string): number {
  if (title.length > 60) return 56;
  if (title.length > 40) return 64;
  return 76;
}

export function renderOgImage({ eyebrow, title, subtitle, tags = [] }: OgCard): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: BG,
          backgroundImage: `linear-gradient(${GRID} 1px, transparent 1px), linear-gradient(90deg, ${GRID} 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
          color: TEXT,
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 64,
              height: 64,
              borderRadius: 14,
              border: `2px solid ${EMERALD}`,
              color: EMERALD,
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: '-0.04em',
            }}
          >
            LF
          </div>
          <div
            style={{
              display: 'flex',
              color: EMERALD,
              fontSize: 26,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
            }}
          >
            {eyebrow}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div
            style={{
              display: 'flex',
              fontSize: titleSize(title),
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div style={{ display: 'flex', fontSize: 30, lineHeight: 1.35, color: MUTED }}>{subtitle}</div>
          ) : null}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 12 }}>
            {tags.slice(0, 4).map((tag) => (
              <div
                key={tag}
                style={{
                  display: 'flex',
                  padding: '8px 18px',
                  borderRadius: 999,
                  border: `1px solid ${MUTED}`,
                  color: MUTED,
                  fontSize: 22,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', fontSize: 26, fontWeight: 600, color: EMERALD }}>luisfaria.dev</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
