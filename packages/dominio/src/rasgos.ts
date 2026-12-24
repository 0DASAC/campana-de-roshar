// Resuelve qué rasgos y valores se aplican al usar un objeto con o sin pericia.
import { z } from 'zod';

export const nombresRasgos = {
  ADosManos: 'A dos manos', PreparacionRapida: 'Preparación rápida',
  Arrojadiza: 'Arrojadiza', Defensiva: 'Defensiva', Discreta: 'Discreta',
  Indirecta: 'Indirecta', Inercia: 'Inercia', ManoSecundaria: 'Mano secundaria',
  Mortifera: 'Mortífera', Peligrosa: 'Peligrosa', Presentable: 'Presentable',
  Voluminosa: 'Voluminosa', Cargada: 'Cargada', AlcanceCuerpoACuerpo: 'Cuerpo a cuerpo',
} as const;

const positivo = z.number().positive().nullable();
export const esquemaRasgo = z.strictObject({
  tipo: z.enum(Object.keys(nombresRasgos) as (keyof typeof nombresRasgos)[]),
  condicion: z.enum(['Siempre', 'SoloConPericia', 'SoloSinPericia']),
  valor: positivo,
  valorSecundario: positivo,
  valorExperto: positivo,
  orden: z.int().nonnegative(),
}).refine(({ tipo, condicion, valor, valorSecundario, valorExperto }) => {
  if (valorExperto !== null && (condicion !== 'Siempre' || valor === null)) return false;
  if (tipo === 'Arrojadiza') return valor !== null && valorSecundario !== null
    && valorSecundario >= Math.max(valor, valorExperto ?? 0);
  if (valorSecundario !== null) return false;
  if (tipo === 'AlcanceCuerpoACuerpo') return valor !== null;
  if (tipo === 'Cargada' || tipo === 'Voluminosa') {
    return Number.isInteger(valor) && (valorExperto === null || Number.isInteger(valorExperto));
  }
  return valor === null;
});

export type RasgoObjeto = z.infer<typeof esquemaRasgo>;

export function rasgosActivos(rasgos: RasgoObjeto[], conPericia: boolean) {
  return rasgos.filter(rasgo => rasgo.condicion === 'Siempre'
    || rasgo.condicion === (conPericia ? 'SoloConPericia' : 'SoloSinPericia'))
    .map(rasgo => ({ ...rasgo, valor: conPericia ? rasgo.valorExperto ?? rasgo.valor : rasgo.valor }));
}

export function manosNecesarias(rasgos: RasgoObjeto[], conPericia: boolean) {
  return rasgosActivos(rasgos, conPericia).some(rasgo => rasgo.tipo === 'ADosManos') ? 2 : 1;
}
