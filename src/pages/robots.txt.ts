// /robots.txt: libera tudo e indica o sitemap. Quem bloqueia a indexação, se
// preciso, é o `noindex` de src/data/site.ts (meta robots em cada página).
import type { APIRoute } from 'astro';
import { url } from '../lib/url';

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(url('sitemap.xml'), site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
