// Consulta y valida el catálogo de caminos heroicos antes de presentarlo.
import { caminosSchema } from '@roshar/contracts';

export async function cargarCaminos(signal: AbortSignal) {
  const respuesta = await fetch('/api/caminos', { signal });
  if (!respuesta.ok) throw new Error('No se pudieron cargar los caminos.');
  return caminosSchema.parse(await respuesta.json());
}
