import { MetadataRoute } from 'next';
import { fetchGql } from '@/lib/graphql/fetchGql';
import {
  PUBLISHED_ARTICLES_QUERY,
  PROJECTS_QUERY,
} from '@/lib/graphql/queries/server.queries';
import type { Article } from '@/lib/graphql/types/article.types';
import type { Project } from '@/lib/graphql/types/project.types';
import { CASE_STUDIES } from '@/content/caseStudies';

const BASE_URL = 'https://luisfaria.dev';
/**
 * When each page last changed: the newest commit to its page file, its route
 * layout, or the content file it renders (`git log -1 --format=%cs -- <files>`).
 * Site-wide chrome doesn't count. Bump the date in the same PR that changes the
 * page, so crawlers see a real change instead of one date for the whole site.
 */
const LAST_MODIFIED = {
  '/': '2026-12-15',
  '/work': '2026-12-15',
  '/about': '2026-12-15',
  '/timeline': '2026-08-16',
  '/contact': '2026-11-17',
  '/projects': '2026-10-05',
  '/articles': '2026-10-05',
  '/privacy': '2026-03-04',
  '/terms': '2026-03-04',
  /** Every /work/[slug] page renders from content/caseStudies.ts. */
  caseStudies: '2026-12-15',
} as const;

function lastModified(key: keyof typeof LAST_MODIFIED): Date {
  return new Date(`${LAST_MODIFIED[key]}T00:00:00.000Z`);
}

function safeDate(value: string): Date {
  const d = new Date(value);
  return isNaN(d.getTime()) ? new Date() : d;
}

const staticRoutes: MetadataRoute.Sitemap = [
  { url: BASE_URL, lastModified: lastModified('/'), changeFrequency: 'daily', priority: 1 },
  {
    url: `${BASE_URL}/work`,
    lastModified: lastModified('/work'),
    changeFrequency: 'weekly',
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/about`,
    lastModified: lastModified('/about'),
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    url: `${BASE_URL}/timeline`,
    lastModified: lastModified('/timeline'),
    changeFrequency: 'monthly',
    priority: 0.6,
  },
  {
    url: `${BASE_URL}/contact`,
    lastModified: lastModified('/contact'),
    changeFrequency: 'yearly',
    priority: 0.6,
  },
  {
    url: `${BASE_URL}/projects`,
    lastModified: lastModified('/projects'),
    changeFrequency: 'weekly',
    priority: 0.8,
  },
  {
    url: `${BASE_URL}/articles`,
    lastModified: lastModified('/articles'),
    changeFrequency: 'weekly',
    priority: 0.8,
  },
  {
    url: `${BASE_URL}/privacy`,
    lastModified: lastModified('/privacy'),
    changeFrequency: 'yearly',
    priority: 0.3,
  },
  {
    url: `${BASE_URL}/terms`,
    lastModified: lastModified('/terms'),
    changeFrequency: 'yearly',
    priority: 0.3,
  },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let articleRoutes: MetadataRoute.Sitemap = [];
  let projectRoutes: MetadataRoute.Sitemap = [];

  try {
    const [articlesData, projectsData] = await Promise.all([
      fetchGql<{ publishedArticles: Article[] }>(PUBLISHED_ARTICLES_QUERY, {
        revalidate: 3600,
      }),
      fetchGql<{ projects: Project[] }>(PROJECTS_QUERY, {
        revalidate: 3600,
      }),
    ]);

    articleRoutes = (articlesData.publishedArticles ?? []).map((article) => ({
      url: `${BASE_URL}/articles/${article.slug}`,
      lastModified: safeDate(article.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

    projectRoutes = (projectsData.projects ?? []).map((project) => ({
      url: `${BASE_URL}/projects/${project.slug}`,
      lastModified: safeDate(project.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));
  } catch {
    // Graceful fallback - return static routes only if GraphQL is unavailable
  }

  const caseStudyRoutes: MetadataRoute.Sitemap = CASE_STUDIES.map((cs) => ({
    url: `${BASE_URL}/work/${cs.slug}`,
    lastModified: lastModified('caseStudies'),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...caseStudyRoutes, ...articleRoutes, ...projectRoutes];
}
