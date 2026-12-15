import type { Metadata } from 'next';
import { OG_LOCALE } from '@/lib/seo/metadata';

const description =
  'Case studies by Luis Faria - problem → approach → stack → outcome across data engineering, software, automation, and AI.';

// Share images come from work/opengraph-image.tsx and work/[slug]/opengraph-image.tsx.
export const metadata: Metadata = {
  title: 'Case Studies | Luis Faria',
  description,
  alternates: { canonical: 'https://luisfaria.dev/work' },
  openGraph: {
    title: 'Case Studies | Luis Faria',
    description,
    url: 'https://luisfaria.dev/work',
    siteName: 'Luis Faria',
    locale: OG_LOCALE,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Case Studies | Luis Faria',
    description,
  },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
