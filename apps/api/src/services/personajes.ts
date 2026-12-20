import { getDatabase } from '@roshar/database';
import { fichaPersonaje, type EdicionPersonaje, type FichaPersonaje, type ResumenPersonaje } from '@roshar/contracts';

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

export async function obtenerFicha(id: string): Promise<FichaPersonaje | null> {
  const db = getDatabase();
  const personaje = await db.personaje.findUnique({
    where: { id },
    omit: { creadoEn: true, actualizadoEn: true },
    include: { habilidades: true },
  });
  if (!personaje) return null;

  const catalogo = await db.habilidad.findMany({ orderBy: { id: 'asc' } });
  const puntos = new Map(personaje.habilidades.map(fila => [fila.habilidadId, fila.puntos]));
  return fichaPersonaje.parse({
    ...personaje,
    habilidades: catalogo.map(habilidad => ({
      ...habilidad,
      puntos: puntos.get(habilidad.id) ?? 0,
    })),
  });
}

export async function guardarFicha(id: string, { habilidades, ...datos }: EdicionPersonaje) {
  const db = getDatabase();
  const catalogo = await db.habilidad.findMany({ select: { id: true } });
  const ids = new Set(catalogo.map(habilidad => habilidad.id));
  if (habilidades.length !== ids.size || habilidades.some(fila => !ids.has(fila.id))) {
    return 'catalogo_invalido';
  }

  return db.$transaction(async tx => {
    const cambio = await tx.personaje.updateMany({ where: { id }, data: datos });
    if (!cambio.count) return 'inexistente';
    await tx.habilidadPersonaje.deleteMany({ where: { personajeId: id } });
    const asignaciones = habilidades.filter(fila => fila.puntos > 0);
    if (asignaciones.length) {
      await tx.habilidadPersonaje.createMany({
        data: asignaciones.map(fila => ({ personajeId: id, habilidadId: fila.id, puntos: fila.puntos })),
      });
    }
    return 'guardado';
  });
}

export async function eliminarPersonaje(id: string) {
  const resultado = await getDatabase().personaje.deleteMany({ where: { id } });
  return resultado.count > 0;
}
