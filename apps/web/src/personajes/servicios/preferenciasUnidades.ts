// Lee y conserva en el navegador las preferencias de unidades para las fichas.
import { unidadDistancia, unidadPeso, type UnidadDistancia, type UnidadPeso } from '@roshar/dominio';

export type PreferenciasUnidades = {
  levantamiento: UnidadPeso;
  movimiento: UnidadDistancia;
  alcance: UnidadDistancia;
};

const clave = 'roshar.unidades';
const metricas: PreferenciasUnidades = { levantamiento: 'kg', movimiento: 'm', alcance: 'm' };

export function leerUnidades(): PreferenciasUnidades {
  try {
    const datos = JSON.parse(localStorage.getItem(clave) ?? '{}');
    return {
      levantamiento: unidadPeso.catch(metricas.levantamiento).parse(datos.levantamiento),
      movimiento: unidadDistancia.catch(metricas.movimiento).parse(datos.movimiento),
      alcance: unidadDistancia.catch(metricas.alcance).parse(datos.alcance),
    };
  } catch {
    return metricas;
  }
}

export function guardarUnidades(unidades: PreferenciasUnidades) {
  try {
    localStorage.setItem(clave, JSON.stringify(unidades));
    return true;
  } catch {
    return false;
  }
}
