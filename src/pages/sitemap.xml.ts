import type { APIRoute } from 'astro';
import { AREAS, CATEGORIES, SITE_CONFIG } from '../lib/directory';

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];

  const entries = [
    { path: '/', priority: '1.0', changefreq: 'daily' },
    { path: '/emergency/', priority: '1.0', changefreq: 'weekly' },
    { path: '/visit-adilabad/', priority: '0.9', changefreq: 'weekly' },
    { path: '/jobs/', priority: '0.9', changefreq: 'daily' },
    { path: '/deals/', priority: '0.9', changefreq: 'daily' },
    { path: '/scam-alerts/', priority: '0.9', changefreq: 'weekly' },
    { path: '/adilabad-airport-updates/', priority: '0.9', changefreq: 'weekly' },
    { path: '/submit/', priority: '0.85', changefreq: 'monthly' },
    { path: '/list-your-business/', priority: '0.8', changefreq: 'monthly' },
    { path: '/privacy-policy/', priority: '0.4', changefreq: 'yearly' },
    { path: '/terms-and-disclaimer/', priority: '0.4', changefreq: 'yearly' },
    { path: '/update-or-remove-listing/', priority: '0.5', changefreq: 'monthly' },
    ...CATEGORIES.map((category) => ({
      path: `/services/${category.slug}/`,
      priority: '0.9',
      changefreq: 'weekly',
    })),
    ...AREAS.map((area) => ({
      path: `/areas/${area.slug}/`,
      priority: '0.85',
      changefreq: 'weekly',
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${new URL(entry.path, SITE_CONFIG.url).toString()}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
