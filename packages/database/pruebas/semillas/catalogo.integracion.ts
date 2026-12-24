import { objetos } from '../../prisma/semillas/objetos';
import { PrismaPg } from '@prisma/adapter-pg';
import { expect, it } from 'vitest';
import { PrismaClient } from '../../src/generated/prisma/client';
import { cargarCatalogo } from '../../src/semillas/catalogo';

it('carga las semillas sin duplicados y restaura propiedades y rasgos sin borrar objetos ajenos', async () => {
  if (!process.env.BASE_PRUEBAS || process.env.DATABASE_URL !== process.env.BASE_PRUEBAS) {
    throw new Error('Se necesita la base temporal de pruebas.');
  }
  const cliente = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.BASE_PRUEBAS }) });
  const consultar = () => cliente.objeto.findMany({
    where: { id: { not: 'objeto-ajeno' } },
    orderBy: { id: 'asc' },
    include: { arma: true, armadura: true, habilidades: { orderBy: { orden: 'asc' } },
      rasgos: { orderBy: { orden: 'asc' } } },
  });
  try {
    await cargarCatalogo(cliente);
    const inicial = await consultar();
    expect(inicial).toHaveLength(52);
    expect(inicial.map(o => o.id)).toEqual(objetos.map(o => o.id).sort());
    const monedas = inicial.filter(objeto => objeto.categoria === 'Moneda');
    expect(monedas).toHaveLength(5);
    for (const objeto of monedas) {
      expect(objeto.descripcion).toBeTruthy();
      expect(objeto.marcos).toBeGreaterThan(0);
    }
    expect(inicial.find(o => o.id === 'armadura-esquirlada')?.habilidades).toHaveLength(5);
    expect(inicial.find(o => o.id === 'espada-larga')?.rasgos[0]).toMatchObject({
      tipo: 'ADosManos', condicion: 'SoloSinPericia',
    });
    await cliente.objeto.update({ where: { id: 'espada-larga' }, data: {
      nombre: 'Nombre temporal', arma: { update: { cantidadDados: 2 } }, rasgos: { deleteMany: {} },
    } });
    await cargarCatalogo(cliente);
    expect(await consultar()).toEqual(inicial);
    await cargarCatalogo(cliente);
    expect(await consultar()).toEqual(inicial);
    await cliente.objeto.create({ data: { id: 'objeto-ajeno', nombre: 'Objeto ajeno', categoria: 'Equipo', imagen: 'ajeno.svg' } });
    await cargarCatalogo(cliente);
    expect(await cliente.objeto.findUnique({ where: { id: 'objeto-ajeno' } })).toMatchObject({ nombre: 'Objeto ajeno' });
  } finally {
    await cliente.objeto.deleteMany({ where: { id: 'objeto-ajeno' } });
    await cliente.$disconnect();
  }
}, 30000);
