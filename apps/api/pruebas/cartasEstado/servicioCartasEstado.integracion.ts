import { expect, it } from 'vitest';
import { listarCartasEstado } from '../../src/cartasEstado/servicioCartasEstado';
it('devuelve los catorce estados con sus textos', async () => {
  if (!process.env.BASE_PRUEBAS || process.env.DATABASE_URL !== process.env.BASE_PRUEBAS) throw new Error('Se necesita la base temporal de pruebas.');
  const cartas = (await listarCartasEstado()).filter(carta => carta.id !== 'ajena');
  expect(cartas).toHaveLength(14);
  expect(cartas.filter(carta => carta.tipo === 'ventaja')).toHaveLength(4);
  expect(cartas.find(carta => carta.nombre === 'Mejorado')?.texto).toContain('♦');
});
