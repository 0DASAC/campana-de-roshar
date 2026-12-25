// Consulta y valida las cartas publicadas por la API.
import { esquemaCartasEvento } from '@roshar/contracts';

export async function cargarCartasEvento(signal: AbortSignal) {
  const respuesta = await fetch('/api/cartas-evento', { signal });
  if (!respuesta.ok) throw new Error('No se pudieron cargar las cartas.');
  return esquemaCartasEvento.parse(await respuesta.json());
}
