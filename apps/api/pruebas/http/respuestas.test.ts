import { afterEach, expect, it, vi } from 'vitest';
import { baseNoDisponible } from '@roshar/database';
import { error, responder } from '../../src/http/respuestas';

vi.mock('@roshar/database', () => ({ baseNoDisponible: vi.fn() }));

afterEach(() => {
  vi.restoreAllMocks();
  vi.mocked(baseNoDisponible).mockReset();
});

it('conserva la respuesta de la operación y desactiva su almacenamiento en caché', async () => {
  const respuesta = await responder(async () => Response.json({ id: 'lira' }, { status: 201 }));
  expect(respuesta.status).toBe(201);
  expect(await respuesta.json()).toEqual({ id: 'lira' });
  expect(respuesta.headers.get('Cache-Control')).toBe('no-store');
});

it('conserva el estado y el mensaje de un error esperado del controlador', async () => {
  const respuesta = await responder(async () => error('El personaje no existe.', 404));
  expect(respuesta.status).toBe(404);
  expect(await respuesta.json()).toEqual({ mensaje: 'El personaje no existe.' });
  expect(respuesta.headers.get('Cache-Control')).toBe('no-store');
});

it.each([
  { indisponible: false, estado: 500, mensaje: 'Error interno al procesar la solicitud.' },
  { indisponible: true, estado: 503, mensaje: 'Servicio temporalmente no disponible. Vuelve a intentarlo.' },
])('responde con $estado ante un fallo y registra solo metadatos seguros', async ({ indisponible, estado, mensaje }) => {
  vi.mocked(baseNoDisponible).mockReturnValue(indisponible);
  const registro = vi.spyOn(console, 'error').mockImplementation(() => {});
  const respuesta = await responder(async () => { throw new Error('Información privada de la conexión'); });
  expect(respuesta.status).toBe(estado);
  expect(await respuesta.json()).toEqual({ mensaje });
  expect(respuesta.headers.get('Cache-Control')).toBe('no-store');
  expect(registro).toHaveBeenCalledExactlyOnceWith('Error al procesar la solicitud', {
    tipo: 'Error', indisponible,
  });
});
