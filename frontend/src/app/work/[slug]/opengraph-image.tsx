import { CASE_STUDIES, getCaseStudy } from '@/content/caseStudies';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/seo/ogImage';

export const alt = 'Case study by Luis Faria';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

// One image per case study, built at build time like the pages themselves.
export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);

  if (!cs) {
    return renderOgImage({ eyebrow: 'Case study', title: 'Luis Faria' });
  }

  return renderOgImage({
    eyebrow: `Case study · ${cs.period}`,
    title: cs.title,
    subtitle: cs.tagline,
    tags: cs.pillars,
  });
}
