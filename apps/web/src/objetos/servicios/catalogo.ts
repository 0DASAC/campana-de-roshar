// Carga el catálogo estático y resuelve las ilustraciones publicadas por Vite.
import rutaCatalogo from '../catalogo/objetos.json?url';
import { esquemaCatalogo } from '../modelos/objeto';

const ilustraciones = import.meta.glob<string>('../catalogo/ilustraciones/*.svg', {
  eager: true, query: '?url&no-inline', import: 'default',
});

export async function cargarCatalogo(signal: AbortSignal) {
  const respuesta = await fetch(rutaCatalogo, { signal });
  if (!respuesta.ok) throw new Error('No se pudo leer el catálogo.');
  return esquemaCatalogo.parse(await respuesta.json())
    .map(objeto => ({ ...objeto, imagen: ilustraciones['../catalogo/' + objeto.imagen] ?? '' }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es', { numeric: true }));
}
