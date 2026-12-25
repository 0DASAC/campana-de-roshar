// Consulta y valida el catálogo de estados de la API.
import { esquemaCartasEstado } from '@roshar/contracts';
export async function cargarCartasEstado(signal: AbortSignal) {
  const respuesta = await fetch('/api/cartas-estado', { signal });
  if (!respuesta.ok) throw new Error('No se pudieron cargar los estados.');
  return esquemaCartasEstado.parse(await respuesta.json());
}
