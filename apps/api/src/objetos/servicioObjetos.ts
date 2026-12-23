// Reúne las propiedades de cada carta y sus rasgos en el orden impreso.
import { esquemaCatalogo } from '@roshar/contracts';
import { getDatabase } from '@roshar/database';

export async function listarObjetos() {
  const filas = await getDatabase().objeto.findMany({
    include: {
      arma: { omit: { objetoId: true } },
      armadura: { omit: { objetoId: true } },
      fabrial: { omit: { objetoId: true } },
      moneda: { omit: { objetoId: true } },
      recompensa: { omit: { objetoId: true } },
      rasgos: { select: { texto: true, deExperto: true }, orderBy: { orden: 'asc' } },
    },
    orderBy: [{ nombre: 'asc' }, { id: 'asc' }],
  });

  return esquemaCatalogo.parse(filas.map(({ arma, armadura, fabrial, moneda, recompensa, rasgos, ...objeto }) => {
    const datos = { ...objeto, ...armadura, ...fabrial, ...moneda, ...recompensa };
    const comunes = Object.fromEntries(Object.entries(datos).filter(([, valor]) => valor !== null));
    const atributos = arma || armadura ? {
      rasgos: rasgos.filter(fila => !fila.deExperto).map(fila => fila.texto),
      rasgosDeExperto: rasgos.filter(fila => fila.deExperto).map(fila => fila.texto),
    } : {};
    if (!arma) return { ...comunes, ...atributos };
    const { cantidadDados, carasDado, pericia, ...resto } = arma;
    return {
      ...comunes, ...atributos, ...resto,
      ...(fabrial && { subtipo: 'Arma' }),
      ...(pericia && { pericia }),
      dadoDeDanio: { cantidad: cantidadDados, caras: carasDado },
    };
  }));
}
