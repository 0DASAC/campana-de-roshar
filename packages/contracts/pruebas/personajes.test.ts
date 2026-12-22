import { expect, it } from 'vitest';
import { edicionPersonaje } from '../src/personajes';

const datos = {
  nombre: 'Lira', nombreJugador: null, ascendencia: null, nivel: 1, caminos: [],
  fuerza: 1, velocidad: 1, intelecto: 1, voluntad: 1, discernimiento: 1, presencia: 1,
  saludActual: 0, concentracionActual: null, investiduraActual: null,
  habilidades: [{ id: 'saber', puntos: 1 }],
};

it('distingue entre omitir un máximo, vaciarlo y establecerlo en cero', () => {
  expect(edicionPersonaje.parse(datos)).not.toHaveProperty('saludMaxima');
  for (const saludMaxima of [null, 0]) {
    expect(edicionPersonaje.parse({ ...datos, saludMaxima }).saludMaxima).toBe(saludMaxima);
  }
});

it('rechaza habilidades duplicadas y dados incompletos', () => {
  expect(edicionPersonaje.safeParse({ ...datos, habilidades: [...datos.habilidades, ...datos.habilidades] }).success).toBe(false);
  expect(edicionPersonaje.safeParse({ ...datos, cantidadDadosRecuperacion: 2 }).success).toBe(false);
});
