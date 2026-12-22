import { expect, it } from 'vitest';
import { calcularHabilidad, puntosHabilidad } from '../src/habilidades';

it('suma los puntos al atributo y limita la asignación a enteros de cero a cinco', () => {
  expect(calcularHabilidad(3, 2)).toBe(5);
  for (const puntos of [0, 5]) expect(puntosHabilidad.parse(puntos)).toBe(puntos);
  for (const puntos of [-1, 1.5, 6]) expect(puntosHabilidad.safeParse(puntos).success).toBe(false);
});
