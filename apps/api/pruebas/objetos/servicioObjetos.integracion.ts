import { expect, it } from 'vitest';
import { getDatabase } from '@roshar/database';
import { listarObjetos } from '../../src/objetos/servicioObjetos';

it('recupera las 52 cartas con sus propiedades y permite consultar las manos por pericia', async () => {
  if (!process.env.BASE_PRUEBAS || process.env.DATABASE_URL !== process.env.BASE_PRUEBAS) {
    throw new Error('Se necesita la base temporal de pruebas.');
  }
  const objetos = await listarObjetos();
  expect(objetos).toHaveLength(52);
  expect(objetos.find(o => o.id === 'dolorial-aumentador')).toMatchObject({
    categoria: 'Fabrial', subcategoria: 'Arma', cargasMaximas: 3, arma: { cantidadDados: 1, carasDado: 6 },
  });
  const armadura = objetos.find(o => o.id === 'armadura-esquirlada');
  expect(armadura).toMatchObject({ armadura: { desvio: 5 }, cargasMaximas: 4 });
  expect(armadura?.habilidades.map(h => h.nombre)).toEqual([
    'Cargas (4 cargas)', 'Rompible', 'Recarga', 'Atributos mejorados', 'Protección de capacidad investida',
  ]);
  const armas = await getDatabase().rasgoObjeto.findMany({
    where: { tipo: 'ADosManos', condicion: 'SoloSinPericia' },
    select: { objetoId: true }, orderBy: { objetoId: 'asc' },
  });
  expect(armas.map(arma => arma.objetoId)).toEqual(['espada-larga', 'lanza-corta']);
});
