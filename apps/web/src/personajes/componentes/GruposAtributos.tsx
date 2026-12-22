import type { FichaPersonaje } from '@roshar/contracts';
import { calcularHabilidad, type Atributo } from '@roshar/dominio';
import { Icono } from '../../componentes/Icono';
import { CasillaProteccion } from './CasillaProteccion';
import { PuntosHabilidad } from './PuntosHabilidad';
import { Etiqueta } from '../../componentes/Controles';
import estilos from './GruposAtributos.module.css';

const grupos = [
  { nombre: 'Físico', icono: 'fisico', atributos: ['fuerza', 'velocidad'], defensa: 'defensaFisica', recurso: 'saludActual', maximo: 'saludMaxima', etiqueta: 'Salud' },
  { nombre: 'Cognitivo', icono: 'cognitivo', atributos: ['intelecto', 'voluntad'], defensa: 'defensaCognitiva', recurso: 'concentracionActual', maximo: 'concentracionMaxima', etiqueta: 'Concentración' },
  { nombre: 'Espiritual', icono: 'espiritual', atributos: ['discernimiento', 'presencia'], defensa: 'defensaEspiritual', recurso: 'investiduraActual', maximo: 'investiduraMaxima', etiqueta: 'Investidura' },
] as const;

const abreviaturas: Record<Atributo, string> = {
  fuerza: 'FUE', velocidad: 'VEL', intelecto: 'INT', voluntad: 'VOL', discernimiento: 'DIS', presencia: 'PRE',
};

type Propiedades = { ficha: FichaPersonaje };

function Recursos({ ficha, grupo }: Propiedades & { grupo: typeof grupos[number] }) {
  const { etiqueta, recurso, maximo } = grupo;
  return <div className={estilos.recursos}>
    <div className={estilos.recurso} role="group" aria-label={etiqueta}>
      <span>{etiqueta}</span>
      <span className={estilos.valoresRecurso}>
        <strong aria-label={`${ficha[recurso] ?? 'Sin definir'} de ${ficha[maximo] ?? 'sin definir'}`}>
          {ficha[recurso] ?? '—'}/{ficha[maximo] ?? '—'}
        </strong>
      </span>
    </div>
    {recurso === 'saludActual' && <CasillaProteccion campo="desvio" valor={ficha.desvio} />}
  </div>;
}

export function GruposAtributos({ ficha }: Propiedades) {
  function campoAtributo(atributo: Atributo) {
    return <Etiqueta className={estilos.atributo}>{atributo}
      <strong>{ficha[atributo]}</strong>
    </Etiqueta>;
  }

  return <div className={estilos.grupos}>
    {grupos.map(grupo => {
      const { nombre, icono, atributos, defensa } = grupo;
      return <section key={nombre} className={estilos[icono]}>
        <h2><Icono nombre={icono} tamano={23} />{nombre}</h2>
        <div className={estilos.atributos}>
          {campoAtributo(atributos[0])}
          <CasillaProteccion campo={defensa} valor={ficha[defensa]} />
          {campoAtributo(atributos[1])}
        </div>
        <Recursos ficha={ficha} grupo={grupo} />
        <ul>
          {ficha.habilidades.map(h => {
            if (!atributos.some(a => a === h.atributo)) return null;
            const base = Number.isFinite(ficha[h.atributo]) ? ficha[h.atributo] : 0;
            const total = calcularHabilidad(base, h.puntos);
            return <li key={h.id}>
              <strong title={base + ' de ' + h.atributo + ' + ' + h.puntos + ' puntos'}>{total >= 0 && '+'}{total}</strong>
              <span>{h.nombre} <small>{abreviaturas[h.atributo]}</small></span>
              <PuntosHabilidad habilidad={h} />
            </li>;
          })}
        </ul>
      </section>;
    })}
  </div>;
}
