import type { CartaEvento } from '@roshar/contracts';
import { MarcoCarta } from '../../componentes/MarcoCarta';
import { IconoResultado } from '../../componentes/iconos/IconoResultado';
import combate from '../iconos/combate.svg';
import conversacion from '../iconos/conversacion.svg';
import empresa from '../iconos/empresa.svg';
import estilos from './VistaCartaEvento.module.css';

const contextos = [
  ['combate', 'Combate', combate],
  ['conversacion', 'Conversación', conversacion],
  ['empresa', 'Empresa', empresa],
] as const;

export function VistaCartaEvento({ carta, alCerrar }: { carta: CartaEvento; alCerrar: () => void }) {
  const complicacion = carta.tipo === 'complicacion';
  const tipo = <>
    <IconoResultado tipo={carta.tipo} tamano={32} decorativo />
    {complicacion ? 'Complicación' : 'Oportunidad'}
  </>;

  return <div className={complicacion ? estilos.complicacion : undefined}>
    <MarcoCarta titulo={carta.titulo} tipo={tipo} alCerrar={alCerrar}>
      <div className={estilos.contextos}>
        {contextos.map(([clave, nombre, icono]) =>
          <section key={clave}>
            <h3><img src={icono} alt="" />{nombre}</h3>
            <p>{carta.textos[clave]}</p>
          </section>)}
      </div>
    </MarcoCarta>
  </div>;
}
