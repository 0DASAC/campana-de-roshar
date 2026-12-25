// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { ControladorFichaEjemplo } from '../../../src/fichaEjemplo/controladores/ControladorFichaEjemplo';
import { guardarUnidades, leerUnidades } from '../../../src/personajes/servicios/preferenciasUnidades';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

it('recupera las unidades guardadas al volver a abrir el ejemplo', () => {
  guardarUnidades({ movimiento: 'pies', levantamiento: 'lb', alcance: 'm' });
  const abrir = () => render(<MemoryRouter><ControladorFichaEjemplo /></MemoryRouter>);
  const movimiento = () => screen.getByLabelText<HTMLSelectElement>('Unidad de movimiento');
  const ejemplo = abrir();
  expect(movimiento().value).toBe('pies');
  fireEvent.change(movimiento(), { target: { value: 'm' } });
  expect(movimiento().value).toBe('m');
  expect(leerUnidades().movimiento).toBe('pies');
  ejemplo.unmount();
  abrir();
  expect(movimiento().value).toBe('pies');
});

it('explica los mismos valores de Atletismo y Salud que muestra la ficha', () => {
  render(<MemoryRouter><ControladorFichaEjemplo /></MemoryRouter>);
  const explicacion = screen.getByText(/quiere trepar/, { selector: 'p' });
  const atletismo = screen.getByText('Atletismo', { selector: 'span' }).closest('li');
  expect(explicacion.textContent).toContain('Fuerza (2)');
  expect(explicacion.textContent).toContain('entrenamiento (1)');
  expect(explicacion.textContent).toContain('+3');
  expect(atletismo?.textContent).toContain('+3');
  const salud = screen.getByRole('group', { name: 'Salud' });
  expect(salud.textContent).toContain('8/12');
  expect(screen.getByText(/significa que a/, { selector: 'p' }).textContent).toContain('8/12');
});
