// Recupera exclusivamente las órdenes radiantes y sus árboles de talentos.
import { getDatabase } from '@roshar/database';
export function listarOrdenesRadiantes() {
  return getDatabase().principal.findMany({
    where: { tipo: 'ordenRadiante' }, orderBy: { nombre: 'asc' },
    include: { especialidades: { orderBy: { orden: 'asc' } }, talentos: { include: { conexionesA: true, conexionesB: true } } },
  });
}
