// Define el contrato de consulta de las cartas de estado.
import { z } from 'zod';
export const esquemaCartaEstado = z.object({ id: z.string().min(1), nombre: z.string().min(1), tipo: z.enum(['ventaja', 'desventaja']), texto: z.string().min(1) });
export const esquemaCartasEstado = z.array(esquemaCartaEstado);
export type CartaEstado = z.infer<typeof esquemaCartaEstado>;
