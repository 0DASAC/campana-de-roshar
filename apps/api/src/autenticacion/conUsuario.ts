// Restringe las operaciones de personajes a la sesión actual y al origen de la web.
import { error, responder } from '../http/respuestas';
import { autenticacion, origenWeb } from './autenticacion';

export function conUsuario(peticion: Request, operacion: (usuarioId: string) => Promise<Response>) {
  return responder(async () => {
    // Solo el endpoint de sesión puede devolver la cookie renovada al navegador.
    const sesion = await autenticacion().api.getSession({
      headers: peticion.headers, query: { disableRefresh: true },
    });
    if (!sesion) return error('Inicia sesión para acceder a tus personajes.', 401);
    if (peticion.method !== 'GET' && peticion.headers.get('origin') !== origenWeb()) {
      return error('Origen no permitido.', 403);
    }
    return operacion(sesion.user.id);
  });
}
