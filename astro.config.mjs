// @ts-check
import { defineConfig } from 'astro/config';
import escribenosAntesDeFuentes from './src/plugins/escribenos-antes-de-fuentes.mjs';

export default defineConfig({
  site: 'https://nando-go.com',
  // Direcciones con barra final, igual que en WordPress (nando-go.com/house-in-bale/)
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  // Recuadro «Escríbenos» antes de las Fuentes de cada entrada del blog
  integrations: [escribenosAntesDeFuentes()],
});
