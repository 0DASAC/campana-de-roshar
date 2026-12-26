// Muestra el banner y los talentos de un camino con sus conexiones.
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Aviso, CabeceraPagina } from '../componentes/Controles';
import { rutaCaminos } from '../rutas/rutas';
import estilos from './caminos.module.css';
import { ConexionesIniciales } from './ConexionesIniciales';
import { GrafoEspecialidad, TarjetaTalento } from './GrafoEspecialidad';
import { cargarCaminos, type Camino } from './servicios/caminos';

export function VistaDetalleCamino() {
  const { id } = useParams();
  const [caminos, cambiar] = useState<Camino[] | null>(null);
  const [error, cambiarError] = useState(false);
  useEffect(() => { const control = new AbortController(); cargarCaminos(control.signal).then(cambiar).catch(() => { if (!control.signal.aborted) cambiarError(true); }); return () => control.abort(); }, []);
  const camino = caminos?.find(c => c.id === id);
  useEffect(() => {
    if (!camino) return;
    const anterior = document.body.style.getPropertyValue('--imagen-banner');
    document.body.style.setProperty('--imagen-banner', `url(${JSON.stringify(camino.imagen)})`);
    return () => {
      if (anterior) document.body.style.setProperty('--imagen-banner', anterior);
      else document.body.style.removeProperty('--imagen-banner');
    };
  }, [camino]);
  return <>
    <CabeceraPagina antetitulo="Caminos heroicos" acciones={
      <Link className={estilos.volver} to={rutaCaminos}>Volver a caminos</Link>
    }>
      <h1>{camino?.nombre ?? 'Camino heroico'}</h1>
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
