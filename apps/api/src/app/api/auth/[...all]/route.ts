// Expone solo las operaciones de cuenta habilitadas y unifica el nombre visible y el de acceso.
import { autenticacion, origenWeb } from '../../../../autenticacion/autenticacion';
import { error, responder } from '../../../../http/respuestas';

export function GET(peticion: Request) {
  if (new URL(peticion.url).pathname !== '/api/auth/get-session') return error('Ruta desconocida.', 404);
  return responder(() => autenticacion().handler(peticion));
}

export function POST(peticion: Request) {
  return responder(async () => {
    const ruta = new URL(peticion.url).pathname;
    if (peticion.headers.get('origin') !== origenWeb()) return error('Origen no permitido.', 403);
    if (ruta === '/api/auth/sign-up/email') {
      const datos = await peticion.json().catch(() => null);
      if (typeof datos?.username !== 'string' || !datos.username.trim()) return error('Falta el nombre.', 400);
      const nombre = datos.username.trim();
      const cabeceras = new Headers(peticion.headers);
      cabeceras.delete('content-length');
      cabeceras.set('content-type', 'application/json');
      return autenticacion().handler(new Request(peticion.url, {
        method: 'POST', headers: cabeceras,
        body: JSON.stringify({ username: nombre, name: nombre, email: datos.email, password: datos.password }),
      }));
    }
    if (!['/api/auth/sign-in/username', '/api/auth/sign-out'].includes(ruta)) return error('Ruta desconocida.', 404);
    return autenticacion().handler(peticion);
  });
}
