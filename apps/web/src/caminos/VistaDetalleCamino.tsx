import type { Camino } from '@roshar/contracts';
import { Link } from 'react-router';
import { Aviso, CabeceraPagina } from '../componentes/Controles';
import { rutaCaminos } from '../rutas/rutas';
import estilos from '../talentos/arbolTalentos.module.css';
import { ConexionesIniciales } from '../talentos/ConexionesIniciales';
import { GrafoEspecialidad, TarjetaTalento } from '../talentos/GrafoEspecialidad';
import { IconoPrincipal } from '../componentes/IconoPrincipal';

export function VistaDetalleCamino({ camino, cargando, error }: { camino: Camino | undefined; cargando: boolean; error: boolean }) {
  return <>
    <CabeceraPagina antetitulo="Caminos heroicos" acciones={
      <Link className={estilos.volver} to={rutaCaminos}>Volver a caminos</Link>
    }>
      <h1><IconoPrincipal icono={camino?.icono} tamano="detalle" />{camino?.nombre ?? 'Camino heroico'}</h1>
    </CabeceraPagina>
    {error ? <Aviso error>No se pudo cargar el camino.</Aviso> :
      cargando ? <Aviso>Cargando camino…</Aviso> :
      !camino ? <Aviso>No se encontró el camino.</Aviso> :
      <div className={estilos.camino}>
        <ConexionesIniciales principal={camino} />
        {camino.talentos.filter(t => !t.especialidadId).map(t =>
          <TarjetaTalento key={t.id} talento={t} talentos={camino.talentos} principal />)}
        <div className={estilos.especialidades}>
          {camino.especialidades.map(e => <GrafoEspecialidad todosLosTalentos={camino.talentos} key={e.id} id={e.id} nombre={e.nombre}
            talentos={camino.talentos.filter(t => t.especialidadId === e.id)} />)}
        </div>
      </div>}
  </>;
}
