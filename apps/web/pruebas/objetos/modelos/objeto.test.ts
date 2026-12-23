import { expect, test } from 'vitest';
import datos from '../ejemplos.json';
import { esquemaCatalogo } from '@roshar/contracts';
import { caracteristicas, resumen } from '../../../src/objetos/modelos/objeto';

const objetos = esquemaCatalogo.parse(datos);
function buscar(id: string) {
  const objeto = objetos.find(actual => actual.id === id);
  if (!objeto) throw new Error('Falta ' + id);
  return objeto;
}

test('conserva los campos de objetos mixtos y el desvío cero', () => {
  expect(caracteristicas(buscar('dolorial-aumentador'))).toMatchObject({ 'Daño': '1d6 vital', Cargas: '3' });
  expect(resumen(buscar('armadura-esquirlada'))).toBe('Desvío 5 · Cargas 4');
  expect(resumen(buscar('uniforme'))).toBe('Desvío 0');
  expect(caracteristicas(buscar('hoja-esquirlada'))['Daño']).toBe('2d8 espiritual');
});
