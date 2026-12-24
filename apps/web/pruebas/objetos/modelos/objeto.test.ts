import { expect, test } from 'vitest';
import datos from '../ejemplos.json';
import { esquemaCatalogo } from '@roshar/contracts';
import { caracteristicas, detalles, resumen } from '../../../src/objetos/modelos/objeto';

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

test('distingue el alcance del arma de los parámetros de sus rasgos', () => {
  expect(detalles(buscar('jabalina'))).toMatchObject({
    Alcance: 'Cuerpo a cuerpo', Rasgos: 'Arrojadiza [10/40 m]', 'Rasgos de experto': 'Indirecta',
  });
  expect(detalles(buscar('alabarda'))['Rasgos de experto']).toBe('Cuerpo a cuerpo [+1,5 m]');
  expect(detalles(buscar('arco-largo'), 'pies')['Alcance']).toBe('A distancia [147,6/590,6 pies]');
  expect(detalles(buscar('armadura-de-placas-y-malla'))).toMatchObject({
    Rasgos: 'Voluminosa [4]', 'Rasgos de experto': 'Voluminosa [3]',
  });
});
