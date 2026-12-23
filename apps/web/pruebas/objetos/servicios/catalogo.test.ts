import { afterEach, expect, test, vi } from 'vitest';
import { cargarCatalogo } from '../../../src/objetos/servicios/catalogo';
import ejemplos from '../ejemplos.json';

afterEach(() => vi.unstubAllGlobals());

test('solicita las cartas a la API, resuelve los SVG y conserva el orden en español', async () => {
  const solicitar = vi.fn().mockResolvedValue(Response.json(ejemplos));
  vi.stubGlobal('fetch', solicitar);
  const { signal } = new AbortController();
  const objetos = await cargarCatalogo(signal);
  expect(solicitar).toHaveBeenCalledWith('/api/objetos', { signal });
  expect(objetos[0]?.id).toBe('armadura-esquirlada');
  for (const objeto of objetos) expect(objeto.imagen).toContain(objeto.id);
});

test('rechaza las respuestas que no cumplen el contrato', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json([{ tipo: 'Arma' }])));
  await expect(cargarCatalogo(new AbortController().signal)).rejects.toThrow();
});
