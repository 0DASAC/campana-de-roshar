// Expone los contratos compartidos y define la respuesta de disponibilidad de la API.
import { z } from 'zod';

export const healthResponseSchema = z.object({
  status: z.literal('ok'),
  service: z.literal('roshar-api'),
  timestamp: z.iso.datetime(),
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;

export * from './personajes';
export * from './objetos';

export * from './cartasEvento';

export * from './cartasEstado';

export * from './ordenesRadiantes';
export * from './principales';
export * from './caminos';
