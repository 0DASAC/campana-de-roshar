// Muestra el banner y los talentos de un camino con sus conexiones.
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { CabeceraPagina, Panel } from '../componentes/Controles';
import { rutaCaminos } from '../rutas/rutas';
import estilos from './caminos.module.css';
import { GrafoEspecialidad, TarjetaTalento, type Talento } from './GrafoEspecialidad';
type Camino = { id: string; nombre: string; imagen: string; especialidades: { id: string; nombre: string }[]; talentos: Talento[] };
export function VistaDetalleCamino() {
  const { id } = useParams();
  const [caminos, cambiar] = useState<Camino[] | null>(null);
  const [error, cambiarError] = useState(false);
  useEffect(() => { const control = new AbortController(); fetch('/api/caminos', { signal: control.signal }).then(r => { if (!r.ok) throw new Error(); return r.json() as Promise<Camino[]>; }).then(cambiar).catch(() => { if (!control.signal.aborted) cambiarError(true); }); return () => control.abort(); }, []);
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
  return <><CabeceraPagina antetitulo="Caminos heroicos"><h1>{camino?.nombre ?? 'Camino heroico'}</h1></CabeceraPagina><Panel><Link to={rutaCaminos}>Volver a caminos</Link>{error ? <p>No se pudo cargar el camino.</p> : !caminos ? <p>Cargando camino…</p> : !camino ? <p>No se encontró el camino.</p> : <><div className={estilos.camino}>{camino.talentos.filter(t => !t.especialidadId).map(t => <TarjetaTalento key={t.id} talento={t} principal />)}<div className={estilos.especialidades}>{camino.especialidades.map(e => <GrafoEspecialidad key={e.id} nombre={e.nombre} talentos={camino.talentos.filter(t => t.especialidadId === e.id)} />)}</div></div></>}</Panel></>;
}
