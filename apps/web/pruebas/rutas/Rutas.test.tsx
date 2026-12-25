// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router';
import { Rutas } from '../../src/rutas/Rutas';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('ofrece la enciclopedia y los personajes mientras las cuentas siguen deshabilitadas', () => {
  render(<MemoryRouter><Rutas /></MemoryRouter>);
  expect(screen.getByText('Para ver tus personajes y campañas, inicia sesión.')).toBeTruthy();
  for (const nombre of ['Iniciar sesión', 'Registrarse']) {
    expect(screen.getByRole('button', { name: nombre }).hasAttribute('disabled')).toBe(true);
  }
  expect(screen.getByRole('link', { name: 'Ver personajes' }).getAttribute('href')).toBe('/personajes');
  expect(screen.getByRole('link', { name: /Catálogo de objetos/ }).getAttribute('href')).toBe('/enciclopedia/objetos');
});

it('permite consultar la ficha guiada y volver sin solicitar datos ni guardar preferencias', () => {
  const solicitar = vi.fn();
  vi.stubGlobal('fetch', solicitar);
  render(<MemoryRouter><Rutas /></MemoryRouter>);
  fireEvent.click(screen.getByRole('link', { name: /Hoja de personaje/ }));
  expect(screen.getByRole('heading', { name: 'Lira' })).toBeTruthy();
  expect(within(screen.getByText('Atletismo', { selector: 'span' }).closest('li')!).getByText('+3')).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Editar ficha' })).toBeNull();
  fireEvent.change(screen.getByLabelText('Unidad de movimiento'), { target: { value: 'pies' } });
  expect(localStorage.getItem('roshar.unidades')).toBeNull();
  fireEvent.click(screen.getByRole('link', { name: 'Enciclopedia' }));
  expect(screen.getByRole('heading', { name: 'Enciclopedia' })).toBeTruthy();
  expect(solicitar).not.toHaveBeenCalled();
});

it('redirige la ruta anterior de objetos al catálogo de la enciclopedia', () => {
  vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));
  function Ubicacion() { return <span>{useLocation().pathname}</span>; }
  render(<MemoryRouter initialEntries={['/objetos']}><Rutas /><Ubicacion /></MemoryRouter>);
  expect(screen.getByText('/enciclopedia/objetos')).toBeTruthy();
});
