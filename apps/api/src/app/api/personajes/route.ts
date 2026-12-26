// Valida las peticiones de creación y responde a la creación y al listado de personajes.
import { entradaCrearPersonaje } from '@roshar/contracts';
import * as servicioPersonajes from '../../../personajes/servicioPersonajes';
import { leerJson } from '../../../http/peticiones';
import { conUsuario } from "../../../autenticacion/conUsuario";
import { error } from '../../../http/respuestas';

function listarPersonajes(peticion: Request) {
  return conUsuario(peticion, async usuarioId => {
    const enInicio = new URL(peticion.url).searchParams.get('vista') === 'inicio';
    const personajes = await servicioPersonajes.listarPersonajes(usuarioId, enInicio);
    return Response.json(personajes);
  });
}

async function crearPersonaje(peticion: Request) {
  return conUsuario(peticion, async usuarioId => {
    const cuerpo = await leerJson(peticion);
    const validacion = entradaCrearPersonaje.safeParse(cuerpo);
    if (!validacion.success) {
      return error('Escribe un nombre de entre 1 y 120 caracteres.', 400);
    }
    const personaje = await servicioPersonajes.crearPersonaje(usuarioId, validacion.data.nombre);
    return Response.json(personaje, { status: 201 });
  });
}

export { listarPersonajes as GET, crearPersonaje as POST };
