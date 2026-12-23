// Consulta las cartas en la API y resuelve sus ilustraciones en la web.
import { esquemaCatalogo } from '@roshar/contracts';

const ilustraciones = import.meta.glob<string>('../catalogo/ilustraciones/*.svg', {
  eager: true, query: '?url&no-inline', import: 'default',
});

export async function cargarCatalogo(signal: AbortSignal) {
  const respuesta = await fetch('/api/objetos', { signal });
  if (!respuesta.ok) throw new Error('No se pudo leer el catálogo.');
  return esquemaCatalogo.parse(await respuesta.json())
    .map(objeto => ({ ...objeto, imagen: ilustraciones['../catalogo/' + objeto.imagen] ?? '' }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es', { numeric: true }));
}
