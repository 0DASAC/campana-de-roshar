// Publica el catálogo de objetos de la campaña para su consulta.
import { responder } from '../../../http/respuestas';
import { listarObjetos } from '../../../objetos/servicioObjetos';

export function GET() {
  return responder(async () => Response.json(await listarObjetos()));
}
