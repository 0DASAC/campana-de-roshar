// Gestiona los personajes, valida sus habilidades y guarda las fichas con Prisma en una transacción.
import { getDatabase } from '@roshar/database';
import { respuestaFichaPersonaje, type EdicionPersonaje, type FichaPersonaje, type ResumenPersonaje } from '@roshar/contracts';

const resumen = { id: true, nombre: true, nombreJugador: true, ascendencia: true, nivel: true } as const;

export function listarPersonajes(): Promise<ResumenPersonaje[]> {
  return getDatabase().personaje.findMany({
    select: resumen,
    orderBy: [{ nombre: 'asc' }, { id: 'asc' }],
  });
}

export function crearPersonaje(nombre: string): Promise<ResumenPersonaje> {
  return getDatabase().personaje.create({ data: { nombre }, select: resumen });
}

function buscarPersonaje(id: string) {
  return getDatabase().personaje.findUnique({
    where: { id },
    omit: { creadoEn: true, actualizadoEn: true },
    include: { habilidades: true },
  });
}

function leerCatalogo() {
  return getDatabase().habilidad.findMany({ orderBy: { id: 'asc' } });
}

export function sustituirFicha(id: string, { habilidades, ...datos }: EdicionPersonaje) {
  return getDatabase().$transaction(async transaccion => {
    const cambio = await transaccion.personaje.updateMany({ where: { id }, data: datos });
    if (!cambio.count) return false;
    await transaccion.habilidadPersonaje.deleteMany({ where: { personajeId: id } });
    if (habilidades.length) {
      await transaccion.habilidadPersonaje.createMany({
        data: habilidades.map(fila => ({ personajeId: id, habilidadId: fila.id, puntos: fila.puntos })),
      });
    }
    return true;
  });
}

export async function eliminarPersonaje(id: string) {
  const resultado = await getDatabase().personaje.deleteMany({ where: { id } });
  return resultado.count > 0;
}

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
