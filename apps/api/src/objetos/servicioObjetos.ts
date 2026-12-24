// Recupera las cartas con sus estadísticas, rasgos y habilidades en el orden de lectura.
import { esquemaCatalogo } from '@roshar/contracts';
import { getDatabase } from '@roshar/database';

export async function listarObjetos() {
  const filas = await getDatabase().objeto.findMany({
    include: {
      arma: { omit: { objetoId: true } },
      armadura: { omit: { objetoId: true } },
      rasgos: { omit: { objetoId: true }, orderBy: { orden: 'asc' } },
      habilidades: { omit: { objetoId: true }, orderBy: { orden: 'asc' } },
    },
    orderBy: [{ nombre: 'asc' }, { id: 'asc' }],
  });
  return esquemaCatalogo.parse(filas);
}
