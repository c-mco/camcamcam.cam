import type { APIRoute } from 'astro';

// The pages search engines should list. /print is left out on purpose: it's the
// same resume laid out for the PDF, so it carries noindex instead.
const pages = ['/'];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://camcamcam.cam');
  const urls = pages.map((path) => `  <url><loc>${new URL(path, base).href}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
