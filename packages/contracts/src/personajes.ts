// Define y valida las entradas y respuestas de personajes compartidas entre la web y la API.
import { z } from 'zod';
import { atributos, esquemaDados, medida, puntosHabilidad } from '@roshar/dominio';

export const entradaCrearPersonaje = z.object({ nombre: z.string().trim().min(1).max(120) });

const identidad = z.object({
  nombre: z.string(),
  nombreJugador: z.string().nullable(),
  nivel: z.int32(),
  ascendencia: z.string().nullable(),
  caminos: z.string().array(),
});

const recursos = z.object({
  saludActual: z.int32().nullable(),
  saludMaxima: z.int32().nullable(),
  concentracionActual: z.int32().nullable(),
  concentracionMaxima: z.int32().nullable(),
  investiduraActual: z.int32().nullable(),
  investiduraMaxima: z.int32().nullable(),
});

const defensas = z.object({
  defensaFisica: z.int32().nullable(),
  defensaCognitiva: z.int32().nullable(),
  defensaEspiritual: z.int32().nullable(),
  desvio: z.int32().nullable(),
});

const medidas = z.object({
  capacidadLevantamientoKg: medida.nullable(),
  movimientoMetros: medida.nullable(),
  alcanceSentidosMetros: medida.nullable(),
});

const recuperacion = z.object({
  cantidadDadosRecuperacion: esquemaDados.shape.cantidad.nullable(),
  carasDadoRecuperacion: esquemaDados.shape.caras.nullable(),
});

const asignacionHabilidad = z.object({
  id: z.string().min(1),
  puntos: puntosHabilidad,
});

const camposFicha = {
  ...identidad.shape,
  ...atributos.shape,
  ...recursos.shape,
  ...defensas.shape,
  ...medidas.shape,
  ...recuperacion.shape,
};

// Los clientes anteriores pueden omitir estos campos para conservar sus valores.
// null los vacía y cero sigue siendo un valor explícito.
const camposOpcionalesEdicion = {
  saludMaxima: true,
  concentracionMaxima: true,
  investiduraMaxima: true,
  defensaFisica: true,
  defensaCognitiva: true,
  defensaEspiritual: true,
  desvio: true,
  capacidadLevantamientoKg: true,
  movimientoMetros: true,
  alcanceSentidosMetros: true,
  cantidadDadosRecuperacion: true,
  carasDadoRecuperacion: true,
} as const;

function dadosCompletos({ cantidadDadosRecuperacion: cantidad, carasDadoRecuperacion: caras }: {
  cantidadDadosRecuperacion?: number | null;
  carasDadoRecuperacion?: number | null;
}) {
  return (cantidad === undefined && caras === undefined)
    || (cantidad === null && caras === null)
    || (cantidad != null && caras != null);
}

export const respuestaResumenPersonaje = identidad.omit({ caminos: true }).extend({ id: z.string() });
export const respuestaListaPersonajes = respuestaResumenPersonaje.array();

export const respuestaFichaPersonaje = z.object({
  ...camposFicha,
  id: z.string(),
  habilidades: asignacionHabilidad.extend({
    nombre: z.string(),
    atributo: atributos.keyof(),
  }).array(),
}).refine(dadosCompletos);

// La entrada admite puntos del personaje, nunca cambios en el catálogo.
export const entradaEditarPersonaje = z.object({
  ...camposFicha,
  ...entradaCrearPersonaje.shape,
  nivel: z.int32().positive(),
  nombreJugador: z.string().trim().min(1).max(120).nullable(),
  ascendencia: z.string().trim().min(1).max(120).nullable(),
  caminos: z.string().trim().min(1).max(120).array(),
  habilidades: asignacionHabilidad.array().refine(
    filas => new Set(filas.map(fila => fila.id)).size === filas.length,
  ),
}).partial(camposOpcionalesEdicion).refine(dadosCompletos);

export type ResumenPersonaje = z.infer<typeof respuestaResumenPersonaje>;
export type FichaPersonaje = z.infer<typeof respuestaFichaPersonaje>;
export type EdicionPersonaje = z.infer<typeof entradaEditarPersonaje>;
