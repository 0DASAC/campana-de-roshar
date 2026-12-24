// Sincroniza el catálogo editable en JSON sin duplicar objetos ni modificar entradas ajenas.
import { readFile } from 'node:fs/promises';
import type { Prisma, PrismaClient } from '../generated/prisma/client';

type DatosObjeto = Prisma.ObjetoCreateManyInput & {
  arma?: Prisma.ArmaCreateWithoutObjetoInput;
  armadura?: Prisma.ArmaduraCreateWithoutObjetoInput;
  rasgos: Prisma.RasgoObjetoCreateManyObjetoInput[];
  habilidades: Prisma.HabilidadObjetoCreateManyObjetoInput[];
};

type DatosCatalogo = { objetos: DatosObjeto[] };

export async function cargarCatalogo(cliente: PrismaClient): Promise<void> {
  const datos = JSON.parse(await readFile(new URL('../../prisma/semillas/catalogo.json', import.meta.url), 'utf8')) as DatosCatalogo;
  await cliente.$transaction(async transaccion => {
    for (const entrada of datos.objetos) {
      const { arma, armadura, rasgos, habilidades, ...objeto } = entrada;
      const relaciones = {
        arma: arma && { upsert: { create: arma, update: arma } },
        armadura: armadura && { upsert: { create: armadura, update: armadura } },
      };
      await transaccion.objeto.upsert({
        where: { id: objeto.id },
        create: {
          ...objeto,
          arma: arma && { create: arma },
          armadura: armadura && { create: armadura },
          habilidades: { createMany: { data: habilidades } },
          rasgos: { createMany: { data: rasgos } },
        },
        update: {
          ...objeto, ...relaciones,
          habilidades: { deleteMany: {}, createMany: { data: habilidades } },
          rasgos: { deleteMany: {}, createMany: { data: rasgos } },
        },
      });
      // Quitar una propiedad del JSON también retira su relación del catálogo.
      const where = { objetoId: objeto.id };
      if (!arma) await transaccion.arma.deleteMany({ where });
      if (!armadura) await transaccion.armadura.deleteMany({ where });
    }
  }, { timeout: 30000 });
}
