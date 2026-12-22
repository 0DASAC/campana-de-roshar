// Define los atributos, los límites de puntos y el cálculo del total de una habilidad.
import { z } from 'zod';

export const atributos = z.object({
  fuerza: z.int32(),
  velocidad: z.int32(),
  intelecto: z.int32(),
  voluntad: z.int32(),
  discernimiento: z.int32(),
  presencia: z.int32(),
});
export type Atributo = keyof z.infer<typeof atributos>;

export const maximoPuntosHabilidad = 5;
export const puntosHabilidad = z.int().min(0).max(maximoPuntosHabilidad);

export function calcularHabilidad(atributoBase: number, puntos: number) {
  return atributoBase + puntos;
}
