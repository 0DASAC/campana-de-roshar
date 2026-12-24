// Sincroniza el catálogo editable en JSON sin duplicar objetos ni modificar entradas ajenas.
import { readFile } from 'node:fs/promises';
import type { Prisma, PrismaClient } from '../generated/prisma/client';

type DatosObjeto = Prisma.ObjetoCreateManyInput & {
  arma?: Prisma.ArmaCreateWithoutObjetoInput;
  armadura?: Prisma.ArmaduraCreateWithoutObjetoInput;
  fabrial?: Prisma.FabrialCreateWithoutObjetoInput;
  moneda?: Prisma.MonedaCreateWithoutObjetoInput;
  recompensa?: Prisma.RecompensaCreateWithoutObjetoInput;
  rasgos: Prisma.ObjetoRasgoCreateManyObjetoInput[];
};

type DatosCatalogo = {
  rasgos: Prisma.RasgoCreateManyInput[];
  objetos: DatosObjeto[];
};

export async function cargarCatalogo(cliente: PrismaClient): Promise<void> {
  const datos = JSON.parse(await readFile(new URL('../../prisma/semillas/catalogo.json', import.meta.url), 'utf8')) as DatosCatalogo;
  await cliente.$transaction(async transaccion => {
    for (const rasgo of datos.rasgos) {
      await transaccion.rasgo.upsert({ where: { id: rasgo.id }, create: rasgo, update: rasgo });
    }
    for (const entrada of datos.objetos) {
      const { arma, armadura, fabrial, moneda, recompensa, rasgos, ...objeto } = entrada;
      const relaciones = {
        arma: arma && { upsert: { create: arma, update: arma } },
        armadura: armadura && { upsert: { create: armadura, update: armadura } },
        fabrial: fabrial && { upsert: { create: fabrial, update: fabrial } },
        moneda: moneda && { upsert: { create: moneda, update: moneda } },
        recompensa: recompensa && { upsert: { create: recompensa, update: recompensa } },
      };
      await transaccion.objeto.upsert({
        where: { id: objeto.id },
        create: {
          ...objeto,
          arma: arma && { create: arma },
          armadura: armadura && { create: armadura },
          fabrial: fabrial && { create: fabrial },
          moneda: moneda && { create: moneda },
          recompensa: recompensa && { create: recompensa },
          rasgos: { createMany: { data: rasgos } },
        },
        update: { ...objeto, ...relaciones, rasgos: { deleteMany: {}, createMany: { data: rasgos } } },
      });
      // Quitar una propiedad del JSON también retira su relación del catálogo.
      const where = { objetoId: objeto.id };
      if (!arma) await transaccion.arma.deleteMany({ where });
      if (!armadura) await transaccion.armadura.deleteMany({ where });
      if (!fabrial) await transaccion.fabrial.deleteMany({ where });
      if (!moneda) await transaccion.moneda.deleteMany({ where });
      if (!recompensa) await transaccion.recompensa.deleteMany({ where });
    }
  }, { timeout: 30000 });
}
