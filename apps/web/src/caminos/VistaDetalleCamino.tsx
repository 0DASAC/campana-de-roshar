// Muestra el banner y los talentos de un camino con sus conexiones.
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { CabeceraPagina, Panel } from '../componentes/Controles';
import { rutaCaminos } from '../rutas/rutas';
import estilos from './caminos.module.css';
type Conexion = { talentoAId: string; talentoBId: string };
type Talento = { id: string; nombre: string; texto: string; tipoAccion: string; prerrequisito: string | null; especialidadId: string | null; fila: number | null; columna: number | null; conexionesA: Conexion[]; conexionesB: Conexion[] };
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
  const talentoVista = (t: Talento) => <article className={estilos.talento} key={t.id}><h3>{t.nombre}</h3><p>{t.tipoAccion}</p><p>{t.texto}</p>{t.prerrequisito && <p>Prerrequisito: {t.prerrequisito}</p>}<p>Conectado con: {[...t.conexionesA, ...t.conexionesB].map(c => camino?.talentos.find(o => o.id === (c.talentoAId === t.id ? c.talentoBId : c.talentoAId))?.nombre).filter(Boolean).join(', ') || 'ningún talento'}</p></article>;
  return <><CabeceraPagina antetitulo="Caminos heroicos"><h1>{camino?.nombre ?? 'Camino heroico'}</h1></CabeceraPagina><Panel><Link to={rutaCaminos}>Volver a caminos</Link>{error ? <p>No se pudo cargar el camino.</p> : !caminos ? <p>Cargando camino…</p> : !camino ? <p>No se encontró el camino.</p> : <>{camino.talentos.filter(t => !t.especialidadId).map(talentoVista)}{camino.especialidades.map(e => <section key={e.id}><h2>{e.nombre}</h2><div className={estilos.talentos}>{camino.talentos.filter(t => t.especialidadId === e.id).sort((a,b) => (a.fila ?? 0) - (b.fila ?? 0) || (a.columna ?? 0) - (b.columna ?? 0)).map(talentoVista)}</div></section>)}</>}</Panel></>;
}
