import { Campo, Etiqueta } from '../../componentes/Controles';
import type { Edicion } from '../formularios/edicion';
import { numeroOpcional } from '../modelos/modeloFicha';
import estilos from './GruposAtributos.module.css';

const protecciones = {
  defensaFisica: 'Defensa física',
  defensaCognitiva: 'Defensa cognitiva',
  defensaEspiritual: 'Defensa espiritual',
  desvio: 'Desvío',
};

export function CasillaProteccion({ campo, valor, edicion }: {
  campo: keyof typeof protecciones;
  valor: number | null;
  edicion?: Edicion;
}) {
  const desvio = campo === 'desvio';
  return <Etiqueta className={desvio ? estilos.desvio : estilos.proteccion}>
    <span>{desvio ? 'Desvío' : 'Defensa'}</span>
    <span className={estilos.insignia}>
      <svg aria-hidden="true" viewBox="0 0 68 68" fill="var(--tono)" stroke="currentColor" strokeLinejoin="round">
        {desvio ? <>
          <path d="M3 20 34 5 65 20V57L59 63H9L3 57Z" strokeWidth="2" />
          <path d="M7 23 34 10 61 23V55L57 59H11L7 55Z" fill="var(--papel)" />
        </> : <>
          <path d="M3 11Q11 11 13 4H55Q57 11 65 11V32Q65 55 34 65Q3 55 3 32Z" strokeWidth="2" />
          <path d="M8 15Q14 14 16 9H52Q54 14 60 15V32Q60 51 34 60Q8 51 8 32Z" fill="var(--papel)" />
        </>}
      </svg>
      {edicion
        ? <Campo type="number" {...edicion.registrar(campo, { setValueAs: numeroOpcional })} aria-label={protecciones[campo]} placeholder="—" />
        : <strong>{valor ?? '—'}</strong>}
    </span>
  </Etiqueta>;
}
