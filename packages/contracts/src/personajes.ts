// Define y valida las entradas y respuestas de personajes compartidas entre la web y la API.
import { z } from 'zod';
import { atributos, esquemaDados, medida, puntosHabilidad } from '@roshar/dominio';

export const nuevoPersonaje = z.object({ nombre: z.string().trim().min(1).max(120) });
export const resumenPersonaje = z.object({
  id: z.string(),
  nombre: z.string(),
  nombreJugador: z.string().nullable(),
  nivel: z.int32(),
  ascendencia: z.string().nullable(),
});
export const listaPersonajes = resumenPersonaje.array();

const asignacion = z.object({
  id: z.string().min(1),
  puntos: puntosHabilidad,
});

const estadisticas = z.object({
  saludMaxima: z.int32().nullable(),
  concentracionMaxima: z.int32().nullable(),
  investiduraMaxima: z.int32().nullable(),
  defensaFisica: z.int32().nullable(),
  defensaCognitiva: z.int32().nullable(),
  defensaEspiritual: z.int32().nullable(),
  desvio: z.int32().nullable(),
  capacidadLevantamientoKg: medida.nullable(),
  movimientoMetros: medida.nullable(),
  alcanceSentidosMetros: medida.nullable(),
  cantidadDadosRecuperacion: esquemaDados.shape.cantidad.nullable(),
  carasDadoRecuperacion: esquemaDados.shape.caras.nullable(),
});

function dadosCompletos({ cantidadDadosRecuperacion: cantidad, carasDadoRecuperacion: caras }: {
  cantidadDadosRecuperacion?: number | null;
  carasDadoRecuperacion?: number | null;
}) {
  return (cantidad === undefined && caras === undefined)
    || (cantidad === null && caras === null)
    || (cantidad != null && caras != null);
}

const fichaBase = z.object({
  ...resumenPersonaje.shape,
  ...atributos.shape,
  ...estadisticas.shape,
  caminos: z.string().array(),
  saludActual: z.int32().nullable(),
  concentracionActual: z.int32().nullable(),
  investiduraActual: z.int32().nullable(),
  habilidades: asignacion.extend({
    nombre: z.string(),
    atributo: atributos.keyof(),
  }).array(),
});

export const fichaPersonaje = fichaBase.refine(dadosCompletos);

// La API admite únicamente los puntos del personaje, nunca cambios en el catálogo.
export const edicionPersonaje = fichaBase.omit({ id: true }).extend({
  // Las fichas abiertas antes de la migración conservan los valores que omitan.
  ...estadisticas.partial().shape,
  ...nuevoPersonaje.shape,
  nivel: z.int32().positive(),
  nombreJugador: z.string().trim().min(1).max(120).nullable(),
  ascendencia: z.string().trim().min(1).max(120).nullable(),
  caminos: z.string().trim().min(1).max(120).array(),
  habilidades: asignacion.array().refine(
    filas => new Set(filas.map(fila => fila.id)).size === filas.length,
  ),
}).refine(dadosCompletos);

export type ResumenPersonaje = z.infer<typeof resumenPersonaje>;
export type FichaPersonaje = z.infer<typeof fichaPersonaje>;
export type EdicionPersonaje = z.infer<typeof edicionPersonaje>;
