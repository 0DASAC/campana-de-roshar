import type { FichaPersonaje } from '@roshar/contracts';
import { maximoPuntosHabilidad } from '@roshar/dominio';
import estilos from './GruposAtributos.module.css';

const rangos = Array.from({ length: maximoPuntosHabilidad }, (_, i) => i + 1);

type Habilidad = FichaPersonaje['habilidades'][number];

export function PuntosHabilidad({ habilidad }: { habilidad: Habilidad }) {
  return <span className={estilos.puntos} role="group" aria-label={habilidad.puntos + ' de ' + maximoPuntosHabilidad + ' puntos'}>
    {rangos.map(numero => <span key={numero} className={numero <= habilidad.puntos ? estilos.lleno : ''} />)}
  </span>;
}
