import { expect, test } from 'vitest';
import datos from '../../../src/objetos/catalogo/objetos.json';
import { esquemaCatalogo, esquemaObjeto, propiedades, resumen } from '../../../src/objetos/modelos/objeto';

const objetos = esquemaCatalogo.parse(datos);
function buscar(id: string) {
  const objeto = objetos.find(actual => actual.id === id);
  if (!objeto) throw new Error('Falta ' + id);
  return objeto;
}

test('conserva los campos de objetos mixtos y el desvío cero', () => {
  expect(propiedades(buscar('dolorial-aumentador'))).toMatchObject({ 'Daño': '1d6 vital', Cargas: '3' });
  expect(resumen(buscar('armadura-esquirlada'))).toBe('Desvío 5 · Cargas 4');
  expect(resumen(buscar('uniforme'))).toBe('Desvío 0');
  expect(propiedades(buscar('hoja-esquirlada'))['Daño']).toBe('2d8 espiritual');
});

test('rechaza identificadores repetidos y campos incompatibles o incompletos', () => {
  expect(esquemaCatalogo.safeParse([...datos, datos[0]]).success).toBe(false);
  for (const objeto of [
    { ...buscar('uniforme'), desvio: -1 },
    { ...buscar('dolorial-aumentador'), alcance: undefined },
    { ...buscar('escudo'), dadoDeDanio: { cantidad: 1, caras: 7 } },
    { ...buscar('libro'), cargas: 4 },
  ]) expect(esquemaObjeto.safeParse(objeto).success).toBe(false);
});
