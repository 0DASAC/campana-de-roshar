// Unifica las respuestas sin caché y traduce los fallos inesperados a errores HTTP.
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
    console.error('Error al procesar la solicitud', { tipo: fallo instanceof Error ? fallo.name : 'Desconocido', indisponible });
    return indisponible
      ? error('Servicio temporalmente no disponible. Vuelve a intentarlo.', 503)
      : error('Error interno al procesar la solicitud.', 500);
  }
}
