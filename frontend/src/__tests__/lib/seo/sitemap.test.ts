/**
 * @jest-environment node
 *
 * Static routes carry the date their content last changed, not one shared date.
 */
jest.mock('@/lib/graphql/fetchGql', () => ({
  fetchGql: jest.fn().mockRejectedValue(new Error('backend down')),
}));

import sitemap from '@/app/sitemap';
import { CASE_STUDIES } from '@/content/caseStudies';

describe('sitemap', () => {
  it('lists static pages and case studies when the backend is down', async () => {
    const entries = await sitemap();
    const urls = entries.map((e) => e.url);
    expect(urls).toContain('https://luisfaria.dev');
    CASE_STUDIES.forEach((cs) => expect(urls).toContain(`https://luisfaria.dev/work/${cs.slug}`));
  });

  it('gives every entry a valid date no later than today, and not all the same one', async () => {
    const entries = await sitemap();
    const times = entries.map((e) => new Date(e.lastModified as Date).getTime());
    times.forEach((t) => {
      expect(Number.isNaN(t)).toBe(false);
      expect(t).toBeLessThanOrEqual(Date.now());
    });
    expect(new Set(times).size).toBeGreaterThan(1);
  });
});
