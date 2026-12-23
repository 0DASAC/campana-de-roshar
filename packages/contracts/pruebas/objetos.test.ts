import { expect, test } from 'vitest';
import { esquemaCatalogo, esquemaObjeto } from '../src/objetos';

const arma = {
  id: 'prueba', nombre: 'Prueba', imagen: 'ilustraciones/prueba.svg',
  tipo: 'Arma', habilidad: 'Armamento ligero', dadoDeDanio: { cantidad: 1, caras: 6 },
  tipoDeDanio: 'golpe', alcance: 'cuerpo a cuerpo', manosNecesarias: 2, manosConPericia: 1,
  rasgos: ['A dos manos'], rasgosDeExperto: ['pierde el rasgo A dos manos'],
};

test('valida las variantes y rechaza identificadores repetidos o datos de combate inválidos', () => {
  expect(esquemaObjeto.parse(arma)).toEqual(arma);
  expect(esquemaCatalogo.safeParse([arma, arma]).success).toBe(false);
  for (const cambio of [
    { tipo: 'Armadura', desvio: -1 }, { alcance: undefined }, { manosNecesarias: 0 },
    { manosConPericia: 3 }, { dadoDeDanio: { cantidad: 1, caras: 7 } }, { cargas: 4 },
  ]) expect(esquemaObjeto.safeParse({ ...arma, ...cambio }).success).toBe(false);
});
