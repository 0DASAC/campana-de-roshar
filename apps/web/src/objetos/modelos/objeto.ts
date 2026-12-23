// Prepara las características de la tabla y el detalle de cada carta.
import { formatearDados } from '@roshar/dominio';
import type { Objeto } from '@roshar/contracts';

export function caracteristicas(objeto: Objeto) {
  const datos: Record<string, string> = {};
  if ('dadoDeDanio' in objeto) datos['Daño'] = formatearDados(objeto.dadoDeDanio) + ' ' + objeto.tipoDeDanio;
  if (objeto.tipo === 'Armadura') datos['Desvío'] = String(objeto.desvio);
  if ('cargas' in objeto && objeto.cargas !== undefined) datos['Cargas'] = String(objeto.cargas);
  if (objeto.tipo === 'Moneda') datos['Valor'] = objeto.marcos + ' marcos';
  if (objeto.tipo === 'Recompensa') datos['Rango'] = String(objeto.rango);
  return datos;
}

export function detalles(objeto: Objeto) {
  const datos: Record<string, string> = {};
  if ('dadoDeDanio' in objeto) {
    datos['Habilidad'] = objeto.habilidad;
    datos['Alcance'] = objeto.alcance;
    datos['Manos'] = objeto.manosNecesarias === objeto.manosConPericia
      ? String(objeto.manosNecesarias)
      : objeto.manosNecesarias + ' · Con pericia ' + objeto.manosConPericia;
    if (objeto.pericia) datos['Pericia'] = objeto.pericia;
  }
  if ('rasgos' in objeto) {
    datos['Rasgos'] = objeto.rasgos.join(', ') || '—';
    datos['Rasgos de experto'] = objeto.rasgosDeExperto.join(', ') || '—';
  }
  return datos;
}

export function resumen(objeto: Objeto) {
  if (objeto.tipo === 'Equipo') return objeto.reglas ? 'Con reglas de uso' : 'Uso general';
  return Object.entries(caracteristicas(objeto)).map(([clave, valor]) => clave + ' ' + valor).join(' · ');
}
