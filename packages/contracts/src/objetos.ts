// Valida las propiedades impresas de cada tipo de objeto en la respuesta del catálogo.
import { esquemaDados } from '@roshar/dominio';
import { z } from 'zod';

const texto = z.string().trim().min(1);
const comun = {
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  nombre: texto,
  imagen: z.string().regex(/^ilustraciones\/[a-z0-9-]+\.svg$/),
  descripcion: texto.optional(),
  reglas: texto.optional(),
  objetoInvestido: z.boolean().optional(),
  ilustradorOriginal: texto.optional(),
  derechosOriginales: texto.optional(),
};
const rasgos = { rasgos: z.array(texto), rasgosDeExperto: z.array(texto) };
const arma = {
  ...rasgos,
  manosNecesarias: z.literal([1, 2]),
  manosConPericia: z.literal([1, 2]),
  habilidad: z.enum(['Armamento ligero', 'Armamento pesado']),
  dadoDeDanio: esquemaDados,
  tipoDeDanio: z.enum(['golpe', 'laceración', 'vital', 'espiritual']),
  alcance: texto,
  pericia: texto.optional(),
};
const cargas = z.int32().positive();
const fabrial = { ...comun, tipo: z.literal('Fabrial'), cargas, reglas: texto };

export const esquemaObjeto = z.union([
  z.strictObject({ ...comun, tipo: z.literal('Arma'), ...arma }),
  z.strictObject({ ...comun, tipo: z.literal('Armadura'), ...rasgos,
    desvio: z.int32().nonnegative(), cargas: cargas.optional() }),
  z.strictObject(fabrial),
  z.strictObject({ ...fabrial, subtipo: z.literal('Arma'), ...arma }),
  z.strictObject({ ...comun, tipo: z.literal('Equipo'), descripcion: texto }),
  z.strictObject({ ...comun, tipo: z.literal('Moneda'), marcos: z.int32().positive(),
    soloReverso: z.boolean().optional() }),
  z.strictObject({ ...comun, tipo: z.literal('Recompensa'), rango: z.int32().positive(), reglas: texto }),
]);

export type Objeto = z.infer<typeof esquemaObjeto>;

export const esquemaCatalogo = z.array(esquemaObjeto).refine(
  objetos => new Set(objetos.map(objeto => objeto.id)).size === objetos.length,
  'Hay identificadores de objeto repetidos.',
);
