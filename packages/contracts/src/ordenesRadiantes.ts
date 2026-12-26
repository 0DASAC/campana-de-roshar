// Define el catálogo de órdenes radiantes que comparten la API y la enciclopedia.
import { z } from 'zod';

const conexionSchema = z.object({ talentoAId: z.string(), talentoBId: z.string() });
export const ordenRadianteSchema = z.object({
  id: z.string(), nombre: z.string(), imagen: z.string(), icono: z.string().nullable(), tipo: z.literal('ordenRadiante'),
  especialidades: z.array(z.object({ id: z.string(), nombre: z.string(), orden: z.number().int() })),
  talentos: z.array(z.object({
    id: z.string(), nombre: z.string(), texto: z.string(), tipoAccion: z.string(),
    prerrequisito: z.string().nullable(), especialidadId: z.string().nullable(),
    fila: z.number().int().nullable(), columna: z.number().int().nullable(),
    conexionesA: z.array(conexionSchema), conexionesB: z.array(conexionSchema),
  })),
});
export const ordenesRadiantesSchema = z.array(ordenRadianteSchema);
export type OrdenRadiante = z.infer<typeof ordenRadianteSchema>;
