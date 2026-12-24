import type { FichaPersonaje } from '@roshar/contracts';
import { Etiqueta, Panel } from '../../componentes/Controles';
import type { PreferenciasUnidades } from '../servicios/preferenciasUnidades';
import { GruposAtributos } from './GruposAtributos';
import { EstadisticasSecundarias } from './EstadisticasSecundarias';
import identidad from './Identidad.module.css';

type Propiedades = {
  ficha: FichaPersonaje;
  preferencias: PreferenciasUnidades;
  cambiarUnidad: (cambio: Partial<PreferenciasUnidades>) => void;
};

export function ResumenFicha({ ficha, preferencias, cambiarUnidad }: Propiedades) {
  return <>
    <Panel className={identidad.campos}>
      <Etiqueta>Nivel<strong>{ficha.nivel}</strong></Etiqueta>
      <Etiqueta>Jugador<strong>{ficha.nombreJugador || '—'}</strong></Etiqueta>
      <Etiqueta>Ascendencia<strong>{ficha.ascendencia || '—'}</strong></Etiqueta>
      <Etiqueta>Caminos<strong>{ficha.caminos.join(', ') || '—'}</strong></Etiqueta>
    </Panel>
    <GruposAtributos ficha={ficha} />
    <EstadisticasSecundarias ficha={ficha} preferencias={preferencias} cambiarUnidad={cambiarUnidad} />
  </>;
}
