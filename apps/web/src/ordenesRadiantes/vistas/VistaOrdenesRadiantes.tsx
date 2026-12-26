import type { OrdenRadiante } from '@roshar/contracts';
import { Link } from 'react-router';
import { Aviso, CabeceraPagina, Panel } from '../../componentes/Controles';
import { rutaInicio } from '../../rutas/rutas';
export function VistaOrdenesRadiantes({ ordenes, error }: { ordenes: OrdenRadiante[] | null; error: boolean }) {
  return <>
    <CabeceraPagina antetitulo="El Archivo de las Tormentas"><h1>Órdenes radiantes</h1></CabeceraPagina>
    <Panel>
      <Link to={rutaInicio}>Enciclopedia</Link>
      {error ? <Aviso error>No se pudieron cargar las órdenes radiantes.</Aviso> :
        !ordenes ? <Aviso>Cargando órdenes radiantes…</Aviso> :
        !ordenes.length ? <Aviso>El catálogo está vacío.</Aviso> :
        <ul>{ordenes.map(orden => <li key={orden.id}>{orden.nombre}</li>)}</ul>}
    </Panel>
  </>;
}
