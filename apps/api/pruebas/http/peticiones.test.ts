import { expect, it } from 'vitest';
import { leerJson } from '../../src/http/peticiones';

it('lee un cuerpo JSON con parámetros en el tipo de contenido', async () => {
  const peticion = new Request('http://localhost', {
    method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ nombre: 'Lira' }),
  });
  expect(await leerJson(peticion)).toEqual({ nombre: 'Lira' });
});

it('devuelve null si el contenido no es JSON o el cuerpo está mal formado', async () => {
  for (const tipo of ['text/plain', 'application/json']) {
    const peticion = new Request('http://localhost', {
      method: 'POST', headers: { 'Content-Type': tipo }, body: '{',
    });
    expect(await leerJson(peticion)).toBeNull();
  }
});
