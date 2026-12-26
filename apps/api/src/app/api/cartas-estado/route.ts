// Publica las cartas de estado para su consulta.
import { responder } from '../../../http/respuestas';
import { listarCartasEstado } from '../../../cartasEstado/servicioCartasEstado';
export function GET() { return responder(async () => Response.json(await listarCartasEstado())); }
