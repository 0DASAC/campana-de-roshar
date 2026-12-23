import { expect, it } from 'vitest';
import { entradaEditarPersonaje, respuestaFichaPersonaje, entradaCrearPersonaje } from '../src/personajes';

const datos = {
  nombre: 'Lira', nombreJugador: null, ascendencia: null, nivel: 1, caminos: [],
  fuerza: 1, velocidad: 1, intelecto: 1, voluntad: 1, discernimiento: 1, presencia: 1,
  saludActual: 0, concentracionActual: null, investiduraActual: null,
  habilidades: [{ id: 'saber', puntos: 1 }],
};

it('distingue entre omitir un máximo, vaciarlo y establecerlo en cero', () => {
  expect(entradaEditarPersonaje.parse(datos)).not.toHaveProperty('saludMaxima');
  for (const saludMaxima of [null, 0]) {
    expect(entradaEditarPersonaje.parse({ ...datos, saludMaxima }).saludMaxima).toBe(saludMaxima);
  }
});

it('rechaza habilidades duplicadas y dados incompletos', () => {
  expect(entradaEditarPersonaje.safeParse({ ...datos, habilidades: [...datos.habilidades, ...datos.habilidades] }).success).toBe(false);
  expect(entradaEditarPersonaje.safeParse({ ...datos, cantidadDadosRecuperacion: 2 }).success).toBe(false);
});


it('exige los recursos actuales aunque los máximos puedan omitirse en la edición', () => {
  for (const campo of ['saludActual', 'concentracionActual', 'investiduraActual'] as const) {
    const incompletos: Record<string, unknown> = { ...datos };
    delete incompletos[campo];
    expect(entradaEditarPersonaje.safeParse(incompletos).success).toBe(false);
    for (const valor of [null, 0]) {
      expect(entradaEditarPersonaje.parse({ ...datos, [campo]: valor })[campo]).toBe(valor);
    }
  }
});

it('exige una ficha completa en la respuesta y conserva las reglas distintas de entrada', () => {
  const ficha = {
    ...datos, id: 'lira', saludMaxima: null, concentracionMaxima: null, investiduraMaxima: null,
    defensaFisica: null, defensaCognitiva: null, defensaEspiritual: null, desvio: null,
    capacidadLevantamientoKg: null, movimientoMetros: null, alcanceSentidosMetros: null,
    cantidadDadosRecuperacion: null, carasDadoRecuperacion: null,
    habilidades: [{ id: 'saber', puntos: 1, nombre: 'Saber', atributo: 'intelecto' }],
  };
  expect(respuestaFichaPersonaje.safeParse(ficha).success).toBe(true);
  expect(respuestaFichaPersonaje.safeParse({ ...ficha, saludMaxima: undefined }).success).toBe(false);
  expect(respuestaFichaPersonaje.safeParse({ ...ficha, habilidades: datos.habilidades }).success).toBe(false);
  expect(entradaEditarPersonaje.parse(ficha).habilidades).toEqual(datos.habilidades);
  expect(entradaCrearPersonaje.parse({ nombre: '  Lira  ' })).toEqual({ nombre: 'Lira' });
  expect(entradaCrearPersonaje.safeParse({ nombre: ' ' }).success).toBe(false);
});
