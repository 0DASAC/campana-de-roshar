// Muestra el banner y los talentos de un camino con sus conexiones.
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Aviso, CabeceraPagina } from '../componentes/Controles';
import { useImagenBanner } from '../componentes/useImagenBanner';
import { rutaCaminos } from '../rutas/rutas';
import estilos from '../talentos/arbolTalentos.module.css';
import { ConexionesIniciales } from '../talentos/ConexionesIniciales';
import { GrafoEspecialidad, TarjetaTalento } from '../talentos/GrafoEspecialidad';
import { IconoPrincipal } from '../componentes/IconoPrincipal';
import { cargarCaminos, type Camino } from './servicios/caminos';

export function VistaDetalleCamino() {
  const { id } = useParams();
  const [caminos, cambiar] = useState<Camino[] | null>(null);
  const [error, cambiarError] = useState(false);
  useEffect(() => { const control = new AbortController(); cargarCaminos(control.signal).then(cambiar).catch(() => { if (!control.signal.aborted) cambiarError(true); }); return () => control.abort(); }, []);
  const camino = caminos?.find(c => c.id === id);
  useImagenBanner(camino?.imagen);
  return <>
    <CabeceraPagina antetitulo="Caminos heroicos" acciones={
      <Link className={estilos.volver} to={rutaCaminos}>Volver a caminos</Link>
    }>
      <h1><IconoPrincipal icono={camino?.icono} tamano="detalle" />{camino?.nombre ?? 'Camino heroico'}</h1>
    </CabeceraPagina>
    {error ? <Aviso error>No se pudo cargar el camino.</Aviso> :
      !caminos ? <Aviso>Cargando camino…</Aviso> :
      !camino ? <Aviso>No se encontró el camino.</Aviso> :
      <div className={estilos.camino}>
        <ConexionesIniciales principal={camino} />
        {camino.talentos.filter(t => !t.especialidadId).map(t =>
          <TarjetaTalento key={t.id} talento={t} principal />)}
        <div className={estilos.especialidades}>
          {camino.especialidades.map(e => <GrafoEspecialidad key={e.id} id={e.id} nombre={e.nombre}
            talentos={camino.talentos.filter(t => t.especialidadId === e.id)} />)}
        </div>
      </div>}
  </>;
}
