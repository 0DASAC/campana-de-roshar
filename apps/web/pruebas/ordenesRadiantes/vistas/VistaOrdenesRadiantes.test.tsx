// @vitest-environment jsdom
import { afterEach, expect, test } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { VistaOrdenesRadiantes } from '../../../src/ordenesRadiantes/vistas/VistaOrdenesRadiantes';

afterEach(cleanup);
test('muestra la carga, el error y el catálogo vacío', () => {
  const vista = render(<MemoryRouter><VistaOrdenesRadiantes ordenes={null} error={false} /></MemoryRouter>);
  expect(screen.getByText('Cargando órdenes radiantes…')).toBeTruthy();
  vista.rerender(<MemoryRouter><VistaOrdenesRadiantes ordenes={null} error /></MemoryRouter>);
  expect(screen.getByText('No se pudieron cargar las órdenes radiantes.')).toBeTruthy();
  vista.rerender(<MemoryRouter><VistaOrdenesRadiantes ordenes={[]} error={false} /></MemoryRouter>);
  expect(screen.getByText('El catálogo está vacío.')).toBeTruthy();
});
