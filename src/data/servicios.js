// Servicios del estudio (src/content/servicios/*.md), en el orden de la portada.
import { getCollection } from 'astro:content';

export async function listaServicios() {
  const todos = await getCollection('servicios');
  return todos.sort((a, b) => a.data.orden - b.data.orden);
}
