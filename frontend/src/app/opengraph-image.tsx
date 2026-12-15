import { POSITIONING } from '@/content/profile';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/seo/ogImage';

// The site-wide share image: pages with no image of their own inherit it.
export const alt = 'Luis Faria, Senior Software Engineer in Sydney';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: POSITIONING.eyebrow,
    title: `${POSITIONING.headline.lead} ${POSITIONING.headline.accent}`,
    subtitle: 'Luis Faria · parent portals, school data systems and applied ML',
    tags: ['Software', 'Data', 'Automation', 'AI/ML'],
  });
}
