/**
 * @jest-environment node
 *
 * The site's JSON-LD: one Person, linked by @id, built from content/profile.ts.
 */
import { SOCIALS, WORK_AREAS } from '@/content/profile';
import { ABOUT_PROFILE_LD, PERSON_ID, PERSON_LD, WEBSITE_LD } from '@/lib/seo/person';

describe('Person JSON-LD', () => {
  it('links the profiles the site links to, including the real LinkedIn handle', () => {
    expect(PERSON_LD.sameAs).toEqual(expect.arrayContaining([SOCIALS.github, SOCIALS.linkedin, SOCIALS.devto]));
    expect(PERSON_LD.sameAs.join(' ')).not.toContain('linkedin.com/in/luisfariabr');
  });

  it('gives location, employer and university', () => {
    expect(PERSON_LD.address).toMatchObject({ addressLocality: 'Sydney', addressCountry: 'AU' });
    expect(PERSON_LD.worksFor.name).toContain('St Catherine');
    expect(PERSON_LD.affiliation.name).toBe('Torrens University Australia');
  });

  it('lists every tool from the work areas once', () => {
    WORK_AREAS.flatMap((area) => area.items).forEach((item) => expect(PERSON_LD.knowsAbout).toContain(item));
    expect(new Set(PERSON_LD.knowsAbout).size).toBe(PERSON_LD.knowsAbout.length);
  });

  it('points the WebSite and the /about ProfilePage at the same Person', () => {
    expect(WEBSITE_LD.author).toEqual({ '@id': PERSON_ID });
    expect(ABOUT_PROFILE_LD['@type']).toBe('ProfilePage');
    expect(ABOUT_PROFILE_LD.mainEntity['@id']).toBe(PERSON_ID);
  });
});
