// Define el catálogo de órdenes radiantes que comparten la API y la enciclopedia.
import { z } from 'zod';

import { principalSchema } from './principales';

export const ordenRadianteSchema = principalSchema.extend({ tipo: z.literal('ordenRadiante') });
export const ordenesRadiantesSchema = z.array(ordenRadianteSchema);
export type OrdenRadiante = z.infer<typeof ordenRadianteSchema>;
