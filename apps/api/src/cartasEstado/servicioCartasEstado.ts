// Recupera y valida los estados disponibles en el catálogo.
import { esquemaCartasEstado } from '@roshar/contracts';
import { getDatabase } from '@roshar/database';
export async function listarCartasEstado() {
  return esquemaCartasEstado.parse(await getDatabase().cartaEstado.findMany({ orderBy: [{ nombre: 'asc' }, { id: 'asc' }] }));
}
