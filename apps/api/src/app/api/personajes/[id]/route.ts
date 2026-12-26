// Gestiona las respuestas HTTP de consulta, edición y eliminación de una ficha.
import { entradaEditarPersonaje } from '@roshar/contracts';
import * as servicioPersonajes from '../../../../personajes/servicioPersonajes';
import { leerJson } from '../../../../http/peticiones';
import { conUsuario } from "../../../../autenticacion/conUsuario";
import { error } from '../../../../http/respuestas';

type Contexto = RouteContext<'/api/personajes/[id]'>;

function personajeNoEncontrado() {
  return error('El personaje no existe o ya fue eliminado.', 404);
}

function respuestaSinContenido() {
  return new Response(null, { status: 204 });
}

async function consultarFicha(peticion: Request, contexto: Contexto) {
  const { id } = await contexto.params;
  return conUsuario(peticion, async usuarioId => {
    const ficha = await servicioPersonajes.obtenerFicha(usuarioId, id);
    if (!ficha) return personajeNoEncontrado();
    return Response.json(ficha);
  });
}

async function actualizarFicha(peticion: Request, contexto: Contexto) {
  const { id } = await contexto.params;
  return conUsuario(peticion, async usuarioId => {
    const cuerpo = await leerJson(peticion);
    const validacion = entradaEditarPersonaje.safeParse(cuerpo);
    if (!validacion.success) {
      return error('Revisa los datos y los puntos de la ficha.', 400);
    }
    const resultado = await servicioPersonajes.guardarFicha(usuarioId, id, validacion.data);
    if (resultado === 'inexistente') return personajeNoEncontrado();
    if (resultado === 'catalogo_invalido') {
      return error('Las habilidades no coinciden con el catálogo.', 400);
    }
    return respuestaSinContenido();
  });
}

async function eliminarPersonaje(peticion: Request, contexto: Contexto) {
  const { id } = await contexto.params;
  return conUsuario(peticion, async usuarioId => {
    const eliminado = await servicioPersonajes.eliminarPersonaje(usuarioId, id);
    if (!eliminado) return personajeNoEncontrado();
    return respuestaSinContenido();
  });
}

export { consultarFicha as GET, actualizarFicha as PUT, eliminarPersonaje as DELETE };
