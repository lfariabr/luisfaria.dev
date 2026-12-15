import { POSITIONING, SOCIALS, WORK_AREAS } from '@/content/profile';

/**
 * One Person entity for every page's JSON-LD, built from content/profile.ts so
 * the structured data can't drift from what the pages say. Other blocks point
 * at it by `@id` instead of repeating it.
 */
export const SITE_URL = 'https://luisfaria.dev';
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** A reference to the Person, for `author`, `publisher` and `mainEntity`. */
export const PERSON_REF = { '@id': PERSON_ID } as const;

const KNOWS_ABOUT = [
  'Software engineering',
  'Data engineering',
  'Machine learning',
  'Education data systems',
  'Agentic software delivery',
  ...WORK_AREAS.flatMap((area) => area.items),
];

export const PERSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Luis Faria',
  givenName: 'Luis',
  familyName: 'Faria',
  jobTitle: 'Senior Software Engineer',
  description: POSITIONING.subline,
  url: SITE_URL,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Sydney',
    addressRegion: 'NSW',
    addressCountry: 'AU',
  },
  worksFor: {
    '@type': 'EducationalOrganization',
    name: 'St Catherine’s School, Sydney',
  },
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Data & Systems Specialist',
    occupationLocation: { '@type': 'City', name: 'Sydney' },
  },
  // Studying now, so an affiliation rather than alumniOf.
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'Torrens University Australia',
  },
  knowsAbout: [...new Set(KNOWS_ABOUT)],
  sameAs: [SOCIALS.github, SOCIALS.linkedin, SOCIALS.devto, 'https://x.com/luisfariabr'],
};

export const WEBSITE_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Luis Faria',
  url: SITE_URL,
  inLanguage: 'en-AU',
  description:
    'Portfolio of Luis Faria, a senior software engineer in Sydney: a parent portal used by 2,000 families, school data systems, and applied ML.',
  author: PERSON_REF,
  publisher: PERSON_REF,
};

/** /about as a ProfilePage, the type Google reads for a person's profile. */
export const ABOUT_PROFILE_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: `${SITE_URL}/about`,
  inLanguage: 'en-AU',
  isPartOf: { '@id': WEBSITE_ID },
  mainEntity: PERSON_LD,
};
