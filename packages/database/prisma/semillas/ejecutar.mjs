// Carga el catálogo completo de forma atómica sin duplicar sus registros.
import '../../src/env.ts';
import { readFile } from 'node:fs/promises';
import pg from 'pg';

const conexion = process.env.DIRECT_URL ?? process.env.DATABASE_URL;
if (!conexion) throw new Error('Configura DIRECT_URL o DATABASE_URL para cargar el catálogo.');
const cliente = new pg.Client({ connectionString: conexion });
await cliente.connect();
try {
  await cliente.query('BEGIN');
  await cliente.query(await readFile(new URL('./catalogo.sql', import.meta.url), 'utf8'));
  await cliente.query('COMMIT');
} catch (error) {
  await cliente.query('ROLLBACK');
  throw error;
} finally {
  await cliente.end();
}
