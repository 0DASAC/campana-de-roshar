import { baseNoDisponible } from '@roshar/database';

export function error(mensaje: string, status: number) {
  return Response.json({ mensaje }, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function responder(operacion: () => Promise<Response>) {
  try {
    const respuesta = await operacion();
    respuesta.headers.set('Cache-Control', 'no-store');
    return respuesta;
  } catch (fallo) {
    const indisponible = baseNoDisponible(fallo);
    // Las excepciones pueden contener datos de jugadores o credenciales.
    console.error('Error en personajes', { tipo: fallo instanceof Error ? fallo.name : 'Desconocido', indisponible });
    return indisponible
      ? error('No se pudo acceder a los personajes. Vuelve a intentarlo.', 503)
      : error('Error interno al procesar la ficha.', 500);
  }
}

export async function leerJson(peticion: Request): Promise<unknown> {
  if (peticion.headers.get('content-type')?.split(';')[0] !== 'application/json') return null;
  return peticion.json().catch(() => null);
}
