import { PrismaPg } from '@prisma/adapter-pg';
import { expect, it } from 'vitest';
import { cartasEvento } from '../../prisma/semillas/cartasEvento';
import { PrismaClient } from '../../src/generated/prisma/client';
import { cargarCartasEvento } from '../../src/semillas/cartasEvento';

it('carga las cartas y restaura sus textos sin borrar cartas ajenas', async () => {
  if (!process.env.BASE_PRUEBAS || process.env.DATABASE_URL !== process.env.BASE_PRUEBAS) {
    throw new Error('Se necesita la base temporal de pruebas.');
  }
  const cliente = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.BASE_PRUEBAS }) });
  try {
    await cargarCartasEvento(cliente);
    expect(await cliente.cartaEvento.count()).toBe(52);
    expect(await cliente.cartaEvento.count({ where: { tipo: 'complicacion' } })).toBe(26);
    const carta = cartasEvento[0];
    await cliente.cartaEvento.update({ where: { id: carta.id }, data: { titulo: 'Temporal' } });
    await cliente.cartaEvento.create({ data: { ...carta, id: 'carta-ajena' } });
    await cargarCartasEvento(cliente);
    await cargarCartasEvento(cliente);
    expect(await cliente.cartaEvento.findUnique({ where: { id: carta.id } })).toEqual(carta);
    expect(await cliente.cartaEvento.count()).toBe(53);
  } finally {
    await cliente.cartaEvento.deleteMany({ where: { id: 'carta-ajena' } });
    await cliente.$disconnect();
  }
}, 30000);
