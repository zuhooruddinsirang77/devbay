import type { MetadataRoute } from 'next';
/** Without NEXT_PUBLIC_SITE_URL the site counts as a preview and asks not to be indexed. */
export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  return base ? { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: new URL('/sitemap.xml', base).href } : { rules: { userAgent: '*', disallow: '/' } };
}
