// Define los dados admitidos y su representación como cantidad y caras.
import { z } from 'zod';

export const carasDado = [4, 6, 8, 10, 12, 20] as const;

export const esquemaDados = z.object({
  cantidad: z.int32().positive(),
  caras: z.literal(carasDado),
});

export type Dados = z.infer<typeof esquemaDados>;
export type CarasDado = Dados['caras'];

export function formatearDados({ cantidad, caras }: Dados) {
  return `${cantidad}d${caras}`;
}
