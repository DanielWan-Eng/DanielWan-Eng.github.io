// Builds /robots.txt: lets search engines crawl everything and points them
// to the sitemap. Uses the `site` address from astro.config.mjs.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site)}\n`, {
    headers: { 'Content-Type': 'text/plain' },
  });
