// Gestiona los personajes, valida sus habilidades y guarda las fichas con Prisma en una transacción.
import { getDatabase } from '@roshar/database';
import { respuestaFichaPersonaje, type EdicionPersonaje, type FichaPersonaje, type ResumenPersonaje } from '@roshar/contracts';

const resumen = { id: true, nombre: true, usuario: { select: { nombre: true } }, ascendencia: true, nivel: true } as const;

export async function listarPersonajes(usuarioId: string, enInicio = false): Promise<ResumenPersonaje[]> {
  const personajes = await getDatabase().personaje.findMany({
    where: { usuarioId },
    select: resumen,
    ...(enInicio ? { take: 5 } : {}),
    orderBy: [{ nombre: 'asc' }, { id: 'asc' }],
  });
  return personajes.map(({ usuario, ...datos }) => ({ ...datos, nombreJugador: usuario!.nombre }));
}

export async function crearPersonaje(usuarioId: string, nombre: string): Promise<ResumenPersonaje> {
  const { usuario, ...datos } = await getDatabase().personaje.create({ data: { nombre, usuarioId }, select: resumen });
  return { ...datos, nombreJugador: usuario!.nombre };
}

function buscarPersonaje(usuarioId: string, id: string) {
  return getDatabase().personaje.findUnique({
    where: { id, usuarioId },
    omit: { creadoEn: true, actualizadoEn: true },
    include: { habilidades: true, usuario: resumen.usuario },
  });
}

function leerCatalogo() {
  return getDatabase().habilidad.findMany({ orderBy: { id: 'asc' } });
}

export function sustituirFicha(usuarioId: string, id: string, { habilidades, ...datos }: EdicionPersonaje) {
  return getDatabase().$transaction(async transaccion => {
    const cambio = await transaccion.personaje.updateMany({ where: { id, usuarioId }, data: datos });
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

export async function eliminarPersonaje(usuarioId: string, id: string) {
  const resultado = await getDatabase().personaje.deleteMany({ where: { id, usuarioId } });
  return resultado.count > 0;
}

export async function obtenerFicha(usuarioId: string, id: string): Promise<FichaPersonaje | null> {
  const personaje = await buscarPersonaje(usuarioId, id);
  if (!personaje) return null;
  const catalogo = await leerCatalogo();
  const puntos = new Map(personaje.habilidades.map(fila => [fila.habilidadId, fila.puntos]));
  return respuestaFichaPersonaje.parse({
    ...personaje,
    nombreJugador: personaje.usuario!.nombre,
    habilidades: catalogo.map(habilidad => ({
      ...habilidad,
      puntos: puntos.get(habilidad.id) ?? 0,
    })),
  });
}

export async function guardarFicha(usuarioId: string, id: string, datos: EdicionPersonaje) {
  const catalogo = await leerCatalogo();
  // El contrato ya garantiza que los identificadores de la edición son únicos.
  const ids = new Set(catalogo.map(habilidad => habilidad.id));
  if (datos.habilidades.length !== ids.size || datos.habilidades.some(fila => !ids.has(fila.id))) {
    return 'catalogo_invalido';
  }
  const habilidades = datos.habilidades.filter(fila => fila.puntos > 0);
  return await sustituirFicha(usuarioId, id, { ...datos, habilidades }) ? 'guardado' : 'inexistente';
}
