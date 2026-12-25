import { Link } from 'react-router';
import type { CartaEvento } from '@roshar/contracts';
import { Aviso, Boton, CabeceraPagina, Dialogo, Etiqueta, Panel, Selector } from '../../componentes/Controles';
import { Icono } from '../../componentes/Icono';
import { IconoResultado } from '../../componentes/iconos/IconoResultado';
import { rutaInicio } from '../../rutas/rutas';
import { VistaCartaEvento } from './VistaCartaEvento';
import estilos from './VistaCartasEvento.module.css';

export type FiltroCarta = CartaEvento['tipo'] | 'todos';

type Props = {
  cartas: CartaEvento[] | null; error: boolean; tipo: FiltroCarta; id: string;
  alCambiarTipo: (tipo: FiltroCarta) => void; alSeleccionar: (id: string) => void; alReintentar: () => void;
};
export function VistaCartasEvento({ cartas, error, tipo, id, alCambiarTipo, alSeleccionar, alReintentar }: Props) {
  const filtradas = cartas?.filter(carta => tipo === 'todos' || carta.tipo === tipo) ?? [];
  const carta = filtradas.find(entrada => entrada.id === id);
  const cerrar = () => alSeleccionar('');
  return <>
    <CabeceraPagina antetitulo="El Archivo de las Tormentas"><h1>Complicaciones y oportunidades</h1></CabeceraPagina>
    <Panel className={estilos.registro}>
      <div className={estilos.barra}>
        <Link to={rutaInicio}>Enciclopedia</Link>
        {cartas && <Etiqueta className={estilos.filtro}>
          Tipo de carta
          <Selector value={tipo} onChange={evento => alCambiarTipo(evento.target.value as FiltroCarta)}>
            <option value="todos">Todos</option>
            <option value="complicacion">Complicación</option>
            <option value="oportunidad">Oportunidad</option>
          </Selector>
        </Etiqueta>}
      </div>
      {error && <Aviso error>No se pudieron cargar las cartas. <Boton onClick={alReintentar}>Reintentar</Boton></Aviso>}
      {!error && !cartas && <Aviso>Cargando cartas…</Aviso>}
      {cartas && <>
        {filtradas.length === 0 ? <Aviso>No hay cartas de este tipo.</Aviso> :
            <table aria-label="Catálogo de cartas">
              <thead><tr><th>Carta</th><th>Tipo</th></tr></thead>
              <tbody>{filtradas.map(entrada => <tr key={entrada.id} className={estilos[entrada.tipo]}>
                <td><button type="button" aria-haspopup="dialog" onClick={() => alSeleccionar(entrada.id)}>
                  <IconoResultado tipo={entrada.tipo} tamano={40} decorativo />{entrada.titulo}
                </button></td>
                <td><span>{entrada.tipo === 'complicacion' ? 'Complicación' : 'Oportunidad'}</span> <Icono nombre="abrir" /></td>
              </tr>)}</tbody>
            </table>}
      </>}
    </Panel>
    {carta && <Dialogo titulo={carta.titulo} alCerrar={cerrar} ocupado={false} sinMarco>
      <VistaCartaEvento carta={carta} alCerrar={cerrar} />
    </Dialogo>}
  </>;
}
