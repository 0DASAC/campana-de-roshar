import { readFile } from 'node:fs/promises';
import pg from 'pg';
import { expect, it } from 'vitest';

it('repite la carga sin duplicar datos y restaura los campos del catálogo sin borrar objetos ajenos', async () => {
  if (!process.env.BASE_PRUEBAS || process.env.DATABASE_URL !== process.env.BASE_PRUEBAS) {
    throw new Error('Se necesita la base temporal de pruebas.');
  }
  const cliente = new pg.Client({ connectionString: process.env.BASE_PRUEBAS });
  const sql = await readFile(new URL('../../../prisma/semillas/catalogo.sql', import.meta.url), 'utf8');
  await cliente.connect();
  try {
    await cliente.query('BEGIN');
    const consultar = async () => (await cliente.query(`
      SELECT jsonb_build_object(
        'objetos', (SELECT jsonb_agg(to_jsonb(o) ORDER BY id) FROM "Objeto" o),
        'rasgos', (SELECT jsonb_agg(to_jsonb(r) ORDER BY id) FROM "Rasgo" r),
        'asignaciones', (SELECT jsonb_agg(to_jsonb(r) ORDER BY "objetoId", "deExperto", orden) FROM "ObjetoRasgo" r)
      ) AS datos
    `)).rows[0].datos;
    await cliente.query(sql);
    const inicial = await consultar();
    expect(inicial.objetos).toHaveLength(52);
    await cliente.query('UPDATE "Objeto" SET nombre = $1 WHERE id = $2', ['Nombre temporal', 'espada-larga']);
    await cliente.query(sql);
    expect(await consultar()).toEqual(inicial);
    await cliente.query(sql);
    expect(await consultar()).toEqual(inicial);
    await cliente.query(`INSERT INTO "Objeto" (id, nombre, tipo, imagen) VALUES ('objeto-ajeno', 'Objeto ajeno', 'Equipo', 'ajeno.svg')`);
    await cliente.query(sql);
    expect((await cliente.query(`SELECT nombre FROM "Objeto" WHERE id = 'objeto-ajeno'`)).rows).toEqual([{ nombre: 'Objeto ajeno' }]);
  } finally {
    await cliente.query('ROLLBACK');
    await cliente.end();
  }
});
