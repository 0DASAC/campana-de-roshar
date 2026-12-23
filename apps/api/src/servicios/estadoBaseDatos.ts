// Comprueba la disponibilidad de PostgreSQL mediante una consulta mínima.
import { getDatabase } from '@roshar/database';

export async function comprobarBaseDatos(): Promise<void> {
  await getDatabase().$queryRaw`SELECT 1`;
}
