// Consulta los caminos y sus árboles de talentos en la API.
import type { Talento } from '../../talentos/GrafoEspecialidad';

export type Camino = {
  id: string;
  nombre: string;
  imagen: string;
  icono: string | null;
  especialidades: { id: string; nombre: string }[];
  talentos: Talento[];
};

export async function cargarCaminos(signal: AbortSignal): Promise<Camino[]> {
  const respuesta = await fetch('/api/caminos', { signal });
  if (!respuesta.ok) throw new Error('No se pudieron cargar los caminos.');
  return respuesta.json() as Promise<Camino[]>;
}
