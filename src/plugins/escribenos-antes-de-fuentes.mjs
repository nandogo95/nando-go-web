// Pone el recuadro «Escríbenos» (src/data/escribenos.js) en cada entrada del blog,
// justo antes del título «Fuentes», «Sources», «Fonti» o «Kaynaklar». Si la entrada no tiene ese título,
// lo pone al final del texto. Solo actúa en src/content/blog/.
//
// Es una integración de Astro que añade un plugin al procesador de Markdown.
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { htmlEscribenos } from '../data/escribenos.js';

const TITULOS_FUENTES = new Set(['fuentes', 'sources', 'fonti', 'kaynaklar']);
const NOMBRE = 'escribenos-antes-de-fuentes';

// Se crea uno nuevo para cada archivo .md.
function pluginEscribenos({ fileURL, data }) {
  const ruta = fileURL ? fileURLToPath(fileURL).replaceAll('\\', '/') : '';
  if (!ruta.includes('/src/content/blog/')) return { name: NOMBRE };

  const frontmatter = data?.astro?.frontmatter ?? {};
  const slug = basename(ruta).replace(/\.md$/, '');
  const recuadro = () => ({
    type: 'raw',
    value: htmlEscribenos({
      titulo: frontmatter.titulo ?? '',
      lang: frontmatter.lang ?? 'es',
      pagina: `https://nando-go.com/blog/${slug}/`,
    }),
  });
  let puesto = false;

  return {
    name: NOMBRE,
    element: {
      filter: ['h2', 'h3', 'h4'],
      visit(node, ctx) {
        if (puesto || ctx.parent(node)?.type !== 'root') return;
        if (!TITULOS_FUENTES.has(ctx.textContent(node).trim().toLowerCase())) return;
        ctx.insertBefore(node, recuadro());
        puesto = true;
      },
    },
    after(root, ctx) {
      if (!puesto) ctx.appendChild(root, recuadro());
    },
  };
}

export default function escribenosAntesDeFuentes() {
  return {
    name: NOMBRE,
    hooks: {
      'astro:config:setup': ({ config }) => {
        config.markdown.processor.options.hastPlugins ??= [];
        config.markdown.processor.options.hastPlugins.push(pluginEscribenos);
      },
    },
  };
}
