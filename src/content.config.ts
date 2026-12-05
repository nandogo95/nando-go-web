// Entradas del blog. Para publicar una nueva, crea un archivo .md en
// src/content/blog/ (el nombre del archivo es su dirección: nando-go.com/blog/<nombre>/)
// con esta cabecera:
//
//   ---
//   titulo: 'Título de la entrada'
//   tituloCorto: 'Título breve'     (opcional; el que sale en la tarjeta)
//   descripcion: 'Resumen para Google y redes (unos 150 caracteres)'
//   fecha: 2026-12-01
//   categoria: 'Guía'
//   portada: ./mi-foto.jpg        (opcional; la foto va en la misma carpeta)
//   portadaAlt: 'Qué se ve en la foto'   (opcional, para Google y lectores de pantalla)
//   ---
//
// Sin portada, la tarjeta del blog muestra el título en grande.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    titulo: z.string(),
    tituloCorto: z.string().optional(), // título breve para la tarjeta del blog
    tituloSeo: z.string().optional(),
    descripcion: z.string(),
    fecha: z.coerce.date(),
    categoria: z.string().default('Blog'),
    portada: image().optional(),
    portadaAlt: z.string().optional(),
    // Fotos de stock como portada, en monocromo azul (sustituyen a `portada` en la
    // web; `portada` sigue siendo la imagen para redes). Con varias, salen en franjas.
    portadaFotos: z.array(z.object({
      src: z.string().url(),        // dirección de la imagen en Pexels o Unsplash
      autor: z.string(),            // fotógrafo, para el crédito
      enlace: z.string().url(),     // página de la foto
      lugar: z.string(),            // qué ciudad o país sale
      fuente: z.string().default('Pexels'),
    })).optional(),
    lang: z.enum(['es', 'en']).default('es'),
    borrador: z.boolean().default(false),
  }),
});

// Servicios (nando-go.com/servicios/<nombre>/): un archivo .md por servicio en
// src/content/servicios/. Salen en la portada (sección SERVICES) en el orden de `orden`.
//   nombre: 'Reforma integral de pisos'      (el que sale en la portada)
//   nombreEn: 'Full renovations'             (rótulo en inglés, encima)
//   titulo: 'Reforma integral de pisos y casas en Madrid'   (título de la página)
//   tituloSeo: 'Reforma integral de pisos en Madrid · NANDO-GO'   (pestaña y Google, máx. 60)
//   descripcion: 'Resumen para Google (unos 150 caracteres)'
//   resumen: 'Una línea para la lista de servicios'
//   orden: 2
//   proyectos: ['house-in-bale']   (proyectos que salen debajo, por su dirección)
//   cta: 'Texto del botón de contacto'
const servicios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicios' }),
  schema: z.object({
    nombre: z.string(),
    nombreEn: z.string(),
    titulo: z.string(),
    tituloSeo: z.string(),
    descripcion: z.string(),
    resumen: z.string(),
    orden: z.number(),
    proyectos: z.array(z.string()).default([]),
    cta: z.string().default('Cuéntanos tu proyecto'),
  }),
});

// Zonas (nando-go.com/zonas/<nombre>/): una página por zona donde trabajamos fuera
// de Madrid capital, con su normativa. Mismos campos que un servicio, sin `orden`,
// y no salen en la portada: se enlazan desde /servicios/ y desde los servicios.
const zonas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/zonas' }),
  schema: z.object({
    nombre: z.string(),
    nombreEn: z.string(),
    titulo: z.string(),
    tituloSeo: z.string(),
    descripcion: z.string(),
    resumen: z.string(),
    proyectos: z.array(z.string()).default([]),
    cta: z.string().default('Cuéntanos tu proyecto'),
  }),
});

export const collections = { blog, servicios, zonas };
