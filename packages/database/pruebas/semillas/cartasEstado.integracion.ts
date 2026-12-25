import { PrismaPg } from '@prisma/adapter-pg';
import { expect, it } from 'vitest';
import { PrismaClient } from '../../src/generated/prisma/client';
import { cartasEstado } from '../../prisma/semillas/cartasEstado';
import { cargarCartasEstado } from '../../src/semillas/cartasEstado';

it('restaura los estados sembrados y conserva cartas ajenas', async () => {
  if (!process.env.BASE_PRUEBAS || process.env.DATABASE_URL !== process.env.BASE_PRUEBAS) throw new Error('Se necesita la base temporal de pruebas.');
  const cliente = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.BASE_PRUEBAS }) });
  try {
    await cargarCartasEstado(cliente);
    expect(await cliente.cartaEstado.count()).toBe(14);
    expect(await cliente.cartaEstado.count({ where: { tipo: 'ventaja' } })).toBe(4);
    const carta = cartasEstado[0];
    await cliente.cartaEstado.update({ where: { id: carta.id }, data: { texto: 'Temporal' } });
    await cliente.cartaEstado.create({ data: { ...carta, id: 'ajena' } });
    await cargarCartasEstado(cliente);
    await cargarCartasEstado(cliente);
    expect(await cliente.cartaEstado.findUnique({ where: { id: carta.id } })).toEqual(carta);
    expect(await cliente.cartaEstado.count()).toBe(15);
  } finally {
    await cliente.cartaEstado.deleteMany({ where: { id: 'ajena' } });
    await cliente.$disconnect();
  }
}, 30000);
