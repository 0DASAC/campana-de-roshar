import { expect, it } from 'vitest';
import { listarCartasEvento } from '../../src/cartasEvento/servicioCartasEvento';

it('devuelve las cartas sembradas con los tres textos', async () => {
  if (!process.env.BASE_PRUEBAS || process.env.DATABASE_URL !== process.env.BASE_PRUEBAS) throw new Error('Se necesita la base temporal de pruebas.');
  const cartas = await listarCartasEvento();
  expect(cartas).toHaveLength(52);
  expect(cartas.filter(carta => carta.tipo === 'oportunidad')).toHaveLength(26);
  expect(cartas.find(carta => carta.titulo === 'La emoción')?.textos).toEqual({
    combate: expect.any(String), conversacion: expect.any(String), empresa: expect.any(String),
  });
});
