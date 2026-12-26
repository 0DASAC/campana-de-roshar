// Recupera los caminos heroicos y sus talentos para la enciclopedia.
import { getDatabase } from '@roshar/database';
export function listarCaminos() {
  return getDatabase().principal.findMany({ where: { tipo: 'camino' }, orderBy: { nombre: 'asc' }, include: { especialidades: { orderBy: { orden: 'asc' } }, talentos: { include: { conexionesA: true, conexionesB: true } } } });
}
