import { CASE_STUDIES } from '@/content/caseStudies';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/seo/ogImage';

export const alt = 'Case studies by Luis Faria';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Case studies',
    title: 'Problem, approach, stack, outcome.',
    subtitle: `${CASE_STUDIES.length} case studies across software, data engineering, automation and AI.`,
    tags: ['Software', 'Data', 'Automation', 'AI/ML'],
  });
}
