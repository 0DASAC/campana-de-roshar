// Define las especialidades y los talentos comunes de los catálogos de caminos y órdenes.
import { z } from 'zod';

export const conexionTalentosSchema = z.object({ talentoAId: z.string(), talentoBId: z.string() });
export const talentoSchema = z.object({
  id: z.string(), nombre: z.string(), texto: z.string(), tipoAccion: z.string(),
  prerrequisito: z.string().nullable(), especialidadId: z.string().nullable(),
  fila: z.number().int().nullable(), columna: z.number().int().nullable(),
  conexionesA: z.array(conexionTalentosSchema), conexionesB: z.array(conexionTalentosSchema),
});
export const principalSchema = z.object({
  id: z.string(), nombre: z.string(), imagen: z.string(), icono: z.string().nullable(),
  especialidades: z.array(z.object({ id: z.string(), nombre: z.string(), orden: z.number().int() })),
  talentos: z.array(talentoSchema),
});
export type Talento = z.infer<typeof talentoSchema>;
export type ConexionTalentos = z.infer<typeof conexionTalentosSchema>;
