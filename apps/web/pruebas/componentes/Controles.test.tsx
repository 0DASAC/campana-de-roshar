// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Aviso, Boton, Campo, Etiqueta } from '../../src/componentes/Controles';

afterEach(cleanup);

it('solo envía el formulario con un botón de envío explícito', () => {
  const enviar = vi.fn();
  render(<form onSubmit={evento => { evento.preventDefault(); enviar(); }}>
    <Etiqueta>Nombre<Campo required defaultValue="Lira" /></Etiqueta>
    <Boton variante="secundario">Cancelar</Boton>
    <Boton type="submit">Guardar</Boton>
  </form>);
  expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Nombre' }).value).toBe('Lira');
  fireEvent.click(screen.getByText('Cancelar'));
  expect(enviar).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText('Guardar'));
  expect(enviar).toHaveBeenCalledTimes(1);
});

it('distingue los avisos de estado y los errores para lectores de pantalla', () => {
  render(<><Aviso>Cargando</Aviso><Aviso error>Error de conexión</Aviso></>);
  expect(screen.getByRole('status').textContent).toBe('Cargando');
  expect(screen.getByRole('alert').textContent).toBe('Error de conexión');
});
