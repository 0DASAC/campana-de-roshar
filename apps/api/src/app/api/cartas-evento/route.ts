// Publica las cartas de complicación y oportunidad para su consulta.
import { responder } from '../../../http/respuestas';
import { listarCartasEvento } from '../../../cartasEvento/servicioCartasEvento';

export function GET() {
  return responder(async () => Response.json(await listarCartasEvento()));
}
