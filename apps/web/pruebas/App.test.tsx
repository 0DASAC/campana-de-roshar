// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { App } from '../src/App';
vi.mock('../src/autenticacion/cliente', () => ({ cliente: { useSession: () => ({ data: { user: { id: 'sol' } } }) } }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.history.replaceState(null, '', '/');
});

it.each([
  ['/objetos', 'Objetos', 'Personajes'],
  ['/personajes', 'Personajes', 'Objetos'],
])('muestra %s sin las pestañas compartidas', (ruta, titulo, otroTitulo) => {
  vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));
  window.history.replaceState(null, '', ruta);
  render(<App />);
  expect(screen.getByRole('heading', { name: titulo })).toBeTruthy();
  expect(screen.queryByRole('heading', { name: otroTitulo })).toBeNull();
  expect(screen.queryByRole('navigation', { name: 'Registros de campaña' })).toBeNull();
  expect(screen.queryByRole('link', { name: otroTitulo })).toBeNull();
  expect(screen.getByRole('link', { name: 'Campaña de Roshar' }).getAttribute('href')).toBe('/');
});
