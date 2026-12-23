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
    tipo: 'Fabrial', subtipo: 'Arma', cargas: 3, dadoDeDanio: { cantidad: 1, caras: 6 },
  });
  expect(objetos.find(o => o.id === 'armadura-esquirlada')).toMatchObject({ desvio: 5, cargas: 4 });
  expect(objetos.find(o => o.id === 'espada-larga')).toMatchObject({
    rasgos: ['A dos manos', 'Preparación rápida'], rasgosDeExperto: ['pierde el rasgo A dos manos'],
  });
  const armas = await getDatabase().arma.findMany({
    where: { manosNecesarias: 2, manosConPericia: 1 },
    select: { objetoId: true }, orderBy: { objetoId: 'asc' },
  });
  expect(armas.map(arma => arma.objetoId)).toEqual(['espada-larga', 'lanza-corta']);
  expect(objetos.find(o => o.id === 'mandoble')).toMatchObject({ manosNecesarias: 2, manosConPericia: 2 });
});
