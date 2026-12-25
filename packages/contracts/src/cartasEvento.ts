// Define los datos compartidos para consultar las cartas de complicación y oportunidad.
import { z } from 'zod';

export const esquemaTipoCartaEvento = z.enum(['complicacion', 'oportunidad']);
export const esquemaCartaEvento = z.object({
  id: z.string().min(1), tipo: esquemaTipoCartaEvento, titulo: z.string().min(1),
  textos: z.object({ combate: z.string().min(1), conversacion: z.string().min(1), empresa: z.string().min(1) }),
});
export const esquemaCartasEvento = z.array(esquemaCartaEvento);
export type CartaEvento = z.infer<typeof esquemaCartaEvento>;
