// Valida la definición de las cartas y sus capacidades independientes de cada personaje.
import { carasDado, esquemaRasgo } from '@roshar/dominio';
import { z } from 'zod';

const texto = z.string().trim().min(1);
const entero = z.int32().positive();
const distancia = z.number().positive().nullable();
const arma = z.strictObject({
  habilidad: z.enum(['Armamento ligero', 'Armamento pesado']),
  cantidadDados: entero,
  carasDado: z.literal(carasDado),
  tipoDeDanio: z.enum(['Golpe', 'Laceracion', 'Espiritual', 'Vital']),
  alcance: z.enum(['CuerpoACuerpo', 'Distancia']),
  alcanceMetros: distancia,
  alcanceMaximoMetros: distancia,
  pericia: texto.nullable(),
}).refine(a => a.alcance === 'Distancia'
  ? a.alcanceMetros !== null && a.alcanceMaximoMetros !== null && a.alcanceMetros <= a.alcanceMaximoMetros
  : a.alcanceMaximoMetros === null);

const habilidad = z.strictObject({
  nombre: texto.nullable(),
  descripcion: texto,
  posicion: z.enum(['Superior', 'Inferior']),
  orden: z.int().nonnegative(),
});

export const esquemaObjeto = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  nombre: texto,
  categoria: z.enum(['Arma', 'Armadura', 'Fabrial', 'Moneda', 'Equipo', 'Recompensa']),
  subcategoria: texto.nullable(),
  imagen: z.string().regex(/^ilustraciones\/[a-z0-9-]+\.svg$/),
  descripcion: texto.nullable(),
  ilustradorOriginal: texto.nullable(),
  derechosOriginales: texto.nullable(),
  marcos: entero.nullable(),
  cargasMaximas: entero.nullable(),
  usosMaximos: entero.nullable(),
  arma: arma.nullable(),
  armadura: z.strictObject({ desvio: z.int32().nonnegative() }).nullable(),
  rasgos: z.array(esquemaRasgo).refine(rs => new Set(rs.map(r => r.tipo)).size === rs.length),
  habilidades: z.array(habilidad).refine(hs => new Set(hs.map(h => h.orden)).size === hs.length),
}).refine(o => {
  switch (o.categoria) {
    case 'Arma': return o.arma !== null;
    case 'Armadura': return o.armadura !== null;
    case 'Fabrial': return o.cargasMaximas !== null && (o.subcategoria !== 'Arma' || o.arma !== null);
    case 'Moneda': return o.marcos !== null && o.descripcion !== null;
    case 'Recompensa': return o.subcategoria !== null;
    case 'Equipo': return o.descripcion !== null;
  }
});

export type Objeto = z.infer<typeof esquemaObjeto>;
export const esquemaCatalogo = z.array(esquemaObjeto).refine(
  objetos => new Set(objetos.map(objeto => objeto.id)).size === objetos.length,
  'Hay identificadores de objeto repetidos.',
);
