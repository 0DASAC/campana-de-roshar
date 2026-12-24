// Sincroniza las cartas por identificador y conserva los objetos ajenos al catálogo.
import type { PrismaClient } from '../generated/prisma/client';
import { objetos } from '../../prisma/semillas/objetos';

export async function cargarCatalogo(cliente: PrismaClient): Promise<void> {
  await cliente.$transaction(async transaccion => {
    for (const carta of objetos) {
      const { arma, armadura, rasgos, habilidades, ...objeto } = carta;
      await transaccion.objeto.upsert({
        where: { id: objeto.id },
        create: carta,
        update: {
          ...objeto,
          arma: arma && { upsert: { create: arma.create, update: arma.create } },
          armadura: armadura && { upsert: { create: armadura.create, update: armadura.create } },
          habilidades: { deleteMany: {}, ...habilidades },
          rasgos: { deleteMany: {}, ...rasgos },
        },
      });
      // Retira las estadísticas que ya no figuren en la carta.
      const where = { objetoId: objeto.id };
      if (!arma) await transaccion.arma.deleteMany({ where });
      if (!armadura) await transaccion.armadura.deleteMany({ where });
    }
  }, { timeout: 30000 });
}
