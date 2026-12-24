// Formatea estadísticas y modificadores de pericia en las unidades elegidas.
import { convertirDistancia, formatearDados, manosNecesarias, nombresRasgos,
  type RasgoObjeto, type UnidadDistancia } from '@roshar/dominio';
import type { Objeto } from '@roshar/contracts';

const danios = { Laceracion: 'laceración', Vital: 'vital', Golpe: 'golpe', Espiritual: 'espiritual' };
const numero = new Intl.NumberFormat('es', { maximumFractionDigits: 1 });

function distancia(metros: number, unidad: UnidadDistancia) {
  return numero.format(convertirDistancia(metros, 'm', unidad));
}

function alcance(arma: NonNullable<Objeto['arma']>, unidad: UnidadDistancia) {
  if (arma.alcanceMetros === null) return 'Cuerpo a cuerpo';
  const base = distancia(arma.alcanceMetros, unidad);
  return arma.alcanceMaximoMetros === null ? 'Cuerpo a cuerpo [+' + base + ' ' + unidad + ']'
    : 'A distancia [' + base + '/' + distancia(arma.alcanceMaximoMetros, unidad) + ' ' + unidad + ']';
}

function mostrarRasgo(rasgo: RasgoObjeto, unidad: UnidadDistancia, valor = rasgo.valor) {
  const nombre = nombresRasgos[rasgo.tipo];
  if (valor === null) return nombre;
  if (rasgo.tipo === 'AlcanceCuerpoACuerpo') return nombre + ' [+' + distancia(valor, unidad) + ' ' + unidad + ']';
  if (rasgo.valorSecundario !== null) {
    return nombre + ' [' + distancia(valor, unidad) + '/' + distancia(rasgo.valorSecundario, unidad) + ' ' + unidad + ']';
  }
  return nombre + ' [' + valor + ']';
}

export function caracteristicas(objeto: Objeto) {
  const datos: Record<string, string> = {};
  if (objeto.arma) {
    const { cantidadDados, carasDado, tipoDeDanio } = objeto.arma;
    datos['Daño'] = formatearDados({ cantidad: cantidadDados, caras: carasDado }) + ' ' + danios[tipoDeDanio];
  }
  if (objeto.armadura) datos['Desvío'] = String(objeto.armadura.desvio);
  if (objeto.cargasMaximas) datos['Cargas'] = String(objeto.cargasMaximas);
  if (objeto.usosMaximos) datos['Usos'] = String(objeto.usosMaximos);
  if (objeto.marcos) datos['Valor'] = objeto.marcos + ' marcos';
  return datos;
}

export function detalles(objeto: Objeto, unidad: UnidadDistancia = 'm') {
  const datos: Record<string, string> = {};
  if (objeto.arma) {
    datos['Habilidad'] = objeto.arma.habilidad;
    datos['Alcance'] = alcance(objeto.arma, unidad);
    const normal = manosNecesarias(objeto.rasgos, false);
    const experto = manosNecesarias(objeto.rasgos, true);
    datos['Manos'] = normal === experto ? String(normal) : normal + ' · Con pericia ' + experto;
    if (objeto.arma.pericia) datos['Pericia'] = objeto.arma.pericia;
  }
  const normales: string[] = [];
  const expertos: string[] = [];
  for (const rasgo of objeto.rasgos) {
    const nombre = mostrarRasgo(rasgo, unidad);
    if (rasgo.condicion !== 'SoloConPericia') normales.push(nombre);
    if (rasgo.condicion === 'SoloConPericia') expertos.push(nombre);
    if (rasgo.condicion === 'SoloSinPericia') expertos.push('Pierde el rasgo ' + nombre);
    if (rasgo.valorExperto !== null) expertos.push(mostrarRasgo(rasgo, unidad, rasgo.valorExperto));
  }
  if (normales.length) datos['Rasgos'] = normales.join(', ');
  if (expertos.length) datos['Rasgos de experto'] = expertos.join(', ');
  return datos;
}

export function resumen(objeto: Objeto) {
  const valores = Object.entries(caracteristicas(objeto)).map(([clave, valor]) => clave + ' ' + valor);
  return valores.join(' · ') || objeto.subcategoria || (objeto.habilidades.length ? 'Con reglas de uso' : 'Uso general');
}
