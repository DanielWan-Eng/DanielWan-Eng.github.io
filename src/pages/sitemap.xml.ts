// Builds /sitemap.xml: the list of pages search engines should know about.
// New projects are added automatically. (A tiny hand-written version instead of
// the @astrojs/sitemap package, so there's no extra dependency.)
import type { APIRoute } from 'astro';
import { getProjects } from '../lib/content';

const staticPages = ['/', '/projects/', '/experiences/', '/about/', '/contact/'];

export const GET: APIRoute = async ({ site }) => {
  const projects = await getProjects();
  const urls = [...staticPages, ...projects.map((p) => `/projects/${p.id}/`)].map(
    (path) => `  <url><loc>${new URL(path, site)}</loc></url>`,
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
