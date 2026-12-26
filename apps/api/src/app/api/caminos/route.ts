// Publica el catálogo de caminos heroicos.
import { caminosSchema } from '@roshar/contracts';
import { responder } from '../../../http/respuestas';
import { listarCaminos } from '../../../caminos/servicioCaminos';
export function GET() { return responder(async () => Response.json(caminosSchema.parse(await listarCaminos()))); }
