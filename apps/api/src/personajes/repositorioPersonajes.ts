// Encapsula las consultas de personajes y el guardado transaccional de sus fichas.
import { getDatabase } from '@roshar/database';
import type { EdicionPersonaje, ResumenPersonaje } from '@roshar/contracts';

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

export function buscarPersonaje(id: string) {
  return getDatabase().personaje.findUnique({
    where: { id },
    omit: { creadoEn: true, actualizadoEn: true },
    include: { habilidades: true },
  });
}

export function leerCatalogo() {
  return getDatabase().habilidad.findMany({ orderBy: { id: 'asc' } });
}

export function sustituirFicha(id: string, { habilidades, ...datos }: EdicionPersonaje) {
  return getDatabase().$transaction(async tx => {
    const cambio = await tx.personaje.updateMany({ where: { id }, data: datos });
    if (!cambio.count) return false;
    await tx.habilidadPersonaje.deleteMany({ where: { personajeId: id } });
    if (habilidades.length) {
      await tx.habilidadPersonaje.createMany({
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
