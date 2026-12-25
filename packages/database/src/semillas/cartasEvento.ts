// Sincroniza las cartas iniciales sin alterar los registros ajenos a las semillas.
import type { PrismaClient } from '../generated/prisma/client';
import { cartasEvento } from '../../prisma/semillas/cartasEvento';

export async function cargarCartasEvento(cliente: PrismaClient): Promise<void> {
  await cliente.$transaction(async transaccion => {
    for (const carta of cartasEvento) {
      await transaccion.cartaEvento.upsert({
        where: { id: carta.id },
        create: carta,
        update: carta,
      });
    }
  });
}
