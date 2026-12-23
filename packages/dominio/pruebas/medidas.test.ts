import { expect, it } from 'vitest';
import { convertirDistancia, convertirPeso } from '../src/medidas';

it('convierte sin redondear las medidas originales', () => {
  expect(convertirPeso(1, 'lb', 'kg')).toBe(0.45359237);
  expect(convertirDistancia(1, 'pies', 'm')).toBe(0.3048);
  expect(convertirPeso(convertirPeso(12.34, 'kg', 'lb'), 'lb', 'kg')).toBeCloseTo(12.34, 10);
});
