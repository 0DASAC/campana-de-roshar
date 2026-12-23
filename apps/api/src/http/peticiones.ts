// Lee el cuerpo JSON de una petición y devuelve null si su formato no es válido.
export async function leerJson(peticion: Request): Promise<unknown> {
  if (peticion.headers.get('content-type')?.split(';')[0] !== 'application/json') return null;
  return peticion.json().catch(() => null);
}
