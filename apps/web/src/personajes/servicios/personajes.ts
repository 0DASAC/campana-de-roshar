// Encapsula las llamadas HTTP de personajes y valida los datos recibidos de la API.
import { cliente } from '../../autenticacion/cliente';
import { respuestaFichaPersonaje, respuestaListaPersonajes, respuestaResumenPersonaje, type EdicionPersonaje } from '@roshar/contracts';

async function solicitar(ruta = '', opciones?: RequestInit): Promise<unknown> {
  const respuesta = await fetch('/api/personajes' + ruta, opciones);
  if (respuesta.status === 401) cliente.$store.notify('$sessionSignal');
  if (respuesta.status === 204) return;
  const datos = await respuesta.json().catch(() => null);
  if (!respuesta.ok) {
    throw new Error(datos?.mensaje ?? 'No se pudo completar la operación.');
  }
  return datos;
}

function escritura(method: 'POST' | 'PUT', datos: unknown) {
  return { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) };
}

const rutaFicha = (id: string) => '/' + encodeURIComponent(id);

export async function listar(signal: AbortSignal, enInicio = false) {
  return respuestaListaPersonajes.parse(await solicitar(enInicio ? '?vista=inicio' : '', { signal }));
}

export async function crear(nombre: string) {
  return respuestaResumenPersonaje.parse(await solicitar('', escritura('POST', { nombre })));
}

export async function cargar(id: string, signal: AbortSignal) {
  return respuestaFichaPersonaje.parse(await solicitar(rutaFicha(id), { signal }));
}

export function guardar(id: string, ficha: EdicionPersonaje) {
  return solicitar(rutaFicha(id), escritura('PUT', ficha));
}

export function eliminar(id: string) {
  return solicitar(rutaFicha(id), { method: 'DELETE' });
}

export function mensajeError(error: unknown) {
  return error instanceof Error && error.name === 'Error'
    ? error.message
    : 'No se pudo conectar con la campaña. Comprueba la conexión e inténtalo de nuevo.';
}
