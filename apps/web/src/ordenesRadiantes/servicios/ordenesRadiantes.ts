// Consulta y valida el catálogo de órdenes radiantes antes de presentarlo.
import { ordenesRadiantesSchema } from '@roshar/contracts';
export async function cargarOrdenesRadiantes(signal: AbortSignal) {
  const respuesta = await fetch('/api/ordenes-radiantes', { signal });
  if (!respuesta.ok) throw new Error('No se pudieron cargar las órdenes radiantes.');
  return ordenesRadiantesSchema.parse(await respuesta.json());
}
