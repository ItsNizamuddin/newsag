import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { servicePages } from '@/lib/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' | 'yearly' = 'monthly') => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    page('/', 1, 'weekly'),
    page('/services', 0.9),
    ...servicePages.map((s) => page(`/services/${s.slug}`, 0.8)),
    page('/uniforms', 0.9),
    page('/contact', 0.9),
    page('/about', 0.7),
    page('/refund-policy', 0.3, 'yearly'),
    page('/privacy', 0.2, 'yearly'),
    page('/terms', 0.2, 'yearly'),
  ];
}
