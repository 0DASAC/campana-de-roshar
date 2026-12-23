// Define las unidades admitidas y las conversiones de distancia y peso.
import { z } from 'zod';

export const medida = z.number().nonnegative();
export const unidadPeso = z.enum(['kg', 'lb']);
export const unidadDistancia = z.enum(['m', 'pies']);
export type UnidadPeso = z.infer<typeof unidadPeso>;
export type UnidadDistancia = z.infer<typeof unidadDistancia>;

const kilogramosPorLibra = 0.45359237;
const metrosPorPie = 0.3048;

export function convertirPeso(valor: number, origen: UnidadPeso, destino: UnidadPeso) {
  if (origen === destino) return valor;
  return origen === 'kg' ? valor / kilogramosPorLibra : valor * kilogramosPorLibra;
}

export function convertirDistancia(valor: number, origen: UnidadDistancia, destino: UnidadDistancia) {
  if (origen === destino) return valor;
  return origen === 'm' ? valor / metrosPorPie : valor * metrosPorPie;
}
