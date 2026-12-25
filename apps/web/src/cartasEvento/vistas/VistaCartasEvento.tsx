import { Link } from 'react-router';
import type { CartaEvento } from '@roshar/contracts';
import { Aviso, Boton, CabeceraPagina, Etiqueta, Panel, Selector } from '../../componentes/Controles';
import { Icono } from '../../componentes/Icono';
import { IconoResultado } from '../../componentes/iconos/IconoResultado';
import { rutaInicio } from '../../rutas/rutas';
import combate from '../iconos/combate.svg';
import conversacion from '../iconos/conversacion.svg';
import empresa from '../iconos/empresa.svg';
import estilos from './VistaCartasEvento.module.css';

type Props = {
  cartas: CartaEvento[] | null; error: boolean; tipo: CartaEvento['tipo']; id: string;
  alCambiarTipo: (tipo: CartaEvento['tipo']) => void; alSeleccionar: (id: string) => void; alReintentar: () => void;
};
export function VistaCartasEvento({ cartas, error, tipo, id, alCambiarTipo, alSeleccionar, alReintentar }: Props) {
  const filtradas = cartas?.filter(carta => carta.tipo === tipo) ?? [];
  const carta = filtradas.find(entrada => entrada.id === id);
  return <>
    <CabeceraPagina antetitulo="El Archivo de las Tormentas"><h1>Complicaciones y oportunidades</h1></CabeceraPagina>
    <Panel className={estilos.contenido}>
      <Link to={rutaInicio}>Enciclopedia</Link>
      {error && <Aviso error>No se pudieron cargar las cartas. <Boton onClick={alReintentar}>Reintentar</Boton></Aviso>}
      {!error && !cartas && <Aviso>Cargando cartas…</Aviso>}
      {cartas && <>
        <Etiqueta htmlFor="tipo-carta">Tipo de carta</Etiqueta>
        <Selector id="tipo-carta" value={tipo} onChange={evento => alCambiarTipo(evento.target.value as CartaEvento['tipo'])}>
          <option value="complicacion">Complicación</option><option value="oportunidad">Oportunidad</option>
        </Selector>
        {filtradas.length === 0 ? <Aviso>No hay cartas de este tipo.</Aviso> :
          <div className={estilos.registro}>
            <table aria-label="Catálogo de cartas">
              <thead><tr><th>Carta</th><th>Tipo</th></tr></thead>
              <tbody>{filtradas.map(entrada => <tr key={entrada.id}>
                <td><button type="button" aria-expanded={id === entrada.id} onClick={() => alSeleccionar(id === entrada.id ? '' : entrada.id)}>
                  <IconoResultado tipo={entrada.tipo} tamano={40} decorativo />{entrada.titulo}
                </button></td>
                <td>{entrada.tipo === 'complicacion' ? 'Complicación' : 'Oportunidad'} <Icono nombre="abrir" /></td>
              </tr>)}</tbody>
            </table>
          </div>}
        {carta && <article className={estilos.carta}>
          <header><IconoResultado tipo={carta.tipo} decorativo /><div><p>{tipo === 'complicacion' ? 'Complicación' : 'Oportunidad'}</p><h2>{carta.titulo}</h2></div></header>
          {([['Combate', combate, carta.textos.combate], ['Conversación', conversacion, carta.textos.conversacion], ['Empresa', empresa, carta.textos.empresa]] as const).map(([nombre, icono, texto]) =>
            <section key={nombre}><h3><img src={icono} alt="" />{nombre}</h3><p>{texto}</p></section>)}
        </article>}
      </>}
    </Panel>
  </>;
}
