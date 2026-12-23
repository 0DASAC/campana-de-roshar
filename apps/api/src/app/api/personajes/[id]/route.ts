// Gestiona las respuestas HTTP de consulta, edición y eliminación de una ficha.
import { entradaEditarPersonaje } from '@roshar/contracts';
import { eliminarPersonaje, guardarFicha, obtenerFicha } from '../../../../personajes/servicioPersonajes';
import { error, leerJson, responder } from '../respuestas';

type Contexto = RouteContext<'/api/personajes/[id]'>;
const inexistente = () => error('El personaje no existe o ya fue eliminado.', 404);
const sinContenido = () => new Response(null, { status: 204 });

export async function GET(_: Request, contexto: Contexto) {
  const { id } = await contexto.params;
  return responder(async () => {
    const ficha = await obtenerFicha(id);
    return ficha ? Response.json(ficha) : inexistente();
  });
}

export async function PUT(peticion: Request, contexto: Contexto) {
  const { id } = await contexto.params;
  const datos = entradaEditarPersonaje.safeParse(await leerJson(peticion));
  if (!datos.success) return error('Revisa los datos y los puntos de la ficha.', 400);
  return responder(async () => {
    const resultado = await guardarFicha(id, datos.data);
    if (resultado === 'inexistente') return inexistente();
    if (resultado === 'catalogo_invalido') return error('Las habilidades no coinciden con el catálogo.', 400);
    return sinContenido();
  });
}

export async function DELETE(_: Request, contexto: Contexto) {
  const { id } = await contexto.params;
  return responder(async () => await eliminarPersonaje(id) ? sinContenido() : inexistente());
}
