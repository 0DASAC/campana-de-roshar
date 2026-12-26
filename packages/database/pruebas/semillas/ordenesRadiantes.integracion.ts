import { readFileSync } from 'node:fs';
import { PrismaPg } from '@prisma/adapter-pg';
import { expect, it } from 'vitest';
import { PrismaClient } from '../../src/generated/prisma/client';
import { cargarOrdenesRadiantes } from '../../src/semillas/ordenesRadiantes';
import type { PrincipalJson } from '../../src/semillas/principales';

const conexionesEsperadas = JSON.parse(readFileSync(new URL('./datos/conexionesOrdenesRadiantes.json', import.meta.url), 'utf8')) as Record<string, string[]>;

const datos = JSON.parse(readFileSync(new URL('../../prisma/semillas/ordenesRadiantes.json', import.meta.url), 'utf8')) as { ordenesRadiantes: PrincipalJson[] };

it('carga las nueve órdenes, conserva sus textos y repite la semilla sin duplicar talentos ni conexiones', async () => {
  if (!process.env.BASE_PRUEBAS || process.env.DATABASE_URL !== process.env.BASE_PRUEBAS) throw new Error('Se necesita la base temporal de pruebas.');
  const cliente = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.BASE_PRUEBAS }) });
  try {
    const caminos = await cliente.principal.count({ where: { tipo: 'camino' } });
    await cargarOrdenesRadiantes(cliente);
    const conexiones = await cliente.conexion.count();
    await cargarOrdenesRadiantes(cliente);
    expect(await cliente.principal.count({ where: { tipo: 'ordenRadiante' } })).toBe(9);
    expect(await cliente.principal.count({ where: { tipo: 'camino' } })).toBe(caminos);
    expect(await cliente.conexion.count()).toBe(conexiones);
    for (const orden of datos.ordenesRadiantes) {
      const guardada = await cliente.principal.findUniqueOrThrow({ where: { id: orden.id }, include: { talentos: true, especialidades: true } });
      expect(guardada.imagen).toBe(`/ordenes-radiantes/${orden.id}.png`);
      expect(guardada.especialidades).toHaveLength(orden.especialidades.length);
      const entradas = [orden.habilidadInicial, ...orden.especialidades.flatMap(e => Object.values(e.subramas).flat())];
      expect(guardada.talentos).toHaveLength(entradas.length);
      for (const entrada of entradas) expect(guardada.talentos.find(t => t.id === entrada.id)).toMatchObject({ nombre: entrada.titulo, texto: entrada.texto, tipoAccion: entrada.tipoAccion, prerrequisito: entrada.prerrequisito });
      const conexionesOrden = await cliente.conexion.findMany({ where: { principalId: orden.id } });
      const aristas = conexionesOrden.map(c => [c.talentoAId, c.talentoBId].sort().join('|')).sort();
      expect(aristas).toEqual(conexionesEsperadas[orden.id]);
    }
    const inicial = datos.ordenesRadiantes[0].habilidadInicial;
    await cliente.talento.update({ where: { id: inicial.id }, data: { texto: 'Temporal' } });
    await cargarOrdenesRadiantes(cliente);
    expect((await cliente.talento.findUniqueOrThrow({ where: { id: inicial.id } })).texto).toBe(inicial.texto);
  } finally {
    await cliente.$disconnect();
  }
}, 30000);
