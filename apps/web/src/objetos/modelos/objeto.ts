// Valida las propiedades impresas de cada tipo de objeto y prepara sus datos de consulta.
import { esquemaDados, formatearDados } from '@roshar/dominio';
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

function caracteristicas(objeto: Objeto) {
  const datos: Record<string, string> = {};
  if ('dadoDeDanio' in objeto) datos['Daño'] = formatearDados(objeto.dadoDeDanio) + ' ' + objeto.tipoDeDanio;
  if (objeto.tipo === 'Armadura') datos['Desvío'] = String(objeto.desvio);
  if ('cargas' in objeto && objeto.cargas !== undefined) datos['Cargas'] = String(objeto.cargas);
  if (objeto.tipo === 'Moneda') datos['Valor'] = objeto.marcos + ' marcos';
  if (objeto.tipo === 'Recompensa') datos['Rango'] = String(objeto.rango);
  return datos;
}

export function propiedades(objeto: Objeto) {
  const datos = caracteristicas(objeto);
  if ('dadoDeDanio' in objeto) {
    datos['Habilidad'] = objeto.habilidad;
    datos['Alcance'] = objeto.alcance;
    if (objeto.pericia) datos['Pericia'] = objeto.pericia;
  }
  if ('rasgos' in objeto) {
    datos['Rasgos'] = objeto.rasgos.join(', ') || '—';
    datos['Rasgos de experto'] = objeto.rasgosDeExperto.join(', ') || '—';
  }
  return datos;
}

export function resumen(objeto: Objeto) {
  if (objeto.tipo === 'Equipo') return objeto.reglas ? 'Con reglas de uso' : 'Uso general';
  return Object.entries(caracteristicas(objeto)).map(([clave, valor]) => clave + ' ' + valor).join(' · ');
}
