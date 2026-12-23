// Valida las peticiones de creación y responde a la creación y al listado de personajes.
import { entradaCrearPersonaje } from '@roshar/contracts';
import { crearPersonaje, listarPersonajes } from '../../../personajes/servicioPersonajes';
import { error, leerJson, responder } from './respuestas';

export function GET() {
  return responder(async () => Response.json(await listarPersonajes()));
}

export async function POST(peticion: Request) {
  const datos = entradaCrearPersonaje.safeParse(await leerJson(peticion));
  if (!datos.success) return error('Escribe un nombre de entre 1 y 120 caracteres.', 400);
  return responder(async () => Response.json(await crearPersonaje(datos.data.nombre), { status: 201 }));
}
