// Define el catálogo de caminos heroicos que comparten la API y la enciclopedia.
import { z } from 'zod';
import { principalSchema } from './principales';

export const caminoSchema = principalSchema.extend({ tipo: z.literal('camino') });
export const caminosSchema = z.array(caminoSchema);
export type Camino = z.infer<typeof caminoSchema>;
