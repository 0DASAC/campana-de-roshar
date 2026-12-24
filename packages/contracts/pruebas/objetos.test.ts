import { expect, test } from 'vitest';
import { esquemaCatalogo, esquemaObjeto } from '../src/objetos';

const objeto = {
  id: 'prueba', nombre: 'Prueba', imagen: 'ilustraciones/prueba.svg',
  categoria: 'Arma', subcategoria: null, descripcion: null,
  ilustradorOriginal: null, derechosOriginales: null,
  marcos: null, cargasMaximas: null, usosMaximos: null, armadura: null,
  arma: {
    habilidad: 'Armamento ligero', cantidadDados: 1, carasDado: 6, tipoDeDanio: 'Golpe',
    alcance: 'CuerpoACuerpo', alcanceMetros: null, alcanceMaximoMetros: null, pericia: null,
  },
  rasgos: [], habilidades: [],
};

test('rechaza identificadores repetidos y datos de combate inválidos', () => {
  expect(esquemaObjeto.parse(objeto)).toEqual(objeto);
  expect(esquemaCatalogo.safeParse([objeto, objeto]).success).toBe(false);
  for (const cambio of [
    { alcance: 'Distancia' }, { alcanceMaximoMetros: 3 }, { carasDado: 7 }, { tipoDeDanio: 'Otro' },
  ]) expect(esquemaObjeto.safeParse({ ...objeto, arma: { ...objeto.arma, ...cambio } }).success).toBe(false);
});
