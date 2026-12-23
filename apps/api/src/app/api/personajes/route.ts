// Valida las peticiones de creación y responde a la creación y al listado de personajes.
import { entradaCrearPersonaje } from '@roshar/contracts';
import * as servicioPersonajes from '../../../personajes/servicioPersonajes';
import { leerJson } from '../../../http/peticiones';
import { error, responder } from '../../../http/respuestas';

function listarPersonajes() {
  return responder(async () => {
    const personajes = await servicioPersonajes.listarPersonajes();
    return Response.json(personajes);
  });
}

async function crearPersonaje(peticion: Request) {
  const cuerpo = await leerJson(peticion);
  const validacion = entradaCrearPersonaje.safeParse(cuerpo);
  if (!validacion.success) {
    return error('Escribe un nombre de entre 1 y 120 caracteres.', 400);
  }

  return responder(async () => {
    const personaje = await servicioPersonajes.crearPersonaje(validacion.data.nombre);
    return Response.json(personaje, { status: 201 });
  });
}

export { listarPersonajes as GET, crearPersonaje as POST };
