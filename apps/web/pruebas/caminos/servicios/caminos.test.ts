import { afterEach, expect, test, vi } from 'vitest';
import { cargarCaminos } from '../../../src/caminos/servicios/caminos';

afterEach(() => vi.unstubAllGlobals());
test('propaga la cancelación y rechaza datos incompatibles con el contrato', async () => {
  const consultar = vi.fn().mockResolvedValue(Response.json([{ id: 'incompleto' }]));
  vi.stubGlobal('fetch', consultar);
  const control = new AbortController();
  await expect(cargarCaminos(control.signal)).rejects.toThrow();
  expect(consultar).toHaveBeenCalledWith('/api/caminos', { signal: control.signal });
});
test('rechaza fallos HTTP y acepta un catálogo vacío válido', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce(new Response(null, { status: 503 })).mockResolvedValueOnce(Response.json([])));
  const control = new AbortController();
  await expect(cargarCaminos(control.signal)).rejects.toThrow('No se pudieron cargar los caminos.');
  await expect(cargarCaminos(control.signal)).resolves.toEqual([]);
});
