import type { OrdenRadiante } from '@roshar/contracts';
import { Link } from 'react-router';
import { Aviso, CabeceraPagina, Panel } from '../../componentes/Controles';
import { GrafoEspecialidad, TarjetaTalento } from '../../caminos/GrafoEspecialidad';
import estilos from '../../caminos/caminos.module.css';
import { rutaOrdenesRadiantes } from '../../rutas/rutas';

export function VistaDetalleOrdenRadiante({ orden, cargando, error }: { orden: OrdenRadiante | undefined; cargando: boolean; error: boolean }) {
  return <>
    <CabeceraPagina antetitulo="Órdenes radiantes"><h1>{orden?.nombre ?? 'Orden radiante'}</h1></CabeceraPagina>
    <Panel>
      <Link to={rutaOrdenesRadiantes}>Volver a órdenes radiantes</Link>
      {error ? <Aviso error>No se pudo cargar la orden radiante.</Aviso> :
        cargando ? <Aviso>Cargando orden radiante…</Aviso> :
        !orden ? <Aviso>No se encontró la orden radiante.</Aviso> :
        <div className={estilos.camino}>
          {orden.talentos.filter(t => !t.especialidadId).map(t => <TarjetaTalento key={t.id} talento={t} principal />)}
          <div className={estilos.especialidades}>
            {orden.especialidades.map(e => <GrafoEspecialidad key={e.id} nombre={e.nombre} talentos={orden.talentos.filter(t => t.especialidadId === e.id)} />)}
          </div>
        </div>}
    </Panel>
  </>;
}
