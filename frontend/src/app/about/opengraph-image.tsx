import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/seo/ogImage';

export const alt = 'About Luis Faria, Senior Software Engineer in Sydney';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: 'About',
    title: 'Luis Faria',
    subtitle: 'Senior software engineer in Sydney: education data, applied ML and agentic delivery.',
    tags: ['Sydney', 'Software', 'Data', 'AI/ML'],
  });
}
