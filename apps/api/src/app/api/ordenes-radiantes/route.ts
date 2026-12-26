// Publica el catálogo de órdenes radiantes con el contrato compartido.
import { ordenesRadiantesSchema } from '@roshar/contracts';
import { responder } from '../../../http/respuestas';
import { listarOrdenesRadiantes } from '../../../ordenesRadiantes/servicioOrdenesRadiantes';
export function GET() {
  return responder(async () => Response.json(ordenesRadiantesSchema.parse(await listarOrdenesRadiantes())));
}
