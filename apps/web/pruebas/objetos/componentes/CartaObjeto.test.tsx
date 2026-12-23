// @vitest-environment jsdom
import { afterEach, expect, test } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import datos from '../../../src/objetos/catalogo/objetos.json';
import { CartaObjeto } from '../../../src/objetos/componentes/CartaObjeto';
import { esquemaObjeto } from '../../../src/objetos/modelos/objeto';

afterEach(cleanup);

test.each([
  ['uniforme', ['Desvío', '0']],
  ['armadura-esquirlada', ['Armadura · Objeto Investido', '5', 'Cargas', '4']],
  ['dolorial-aumentador', ['Fabrial · Arma', '1d6 vital', 'Cargas', '3']],
  ['escudo', ['Arma', '1d4 golpe', 'Defensiva']],
  ['esmeralda-gema-de-fabrial', ['Rango', '1']],
  ['esferas-80-marcos', ['80 marcos', 'Solo se dispone del reverso de esta carta.']],
] as const)('muestra los campos de %s', (id, textos) => {
  const objeto = esquemaObjeto.parse(datos.find(dato => dato.id === id));
  render(<CartaObjeto objeto={objeto} />);
  for (const texto of textos) expect(screen.getByText(texto)).toBeTruthy();
  if (objeto.descripcion) expect(screen.getByText(objeto.descripcion)).toBeTruthy();
});

test('el equipo conserva las reglas sin añadir propiedades de combate', () => {
  const objeto = esquemaObjeto.parse(datos.find(dato => dato.id === 'libro'));
  render(<CartaObjeto objeto={objeto} />);
  expect(screen.getByText(/Cuando dispones de tiempo/)).toBeTruthy();
  expect(screen.queryByText('Daño')).toBeNull();
});
