import type { FichaPersonaje } from '@roshar/contracts';
import { calcularHabilidad, type Atributo } from '@roshar/dominio';
import { Icono } from '../../componentes/Icono';
import { CasillaProteccion } from './CasillaProteccion';
import { PuntosHabilidad } from './PuntosHabilidad';
import { Campo, Etiqueta } from '../../componentes/Controles';
import type { Edicion } from '../formularios/edicion';
import { numeroOpcional } from '../modelos/modeloFicha';
import estilos from './GruposAtributos.module.css';

const grupos = [
  { nombre: 'Físico', icono: 'fisico', atributos: ['fuerza', 'velocidad'], defensa: 'defensaFisica', recurso: 'saludActual', maximo: 'saludMaxima', etiqueta: 'Salud' },
  { nombre: 'Cognitivo', icono: 'cognitivo', atributos: ['intelecto', 'voluntad'], defensa: 'defensaCognitiva', recurso: 'concentracionActual', maximo: 'concentracionMaxima', etiqueta: 'Concentración' },
  { nombre: 'Espiritual', icono: 'espiritual', atributos: ['discernimiento', 'presencia'], defensa: 'defensaEspiritual', recurso: 'investiduraActual', maximo: 'investiduraMaxima', etiqueta: 'Investidura' },
] as const;

const abreviaturas: Record<Atributo, string> = {
  fuerza: 'FUE', velocidad: 'VEL', intelecto: 'INT', voluntad: 'VOL', discernimiento: 'DIS', presencia: 'PRE',
};

type Propiedades = { ficha: FichaPersonaje; edicion?: Edicion };

function Recursos({ ficha, edicion, grupo }: Propiedades & { grupo: typeof grupos[number] }) {
  const { etiqueta, recurso, maximo } = grupo;
  return <div className={estilos.recursos}>
    <div className={estilos.recurso} role="group" aria-label={etiqueta}>
      <span>{etiqueta}</span>
      <span className={estilos.valoresRecurso}>
        {edicion ? <>
          <Campo {...edicion.registrar(recurso, { setValueAs: numeroOpcional })} type="number" aria-label={etiqueta + ' actual'} placeholder="—" />
          <span aria-hidden="true">/</span>
          <Campo {...edicion.registrar(maximo, { setValueAs: numeroOpcional })} type="number" aria-label={etiqueta + ' máxima'} placeholder="—" />
        </> : <strong aria-label={`${ficha[recurso] ?? 'Sin definir'} de ${ficha[maximo] ?? 'sin definir'}`}>
          {ficha[recurso] ?? '—'}/{ficha[maximo] ?? '—'}
        </strong>}
      </span>
    </div>
    {recurso === 'saludActual' && <CasillaProteccion campo="desvio" valor={ficha.desvio} edicion={edicion} />}
  </div>;
}

export function GruposAtributos({ ficha, edicion }: Propiedades) {
  function campoAtributo(atributo: Atributo) {
    return <Etiqueta className={estilos.atributo}>{atributo}
      {edicion
        ? <Campo required type="number" {...edicion.registrar(atributo, { valueAsNumber: true })} />
        : <strong>{ficha[atributo]}</strong>}
    </Etiqueta>;
  }

  return <div className={estilos.grupos}>
    {grupos.map(grupo => {
      const { nombre, icono, atributos, defensa } = grupo;
      return <section key={nombre} className={estilos[icono]}>
        <h2><Icono nombre={icono} tamano={23} />{nombre}</h2>
        <div className={estilos.atributos}>
          {campoAtributo(atributos[0])}
          <CasillaProteccion campo={defensa} valor={ficha[defensa]} edicion={edicion} />
          {campoAtributo(atributos[1])}
        </div>
        <Recursos ficha={ficha} edicion={edicion} grupo={grupo} />
        <ul>
          {ficha.habilidades.map((h, indice) => {
            if (!atributos.some(a => a === h.atributo)) return null;
            const base = Number.isFinite(ficha[h.atributo]) ? ficha[h.atributo] : 0;
            const total = calcularHabilidad(base, h.puntos);
            return <li key={h.id}>
              <strong title={base + ' de ' + h.atributo + ' + ' + h.puntos + ' puntos'}>{total >= 0 && '+'}{total}</strong>
              <span>{h.nombre} <small>{abreviaturas[h.atributo]}</small></span>
              <PuntosHabilidad habilidad={h} editar={!!edicion}
                cambiar={valor => edicion?.cambiar(`habilidades.${indice}.puntos`, valor)} />
            </li>;
          })}
        </ul>
      </section>;
    })}
  </div>;
}
