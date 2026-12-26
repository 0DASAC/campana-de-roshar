// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { act, cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import type { Camino } from '@roshar/contracts';
import { ControladorCaminos } from '../../../src/caminos/controladores/ControladorCaminos';

const cargar = vi.hoisted(() => vi.fn());
vi.mock('../../../src/caminos/servicios/caminos', () => ({ cargarCaminos: cargar }));
beforeEach(() => {
  cargar.mockReset();
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
function montar(ruta = '/caminos') {
  return render(<MemoryRouter initialEntries={[ruta]}><Routes>
    <Route path="/caminos" element={<ControladorCaminos />} />
    <Route path="/caminos/:id" element={<ControladorCaminos />} />
  </Routes></MemoryRouter>);
}

test('muestra la carga y después los caminos confirmados', async () => {
  let resolver!: (datos: Camino[]) => void;
  cargar.mockImplementation(() => new Promise<Camino[]>(res => { resolver = res; }));
  montar();
  expect(screen.getByText('Cargando caminos…')).toBeTruthy();
  await act(async () => resolver([{ id: 'agente', nombre: 'Agente', tipo: 'camino', imagen: '/caminos/agente.png', icono: null, especialidades: [], talentos: [] }]));
  expect(screen.getByText('Agente')).toBeTruthy();
});
test('informa de un fallo al consultar los caminos', async () => {
  cargar.mockRejectedValue(new Error('Sin conexión'));
  montar();
  expect(await screen.findByText('No se pudieron cargar los caminos.')).toBeTruthy();
});
test('cancela la consulta y descarta una respuesta tardía al salir', async () => {
  let resolver!: (datos: Camino[]) => void;
  cargar.mockImplementation(() => new Promise<Camino[]>(res => { resolver = res; }));
  const vista = montar();
  const signal = cargar.mock.calls[0]![0] as AbortSignal;
  vista.unmount();
  expect(signal.aborted).toBe(true);
  await act(async () => resolver([]));
  expect(screen.queryByText('Agente')).toBeNull();
});

test('distingue un catálogo vacío de un camino inexistente', async () => {
  cargar.mockResolvedValue([]);
  const vista = montar();
  expect(await screen.findByText('El catálogo está vacío.')).toBeTruthy();
  vista.unmount();
  montar('/caminos/inexistente');
  expect(await screen.findByText('No se encontró el camino.')).toBeTruthy();
});
