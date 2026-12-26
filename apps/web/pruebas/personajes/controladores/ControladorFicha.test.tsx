// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import type { FichaPersonaje } from '@roshar/contracts';
import { Rutas } from '../../../src/rutas/Rutas';
vi.mock('../../../src/autenticacion/cliente', () => ({ cliente: { useSession: () => ({ data: { user: { id: 'sol' } } }) } }));

const ficha: FichaPersonaje = {
  id: 'lira', nombre: 'Lira', nivel: 1, nombreJugador: null, ascendencia: null, caminos: ['Erudito, médico'],
  fuerza: 1, velocidad: 1, intelecto: 1, voluntad: 1, discernimiento: 1, presencia: 1,
  saludActual: 0, saludMaxima: 10, concentracionActual: null, concentracionMaxima: null,
  investiduraActual: null, investiduraMaxima: null, desvio: null,
  defensaFisica: null, defensaCognitiva: null, defensaEspiritual: null,
  capacidadLevantamientoKg: 12.345, movimientoMetros: null, alcanceSentidosMetros: null,
  cantidadDadosRecuperacion: null, carasDadoRecuperacion: null,
  habilidades: [{ id: 'saber', nombre: 'Saber', atributo: 'intelecto', puntos: 1 }],
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  localStorage.clear();
});

async function editar() {
  const solicitar = vi.fn<typeof fetch>().mockResolvedValueOnce(Response.json(ficha));
  vi.stubGlobal('fetch', solicitar);
  render(<MemoryRouter initialEntries={['/?personaje=lira']}><Rutas /></MemoryRouter>);
  fireEvent.click(await screen.findByText('Editar ficha'));
  expect(solicitar).toHaveBeenCalledWith('/api/personajes/lira', expect.anything());
  return solicitar;
}

function escribir(etiqueta: string, value: string) {
  fireEvent.change(screen.getByLabelText(etiqueta), { target: { value } });
}

it('cancela el borrador de la ficha y las unidades sin guardar', async () => {
  const solicitar = await editar();
  escribir('Nombre del personaje', 'Otro nombre');
  escribir('Unidad de movimiento', 'pies');
  fireEvent.click(screen.getByText('Cancelar'));
  expect(screen.getByText('Lira')).toBeDefined();
  expect(screen.getByLabelText<HTMLSelectElement>('Unidad de movimiento').value).toBe('m');
  expect(localStorage.getItem('roshar.unidades')).toBeNull();
  expect(solicitar).toHaveBeenCalledTimes(1);
});

it('conserva las comas, los ceros y la precisión al guardar y envía solo puntos del catálogo', async () => {
  const solicitar = await editar();
  solicitar.mockResolvedValueOnce(new Response(null, { status: 204 }));
  escribir('Unidad de capacidad de levantamiento', 'lb');
  escribir('Salud máxima', '');
  escribir('Defensa física', '0');
  fireEvent.click(screen.getByLabelText('Saber, asignar 2 puntos'));
  expect(screen.getByText('+3')).toBeDefined();
  fireEvent.click(screen.getByText('Guardar'));
  await screen.findByText('Editar ficha');
  const [, opciones] = solicitar.mock.calls[1]!;
  const datos = JSON.parse(String(opciones?.body));
  expect(opciones?.method).toBe('PUT');
  expect(datos).toMatchObject({
    caminos: ['Erudito, médico'], saludActual: 0, saludMaxima: null, defensaFisica: 0,
    capacidadLevantamientoKg: 12.345,
  });
  expect(datos.habilidades).toEqual([{ id: 'saber', puntos: 2 }]);
  expect(datos).not.toHaveProperty('id');
  expect(datos).not.toHaveProperty('nombreJugador');
  expect(JSON.parse(localStorage.getItem('roshar.unidades')!).levantamiento).toBe('lb');
});

it('mantiene el borrador al fallar el guardado y permite reintentar', async () => {
  const solicitar = await editar();
  solicitar.mockResolvedValueOnce(Response.json({ mensaje: 'Fallo temporal' }, { status: 503 }))
    .mockResolvedValueOnce(new Response(null, { status: 204 }));
  escribir('Nombre del personaje', 'Lira nueva');
  fireEvent.click(screen.getByText('Guardar'));
  await screen.findByText('Fallo temporal');
  expect(screen.getByDisplayValue('Lira nueva')).toBeDefined();
  await waitFor(() => expect(screen.getByText('Guardar')).toBeDefined());
  fireEvent.click(screen.getByText('Guardar'));
  await screen.findByText('Lira nueva');
});

it('rechaza un nombre compuesto solo por espacios sin enviar la edición', async () => {
  const solicitar = await editar();
  escribir('Nombre del personaje', '   ');
  fireEvent.click(screen.getByText('Guardar'));
  await screen.findByText('Escribe el nombre del personaje.');
  expect(solicitar).toHaveBeenCalledTimes(1);
});
