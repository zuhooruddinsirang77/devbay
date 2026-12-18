import type { MetadataRoute } from 'next';
import { services } from '@/data/site';
import { projects } from '@/data/projects';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL; if (!base) return [];
  return ['/', '/about', '/services', '/ecosystem', '/work', '/careers', '/contact', '/privacy', '/terms', ...services.map(s => `/services/${s.slug}`), ...projects.map(p => `/work/${p.slug}`)]
    .map(path => ({ url: new URL(path, base).href, changeFrequency: 'monthly', priority: path === '/' ? 1 : .7 }));
}
