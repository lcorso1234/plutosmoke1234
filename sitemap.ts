import type { MetadataRoute } from 'next';
import { getPages } from '@/lib/content';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://geniusanonymous.org';

const staticPaths = [
  '',
  'about',
  'portfolio',
  'connect',
  'manifesto',
  'blog',
  'muse',
];

const EXCLUDED_DYNAMIC_SLUGS = new Set([
  ...staticPaths.filter(Boolean),
  'admin',
  'api',
  'api-test',
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: path ? `${baseUrl}/${path}` : baseUrl,
    lastModified: now,
  }));

  const pages = getPages();
  const dynamicRoutes: MetadataRoute.Sitemap = Object.values(pages)
    .filter((page) => page.published && !EXCLUDED_DYNAMIC_SLUGS.has(page.slug))
    .map((page) => ({
      url: `${baseUrl}/${page.slug}`,
      lastModified: page.updatedAt ? new Date(page.updatedAt) : now,
    }));

  return [...staticRoutes, ...dynamicRoutes];
}
