import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../lib/directory';

export const GET: APIRoute = () => {
  const sitemapUrl = new URL('/sitemap.xml', SITE_CONFIG.url).toString();
  const body = `User-agent: *
Allow: /

Sitemap: ${sitemapUrl}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
