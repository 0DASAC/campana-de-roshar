import { afterEach, expect, test, vi } from 'vitest';
import { cargarOrdenesRadiantes } from '../../../src/ordenesRadiantes/servicios/ordenesRadiantes';

afterEach(() => vi.unstubAllGlobals());
test('propaga la cancelación y rechaza respuestas con un contrato incorrecto', async () => {
  const consultar = vi.fn().mockResolvedValue(Response.json([{ id: 'incompleta' }]));
  vi.stubGlobal('fetch', consultar);
  const control = new AbortController();
  await expect(cargarOrdenesRadiantes(control.signal)).rejects.toThrow();
  expect(consultar).toHaveBeenCalledWith('/api/ordenes-radiantes', { signal: control.signal });
});
test('rechaza fallos HTTP y acepta un catálogo vacío válido', async () => {
  const consultar = vi.fn().mockResolvedValueOnce(new Response(null, { status: 503 })).mockResolvedValueOnce(Response.json([]));
  vi.stubGlobal('fetch', consultar);
  const control = new AbortController();
  await expect(cargarOrdenesRadiantes(control.signal)).rejects.toThrow('No se pudieron cargar las órdenes radiantes.');
  await expect(cargarOrdenesRadiantes(control.signal)).resolves.toEqual([]);
});
