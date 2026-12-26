// Publica el catálogo de caminos heroicos.
import { responder } from '../../../http/respuestas';
import { listarCaminos } from '../../../caminos/servicioCaminos';
export function GET() { return responder(async () => Response.json(await listarCaminos())); }
