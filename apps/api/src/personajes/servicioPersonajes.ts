// Completa las fichas con el catálogo de habilidades y valida las asignaciones antes de guardarlas.
import { respuestaFichaPersonaje, type EdicionPersonaje, type FichaPersonaje } from '@roshar/contracts';
import { buscarPersonaje, leerCatalogo, sustituirFicha } from './repositorioPersonajes';

export { crearPersonaje, listarPersonajes, eliminarPersonaje } from './repositorioPersonajes';

export async function obtenerFicha(id: string): Promise<FichaPersonaje | null> {
  const personaje = await buscarPersonaje(id);
  if (!personaje) return null;
  const catalogo = await leerCatalogo();
  const puntos = new Map(personaje.habilidades.map(fila => [fila.habilidadId, fila.puntos]));
  return respuestaFichaPersonaje.parse({
    ...personaje,
    habilidades: catalogo.map(habilidad => ({
      ...habilidad,
      puntos: puntos.get(habilidad.id) ?? 0,
    })),
  });
}

export async function guardarFicha(id: string, datos: EdicionPersonaje) {
  const catalogo = await leerCatalogo();
  // El contrato ya garantiza que los identificadores de la edición son únicos.
  const ids = new Set(catalogo.map(habilidad => habilidad.id));
  if (datos.habilidades.length !== ids.size || datos.habilidades.some(fila => !ids.has(fila.id))) {
    return 'catalogo_invalido';
  }
  const habilidades = datos.habilidades.filter(fila => fila.puntos > 0);
  return await sustituirFicha(id, { ...datos, habilidades }) ? 'guardado' : 'inexistente';
}
