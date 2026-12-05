// Mapa del sitio para Google: se genera solo a partir de los proyectos, los servicios, las zonas y las entradas del blog.
import { proyectos } from '../data/proyectos.js';
import { entradasBlog } from '../data/blog.js';
import { listaServicios } from '../data/servicios.js';
import { getCollection } from 'astro:content';

export async function GET({ site }) {
  const blog = await entradasBlog();
  const servicios = await listaServicios();
  const zonas = await getCollection('zonas');
  // [dirección, fecha] — la fecha (lastmod) solo en las entradas del blog
  const rutas = [
    ['/'],
    ...proyectos.map((p) => [`/${p.slug}/`]),
    ['/servicios/'], ...servicios.map((s) => [`/servicios/${s.id}/`]),
    ...zonas.map((z) => [`/zonas/${z.id}/`]),
    ['/blog/'], ...blog.map((e) => [`/blog/${e.id}/`, e.data.fecha.toISOString().slice(0, 10)]),
  ];
  const urls = rutas
    .map(([r, f]) => `  <url><loc>${new URL(r, site)}</loc>${f ? `<lastmod>${f}</lastmod>` : ''}</url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
