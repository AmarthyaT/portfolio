import type { APIRoute } from 'astro';

const pages = [
  { path: '/', lastmod: '2026-12-02' },
  { path: '/work/verdict/', lastmod: '2026-11-19' },
  { path: '/work/tb-amr/', lastmod: '2026-11-19' },
  { path: '/work/karnataka-transit/', lastmod: '2026-11-19' },
  { path: '/work/sweety/', lastmod: '2026-11-19' },
];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://amarthya.netlify.app');

  const urls = pages
    .map(
      (page) => `  <url>
    <loc>${new URL(page.path, base).href}</loc>
    <lastmod>${page.lastmod}</lastmod>
  </url>`
    )
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
