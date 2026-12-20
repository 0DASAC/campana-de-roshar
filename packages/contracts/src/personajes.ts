import { z } from 'zod';

export const nuevoPersonaje = z.object({ nombre: z.string().trim().min(1).max(120) });
export const resumenPersonaje = z.object({
  id: z.string(),
  nombre: z.string(),
  nombreJugador: z.string().nullable(),
  nivel: z.int32(),
  ascendencia: z.string().nullable(),
});
export const listaPersonajes = resumenPersonaje.array();

const atributos = z.object({
  fuerza: z.int32(),
  velocidad: z.int32(),
  intelecto: z.int32(),
  voluntad: z.int32(),
  discernimiento: z.int32(),
  presencia: z.int32(),
});

const asignacion = z.object({
  id: z.string().min(1),
  puntos: z.int().min(0).max(5),
});

export const fichaPersonaje = z.object({
  ...resumenPersonaje.shape,
  ...atributos.shape,
  caminos: z.string().array(),
  saludActual: z.int32().nullable(),
  concentracionActual: z.int32().nullable(),
  investiduraActual: z.int32().nullable(),
  habilidades: asignacion.extend({
    nombre: z.string(),
    atributo: atributos.keyof(),
  }).array(),
});

// La API admite únicamente los puntos del personaje, nunca cambios en el catálogo.
export const edicionPersonaje = fichaPersonaje.omit({ id: true }).extend({
  ...nuevoPersonaje.shape,
  nivel: z.int32().positive(),
  nombreJugador: z.string().trim().min(1).max(120).nullable(),
  ascendencia: z.string().trim().min(1).max(120).nullable(),
  caminos: z.string().trim().min(1).max(120).array(),
  habilidades: asignacion.array().refine(
    filas => new Set(filas.map(fila => fila.id)).size === filas.length,
  ),
});

export type ResumenPersonaje = z.infer<typeof resumenPersonaje>;
export type FichaPersonaje = z.infer<typeof fichaPersonaje>;
export type EdicionPersonaje = z.infer<typeof edicionPersonaje>;
export type Atributo = keyof z.infer<typeof atributos>;
