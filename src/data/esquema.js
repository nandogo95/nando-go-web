// Datos estructurados para Google (JSON-LD) que se añaden a cada tipo de página.
// Base.astro los pinta en <head> con la prop `datos`.
// Referencia: https://developers.google.com/search/docs/appearance/structured-data
import { estudio } from './estudio.js';

const WEB = 'https://nando-go.com';
// Página del autor de los artículos (src/pages/fernando-gonzalez-piris.astro).
export const PAGINA_AUTOR = '/fernando-gonzalez-piris/';

// Ruta de navegación (Inicio › Blog › Entrada). Google la muestra en el resultado
// en lugar de la dirección. `pasos` = [[nombre, ruta], …], sin contar Inicio.
export function migas(pasos) {
  const lista = [['Inicio', '/'], ...pasos];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: lista.map(([name, ruta], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: new URL(ruta, WEB).href,
    })),
  };
}

// Nombre del sitio (solo en la portada): lo que Google enseña encima del título.
// https://developers.google.com/search/docs/appearance/site-names
export const sitioWeb = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'NANDO-GO',
  alternateName: ['Nando-Go', 'nando-go.com'],
  url: `${WEB}/`,
  inLanguage: 'es',
};

// Entrada del blog: título, fechas, autor e imagen.
export function articulo({ titulo, descripcion, fecha, actualizado, lang, url, imagen }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: titulo.length <= 110 ? titulo : `${titulo.slice(0, 107)}…`,
    description: descripcion,
    datePublished: fecha.toISOString(),
    dateModified: (actualizado ?? fecha).toISOString(),
    inLanguage: lang,
    mainEntityOfPage: url,
    ...(imagen && { image: [imagen] }),
    author: {
      '@type': 'Person',
      name: estudio.nombre,
      jobTitle: { en: 'Architect', it: 'Architetto', tr: 'Mimar' }[lang] ?? 'Arquitecto',
      url: `${WEB}${PAGINA_AUTOR}`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'NANDO-GO',
      url: `${WEB}/`,
      logo: { '@type': 'ImageObject', url: `${WEB}/favicon.png` },
    },
  };
}

// Página de servicio.
export function servicio({ nombre, descripcion, url, zonas }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: nombre,
    description: descripcion,
    url,
    provider: { '@type': 'ProfessionalService', name: 'NANDO-GO', url: `${WEB}/` },
    areaServed: zonas.map((name) => ({ '@type': 'City', name })),
  };
}

// Página del autor: quién firma los artículos.
export function persona({ imagen }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: estudio.nombre,
    jobTitle: 'Arquitecto',
    url: `${WEB}${PAGINA_AUTOR}`,
    ...(imagen && { image: imagen }),
    worksFor: { '@type': 'Organization', name: 'NANDO-GO', url: `${WEB}/` },
    knowsLanguage: ['es', 'en', 'it', 'tr'],
    address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' },
  };
}
