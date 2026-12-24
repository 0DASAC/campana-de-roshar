import { expect, test } from 'vitest';
import { esquemaRasgo, manosNecesarias, rasgosActivos } from '../src/rasgos';

const base = { tipo: 'ADosManos', condicion: 'Siempre', valor: null, valorSecundario: null, valorExperto: null, orden: 0 };

test('aplica los rasgos según la pericia sin cambiar los valores de origen', () => {
  const rasgos = [
    esquemaRasgo.parse({ ...base, condicion: 'SoloSinPericia' }),
    esquemaRasgo.parse({ ...base, tipo: 'Indirecta', condicion: 'SoloConPericia' }),
    esquemaRasgo.parse({ ...base, tipo: 'Voluminosa', valor: 4, valorExperto: 3 }),
  ];
  expect(manosNecesarias(rasgos, false)).toBe(2);
  expect(manosNecesarias(rasgos, true)).toBe(1);
  expect(rasgosActivos(rasgos, true).map(r => r.tipo)).toEqual(['Indirecta', 'Voluminosa']);
  expect(rasgosActivos(rasgos, true)[1]?.valor).toBe(3);
  expect(rasgosActivos(rasgos, false)[1]?.valor).toBe(4);
});

test('valida los parámetros de cada rasgo', () => {
  expect(esquemaRasgo.safeParse({ ...base, valor: 2 }).success).toBe(false);
  expect(esquemaRasgo.safeParse({ ...base, tipo: 'Arrojadiza', valor: 40, valorSecundario: 10 }).success).toBe(false);
});
