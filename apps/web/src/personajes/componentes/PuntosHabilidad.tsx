import type { FichaPersonaje } from '@roshar/contracts';
import { maximoPuntosHabilidad } from '@roshar/dominio';
import estilos from './GruposAtributos.module.css';

const rangos = Array.from({ length: maximoPuntosHabilidad }, (_, i) => i + 1);

type Habilidad = FichaPersonaje['habilidades'][number];

export function PuntosHabilidad({ habilidad, editar, cambiar }: {
  habilidad: Habilidad; editar: boolean; cambiar: (valor: number) => void;
}) {
  return <span className={estilos.puntos} role="group" aria-label={habilidad.puntos + ' de ' + maximoPuntosHabilidad + ' puntos'}>
    {rangos.map(numero => {
      const marcado = numero <= habilidad.puntos;
      const valor = numero === habilidad.puntos ? numero - 1 : numero;
      return editar
        ? <button key={numero} type="button" aria-pressed={marcado}
            aria-label={habilidad.nombre + ', asignar ' + valor + (valor === 1 ? ' punto' : ' puntos')}
            onClick={() => cambiar(valor)} />
        : <span key={numero} className={marcado ? estilos.lleno : ''} />;
    })}
  </span>;
}
