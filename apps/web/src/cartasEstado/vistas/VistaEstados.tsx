import { Link } from 'react-router';
import type { CartaEstado } from '@roshar/contracts';
import { Aviso, Boton, CabeceraPagina, Dialogo, Etiqueta, Panel, Selector } from '../../componentes/Controles';
import { Icono } from '../../componentes/Icono';
import { IconoEstado } from '../../componentes/iconos/IconoEstado';
import { MarcoCarta } from '../../componentes/MarcoCarta';
import { rutaInicio } from '../../rutas/rutas';
import estilos from '../../cartasEvento/vistas/VistaCartasEvento.module.css';
import estilosCarta from './VistaEstados.module.css';
export type FiltroEstado = CartaEstado['tipo'] | 'todos';
type Props = { cartas: CartaEstado[] | null; error: boolean; tipo: FiltroEstado; id: string;
  alCambiarTipo: (tipo: FiltroEstado) => void; alSeleccionar: (id: string) => void; alReintentar: () => void };
export function VistaEstados({ cartas, error, tipo, id, alCambiarTipo, alSeleccionar, alReintentar }: Props) {
  const filtradas = cartas?.filter(carta => tipo === 'todos' || carta.tipo === tipo) ?? [];
  const carta = filtradas.find(entrada => entrada.id === id);
  const cerrar = () => alSeleccionar('');
  return <><CabeceraPagina antetitulo="El Archivo de las Tormentas"><h1>Estados</h1></CabeceraPagina>
    <Panel className={estilos.registro}>
      <div className={estilos.barra}><Link to={rutaInicio}>Enciclopedia</Link>
        {cartas && <Etiqueta className={estilos.filtro}>Tipo de carta
          <Selector value={tipo} onChange={evento => alCambiarTipo(evento.target.value as FiltroEstado)}>
            <option value="todos">Todos</option><option value="ventaja">Ventaja</option><option value="desventaja">Desventaja</option>
          </Selector></Etiqueta>}</div>
      {error && <Aviso error>No se pudieron cargar los estados. <Boton onClick={alReintentar}>Reintentar</Boton></Aviso>}
      {!error && !cartas && <Aviso>Cargando estados…</Aviso>}
      {cartas && (filtradas.length === 0 ? <Aviso>No hay cartas de este tipo.</Aviso> :
        <table aria-label="Catálogo de estados"><thead><tr><th>Carta</th><th>Tipo</th></tr></thead><tbody>
          {filtradas.map(entrada => <tr key={entrada.id} className={entrada.tipo === 'desventaja' ? estilos.complicacion : estilos.oportunidad}>
            <td><button type="button" aria-haspopup="dialog" onClick={() => alSeleccionar(entrada.id)}><IconoEstado tipo={entrada.tipo} decorativo />{entrada.nombre}</button></td>
            <td><span>{entrada.tipo === 'ventaja' ? 'Ventaja' : 'Desventaja'}</span> <Icono nombre="abrir" /></td>
          </tr>)}</tbody></table>)}
    </Panel>
    {carta && <Dialogo titulo={carta.nombre} alCerrar={cerrar} ocupado={false} sinMarco>
      <div className={carta.tipo === 'desventaja' ? estilosCarta.desventaja : undefined}>
        <MarcoCarta titulo={carta.nombre} tipo={<><IconoEstado tipo={carta.tipo} tamano={32} decorativo />{carta.tipo === 'ventaja' ? 'Ventaja' : 'Desventaja'}</>} alCerrar={cerrar}>
          <div className={estilosCarta.contenido}><p>{carta.texto}</p></div>
        </MarcoCarta>
      </div>
    </Dialogo>}
  </>;
}
