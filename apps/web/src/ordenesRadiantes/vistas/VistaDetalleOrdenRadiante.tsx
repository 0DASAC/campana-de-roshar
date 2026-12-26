import type { OrdenRadiante } from '@roshar/contracts';
import { Link } from 'react-router';
import { Aviso, CabeceraPagina } from '../../componentes/Controles';
import estilos from '../../talentos/arbolTalentos.module.css';
import { ConexionesIniciales } from '../../talentos/ConexionesIniciales';
import { GrafoEspecialidad, TarjetaTalento } from '../../talentos/GrafoEspecialidad';
import { rutaOrdenesRadiantes } from '../../rutas/rutas';
import { IconoPrincipal } from '../../componentes/IconoPrincipal';

export function VistaDetalleOrdenRadiante({ orden, cargando, error }: { orden: OrdenRadiante | undefined; cargando: boolean; error: boolean }) {
  return <>
    <CabeceraPagina antetitulo="Órdenes radiantes" acciones={
      <Link className={estilos.volver} to={rutaOrdenesRadiantes}>Volver a órdenes radiantes</Link>
    }><h1><IconoPrincipal icono={orden?.icono} tamano="detalle" />{orden?.nombre ?? 'Orden radiante'}</h1></CabeceraPagina>
      {error ? <Aviso error>No se pudo cargar la orden radiante.</Aviso> :
        cargando ? <Aviso>Cargando orden radiante…</Aviso> :
        !orden ? <Aviso>No se encontró la orden radiante.</Aviso> :
        <div className={estilos.camino}>
          <ConexionesIniciales principal={orden} />
          {orden.talentos.filter(t => !t.especialidadId).map(t => <TarjetaTalento key={t.id} talento={t} talentos={orden.talentos} principal />)}
          <div className={estilos.especialidades}>
            {orden.especialidades.map(e => <GrafoEspecialidad todosLosTalentos={orden.talentos} key={e.id} id={e.id} nombre={e.nombre} talentos={orden.talentos.filter(t => t.especialidadId === e.id)} />)}
          </div>
        </div>}
  </>;
}
