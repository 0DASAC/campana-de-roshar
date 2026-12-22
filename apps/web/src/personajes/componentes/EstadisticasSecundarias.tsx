import type { FichaPersonaje } from '@roshar/contracts';
import {
  convertirDistancia, convertirPeso, formatearDados, unidadDistancia, unidadPeso,
  type UnidadDistancia, type UnidadPeso,
} from '@roshar/dominio';
import type { PreferenciasUnidades } from '../servicios/preferenciasUnidades';
import { Icono } from '../../componentes/Icono';
import { Selector } from '../../componentes/Controles';
import estilos from './EstadisticasSecundarias.module.css';

const nombres = { kg: 'Kilogramos', lb: 'Libras', m: 'Metros', pies: 'Pies' };
const abreviaturas = { kg: 'Kg', lb: 'Lb', m: 'm', pies: 'Ft' };
const formato = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 1 });

type Unidad = UnidadPeso | UnidadDistancia;
type Propiedades = {
  ficha: FichaPersonaje;
  preferencias: PreferenciasUnidades;
  cambiarUnidad: (cambio: Partial<PreferenciasUnidades>) => void;
};

function Medida<U extends Unidad>({ titulo, icono, valor, unidad, opciones, base, convertir, elegir }: {
  titulo: string;
  icono: 'peso' | 'movimiento' | 'cognitivo';
  valor: number | null;
  unidad: U;
  opciones: readonly U[];
  base: U;
  convertir: (valor: number, origen: U, destino: U) => number;
  elegir: (unidad: U) => void;
}) {
  // Solo se redondea la presentación. Cambiar de unidad conserva la medida original.
  const mostrado = valor === null ? null : Math.round(convertir(valor, base, unidad) * 10) / 10;
  return <div className={estilos.estadistica}>
    <h3><Icono nombre={icono} />{titulo}</h3>
    <div className={estilos.valorMedida}>
      <strong aria-live="polite">{mostrado === null ? '—' : formato.format(mostrado)}</strong>
      <span className={estilos.selectorUnidad}>
        <Selector aria-label={'Unidad de ' + titulo.toLowerCase()} title={nombres[unidad]} value={unidad}
          onChange={({ target }) => elegir(target.value as U)}>
          {opciones.map(opcion => <option key={opcion} value={opcion} aria-label={nombres[opcion]}>
            {abreviaturas[opcion]}
          </option>)}
        </Selector>
        <Icono nombre="abrir" tamano={15} />
      </span>
    </div>
  </div>;
}

export function EstadisticasSecundarias({ ficha, preferencias, cambiarUnidad }: Propiedades) {
  const { cantidadDadosRecuperacion: cantidad, carasDadoRecuperacion: caras } = ficha;
  return <section className={estilos.estadisticas} aria-label="Estadísticas secundarias">
    <Medida titulo="Capacidad de levantamiento" icono="peso"
      valor={ficha.capacidadLevantamientoKg} unidad={preferencias.levantamiento}
      opciones={unidadPeso.options} base="kg" convertir={convertirPeso}
      elegir={levantamiento => cambiarUnidad({ levantamiento })} />
    <Medida titulo="Movimiento" icono="movimiento"
      valor={ficha.movimientoMetros} unidad={preferencias.movimiento}
      opciones={unidadDistancia.options} base="m" convertir={convertirDistancia}
      elegir={movimiento => cambiarUnidad({ movimiento })} />
    <div className={estilos.estadistica}>
      <h3><Icono nombre="dado" />Dado de recuperación</h3>
      <strong>{cantidad === null || caras === null ? '—' : formatearDados({ cantidad, caras })}</strong>
    </div>
    <Medida titulo="Alcance de los sentidos" icono="cognitivo"
      valor={ficha.alcanceSentidosMetros} unidad={preferencias.alcance}
      opciones={unidadDistancia.options} base="m" convertir={convertirDistancia}
      elegir={alcance => cambiarUnidad({ alcance })} />
  </section>;
}
