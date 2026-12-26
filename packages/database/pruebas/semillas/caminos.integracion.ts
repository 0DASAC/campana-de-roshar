import { PrismaPg } from '@prisma/adapter-pg';
import { expect, it } from 'vitest';
import { PrismaClient } from '../../src/generated/prisma/client';
import { cargarCaminos } from '../../src/semillas/caminos';

it('conserva Paso firme aislado y las tres conexiones del punto de unión de Asesino al repetir la semilla', async () => {
  if (!process.env.BASE_PRUEBAS || process.env.DATABASE_URL !== process.env.BASE_PRUEBAS) throw new Error('Se necesita la base temporal de pruebas.');
  const cliente = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.BASE_PRUEBAS }) });
  try {
    for (let repeticion = 0; repeticion < 2; repeticion++) {
      await cargarCaminos(cliente);
      const pasoFirme = await cliente.talento.findUniqueOrThrow({ where: { id: 'guerrero_duelista_i3' }, include: { conexionesA: true, conexionesB: true } });
      expect(pasoFirme.nombre).toBe('Paso firme');
      expect([...pasoFirme.conexionesA, ...pasoFirme.conexionesB]).toEqual([]);
      const extremos = ['cazador_asesino_d3', 'cazador_asesino_i3', 'cazador_asesino_i4'];
      const conexiones = await cliente.conexion.findMany({ where: { talentoAId: { in: extremos }, talentoBId: { in: extremos } } });
      expect(conexiones.map(c => [c.talentoAId, c.talentoBId]).sort()).toEqual([
        ['cazador_asesino_d3', 'cazador_asesino_i3'],
        ['cazador_asesino_d3', 'cazador_asesino_i4'],
        ['cazador_asesino_i3', 'cazador_asesino_i4'],
      ]);
      expect(await cliente.talento.findUnique({ where: { id: 'cazador_asesino_union' } })).toBeNull();
    }
  } finally {
    await cliente.$disconnect();
  }
}, 30000);
