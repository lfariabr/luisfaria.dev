/**
 * @jest-environment node
 *
 * The generated share images: each route hands its own copy to the shared card.
 * next/og is mocked: the PNG itself is checked in a build; the card's
 * text is what differs between pages.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import type { ReactElement } from 'react';

jest.mock('next/og', () => ({
  ImageResponse: jest.fn().mockImplementation((element: ReactElement, init: unknown) => ({ element, init })),
}));

import HomeImage from '@/app/opengraph-image';
import AboutImage from '@/app/about/opengraph-image';
import WorkImage from '@/app/work/opengraph-image';
import CaseStudyImage, { generateStaticParams } from '@/app/work/[slug]/opengraph-image';
import { CASE_STUDIES } from '@/content/caseStudies';
import { POSITIONING } from '@/content/profile';
import { OG_SIZE } from '@/lib/seo/ogImage';
import { resolveOgImage } from '@/lib/seo/metadata';

type Rendered = { element: ReactElement; init: unknown };

function text(result: unknown): string {
  return renderToStaticMarkup((result as Rendered).element);
}

describe('generated Open Graph images', () => {
  it('renders the homepage headline at 1200×630', () => {
    const result = HomeImage() as unknown as Rendered;
    expect(result.init).toEqual(OG_SIZE);
    expect(text(result)).toContain(POSITIONING.headline.accent);
    expect(text(result)).toContain('luisfaria.dev');
  });

  it('gives /about and /work their own cards', () => {
    expect(text(AboutImage())).toContain('About');
    expect(text(WorkImage())).toContain(`${CASE_STUDIES.length} case studies`);
  });

  it('builds one image per case study with its title, tagline and pillars', async () => {
    expect(generateStaticParams()).toEqual(CASE_STUDIES.map((cs) => ({ slug: cs.slug })));

    const cs = CASE_STUDIES[0];
    const html = text(await CaseStudyImage({ params: Promise.resolve({ slug: cs.slug }) }));
    expect(html).toContain(cs.title);
    expect(html).toContain(cs.tagline);
    cs.pillars.forEach((pillar) => expect(html).toContain(pillar));
  });

  it('falls back to a plain card for an unknown case study', async () => {
    const html = text(await CaseStudyImage({ params: Promise.resolve({ slug: 'nope' }) }));
    expect(html).toContain('Luis Faria');
  });

  it('points pages without an image of their own at the generated card', () => {
    expect(resolveOgImage()).toBe('https://luisfaria.dev/opengraph-image');
    expect(resolveOgImage('https://example.com/a.png')).toBe('https://example.com/a.png');
  });
});
