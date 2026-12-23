import { readFileSync, readdirSync } from 'node:fs';
import { expect, test } from 'vitest';
import datos from '../../../src/objetos/catalogo/objetos.json';

test('cada entrada tiene una ilustración propia con el título de su carta', () => {
  const carpeta = new URL('../../../src/objetos/catalogo/', import.meta.url);
  const archivos = readdirSync(new URL('ilustraciones/', carpeta));
  expect(datos).toHaveLength(52);
  expect(datos.map(dato => dato.imagen).sort()).toEqual(archivos.map(nombre => 'ilustraciones/' + nombre).sort());
  for (const dato of datos) {
    expect(readFileSync(new URL(dato.imagen, carpeta), 'utf8')).toContain('<title>' + dato.nombre + '</title>');
  }
});
