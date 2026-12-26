// Sincroniza los estados iniciales y conserva las cartas ajenas a las semillas.
import type { PrismaClient } from '../generated/prisma/client';
import { cartasEstado } from '../../prisma/semillas/cartasEstado';
export async function cargarCartasEstado(cliente: PrismaClient): Promise<void> {
  await cliente.$transaction(async transaccion => {
    for (const carta of cartasEstado) {
      await transaccion.cartaEstado.upsert({ where: { id: carta.id }, create: carta, update: carta });
    }
  });
}
