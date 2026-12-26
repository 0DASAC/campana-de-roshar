import type { OrdenRadiante } from '@roshar/contracts';
import { Link } from 'react-router';
import estilos from '../../componentes/Catalogo.module.css';
import { Icono } from '../../componentes/Icono';
import { Aviso, CabeceraPagina, Panel } from '../../componentes/Controles';
import { rutaInicio, rutaOrdenesRadiantes } from '../../rutas/rutas';
import { IconoPrincipal } from '../../componentes/IconoPrincipal';
export function VistaOrdenesRadiantes({ ordenes, error }: { ordenes: OrdenRadiante[] | null; error: boolean }) {
  return <>
    <CabeceraPagina antetitulo="El Archivo de las Tormentas"><h1>Órdenes radiantes</h1></CabeceraPagina>
    <Panel className={estilos.registro}>
      <div className={estilos.barra}><Link to={rutaInicio}>Enciclopedia</Link></div>
      {error ? <Aviso error>No se pudieron cargar las órdenes radiantes.</Aviso> :
        !ordenes ? <Aviso>Cargando órdenes radiantes…</Aviso> :
        !ordenes.length ? <Aviso>El catálogo está vacío.</Aviso> :
        <table aria-label="Catálogo de órdenes radiantes">
          <thead><tr><th>Orden radiante</th><th>Especialidades</th></tr></thead>
          <tbody>{ordenes.map(orden => <tr key={orden.id}>
            <td><Link to={`${rutaOrdenesRadiantes}/${encodeURIComponent(orden.id)}`}>
              <IconoPrincipal icono={orden.icono} tamano="lista" />{orden.nombre}
            </Link></td>
            <td>{orden.especialidades.map(e => e.nombre).join(', ')} <Icono nombre="abrir" /></td>
          </tr>)}</tbody>
        </table>}
    </Panel>
  </>;
}
