// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import type { OrdenRadiante } from '@roshar/contracts';
import { ControladorOrdenesRadiantes } from '../../../src/ordenesRadiantes/controladores/ControladorOrdenesRadiantes';

const cargar = vi.hoisted(() => vi.fn());
vi.mock('../../../src/ordenesRadiantes/servicios/ordenesRadiantes', () => ({ cargarOrdenesRadiantes: cargar }));
const orden: OrdenRadiante = {
  id: 'corredor_del_viento', nombre: 'Corredor del Viento', tipo: 'ordenRadiante', imagen: '/ordenes-radiantes/corredor_del_viento.png', icono: '/ordenes-radiantes/iconos/corredor_del_viento.svg',
  especialidades: [{ id: 'vinculo', nombre: 'Vínculo con honorspren', orden: 0 }],
  talentos: [
    { id: 'principal', nombre: 'Primer Ideal', texto: 'Obtienes valor de Investidura.', tipoAccion: 'Activación especial', prerrequisito: 'nivel 2 o más', especialidadId: null, fila: null, columna: null, conexionesA: [{ talentoAId: 'principal', talentoBId: 'segundo' }], conexionesB: [] },
    { id: 'segundo', nombre: 'Segundo Ideal', texto: 'Quedas Empoderado.', tipoAccion: 'Activación especial', prerrequisito: 'pronunciar el Primer Ideal', especialidadId: 'vinculo', fila: 1, columna: 1, conexionesA: [{ talentoAId: 'segundo', talentoBId: 'tercero' }], conexionesB: [{ talentoAId: 'principal', talentoBId: 'segundo' }] },
    { id: 'tercero', nombre: 'Tercer Ideal', texto: 'Manifiestas una hoja esquirlada.', tipoAccion: 'Activación especial', prerrequisito: null, especialidadId: 'vinculo', fila: 2, columna: 1, conexionesA: [], conexionesB: [{ talentoAId: 'segundo', talentoBId: 'tercero' }] },
  ],
};
function montar(ruta: string) {
  return render(<MemoryRouter initialEntries={[ruta]}><Routes>
    <Route path="/ordenes" element={<ControladorOrdenesRadiantes />} />
    <Route path="/ordenes/:id" element={<ControladorOrdenesRadiantes />} />
  </Routes></MemoryRouter>);
}
beforeEach(() => {
  cargar.mockReset();
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); document.body.style.removeProperty('--imagen-banner'); });

test('enlaza cada orden con su detalle', async () => {
  cargar.mockResolvedValue([orden]);
  montar('/ordenes');
  expect((await screen.findByRole('link', { name: orden.nombre })).getAttribute('href')).toBe('/enciclopedia/ordenes-radiantes/corredor_del_viento');
});
test('muestra los ideales, prerrequisitos, especialidades y conexiones y restaura el banner al salir', async () => {
  cargar.mockResolvedValue([orden]);
  document.body.style.setProperty('--imagen-banner', 'url(anterior.png)');
  const vista = montar('/ordenes/corredor_del_viento');
  await screen.findByRole('heading', { name: orden.nombre });
  expect(screen.getByText('Obtienes valor de Investidura.')).toBeTruthy();
  expect(screen.getByText('Prerrequisito: nivel 2 o más')).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Vínculo con honorspren' })).toBeTruthy();
  expect(screen.getByText('Conectado con: Tercer Ideal, Primer Ideal')).toBeTruthy();
  expect(screen.getAllByText('Conectado con: Segundo Ideal')).toHaveLength(2);
  expect(document.querySelectorAll('svg path')).toHaveLength(3);
  expect(document.body.style.getPropertyValue('--imagen-banner')).toContain(orden.imagen);
  vista.unmount();
  expect(document.body.style.getPropertyValue('--imagen-banner')).toBe('url(anterior.png)');
});
test('informa de una orden inexistente y de un fallo de carga', async () => {
  cargar.mockResolvedValue([]);
  const vista = montar('/ordenes/inexistente');
  expect(await screen.findByText('No se encontró la orden radiante.')).toBeTruthy();
  vista.unmount();
  cargar.mockRejectedValue(new Error('Sin conexión'));
  montar('/ordenes/inexistente');
  expect(await screen.findByText('No se pudo cargar la orden radiante.')).toBeTruthy();
});
test('cancela la petición pendiente al salir', async () => {
  cargar.mockImplementation(() => new Promise(() => {}));
  const vista = montar('/ordenes');
  await waitFor(() => expect(cargar).toHaveBeenCalledOnce());
  const signal = cargar.mock.calls[0]![0] as AbortSignal;
  vista.unmount();
  expect(signal.aborted).toBe(true);
});
