// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { VistaCartasEvento } from '../../../src/cartasEvento/vistas/VistaCartasEvento';

afterEach(cleanup);
test('muestra los tres textos de la carta seleccionada y permite cambiar de tipo', () => {
  const cambiarTipo = vi.fn();
  render(<MemoryRouter><VistaCartasEvento cartas={[{ id: 'una', tipo: 'complicacion', titulo: 'Carta', textos: {
    combate: 'Texto de combate', conversacion: 'Texto de conversación', empresa: 'Texto de empresa',
  } }]} error={false} tipo="complicacion" id="una" alCambiarTipo={cambiarTipo} alSeleccionar={vi.fn()} alReintentar={vi.fn()} /></MemoryRouter>);
  expect(screen.getByRole('table', { name: 'Catálogo de cartas' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Carta' }).getAttribute('aria-expanded')).toBe('true');
  expect(screen.getByText('Texto de combate')).toBeTruthy();
  expect(screen.getByText('Texto de conversación')).toBeTruthy();
  expect(screen.getByText('Texto de empresa')).toBeTruthy();
  fireEvent.change(screen.getByLabelText('Tipo de carta'), { target: { value: 'oportunidad' } });
  expect(cambiarTipo).toHaveBeenCalledWith('oportunidad');
});
test('ofrece reintentar si falla la carga', () => {
  const reintentar = vi.fn();
  render(<MemoryRouter><VistaCartasEvento cartas={null} error tipo="complicacion" id="" alCambiarTipo={vi.fn()} alSeleccionar={vi.fn()} alReintentar={reintentar} /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(reintentar).toHaveBeenCalledOnce();
});
