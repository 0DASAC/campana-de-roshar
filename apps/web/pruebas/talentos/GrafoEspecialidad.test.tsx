// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import type { Talento } from '@roshar/contracts';
import { GrafoEspecialidad, TarjetaTalento } from '../../src/talentos/GrafoEspecialidad';

beforeEach(() => { vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} }); });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

test('expone las conexiones del principal y de la especialidad como texto accesible', () => {
  const conexion = { talentoAId: 'principal', talentoBId: 'inicial' };
  const comun = { texto: 'Texto', tipoAccion: 'Siempre activo', prerrequisito: null, fila: null, columna: null };
  const talentos: Talento[] = [
    { ...comun, id: 'principal', nombre: 'Oportunista', especialidadId: null, conexionesA: [conexion], conexionesB: [] },
    { ...comun, id: 'inicial', nombre: 'Talento inicial', especialidadId: 'espia', conexionesA: [], conexionesB: [conexion], fila: 1, columna: 1 },
    { ...comun, id: 'aislado', nombre: 'Paso firme', especialidadId: 'espia', conexionesA: [], conexionesB: [], fila: 2, columna: 1 },
  ];
  render(<>
    <TarjetaTalento talento={talentos[0]!} talentos={talentos} principal />
    <GrafoEspecialidad id="espia" nombre="Espía" talentos={talentos.slice(1)} todosLosTalentos={talentos} />
  </>);
  const tarjetas = screen.getAllByRole('article');
  expect(within(tarjetas[0]!).getByText('Conectado con: Talento inicial')).toBeTruthy();
  expect(within(tarjetas[1]!).getByText('Conectado con: Oportunista')).toBeTruthy();
  expect(within(tarjetas[2]!).getByText('Conectado con: ningún talento')).toBeTruthy();
});
