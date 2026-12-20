export function error(mensaje: string, status: number) {
  return Response.json({ mensaje }, { status });
}

export async function responder(operacion: () => Promise<Response>) {
  try {
    const respuesta = await operacion();
    respuesta.headers.set('Cache-Control', 'no-store');
    return respuesta;
  } catch {
    return error('No se pudo acceder a los personajes. Vuelve a intentarlo.', 503);
  }
}

export async function leerJson(peticion: Request): Promise<unknown> {
  if (peticion.headers.get('content-type')?.split(';')[0] !== 'application/json') return null;
  return peticion.json().catch(() => null);
}
