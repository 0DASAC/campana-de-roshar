import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { CabeceraPagina, Panel } from '../componentes/Controles';
import { rutaCaminos, rutaInicio } from '../rutas/rutas';
type Camino = { id: string; nombre: string; imagen: string };
export function VistaCaminos() {
  const [caminos, cambiar] = useState<Camino[] | null>(null);
  const [error, cambiarError] = useState(false);
  useEffect(() => { const control = new AbortController(); fetch('/api/caminos', { signal: control.signal }).then(r => { if (!r.ok) throw new Error(); return r.json() as Promise<Camino[]>; }).then(cambiar).catch(() => { if (!control.signal.aborted) cambiarError(true); }); return () => control.abort(); }, []);
  return <><CabeceraPagina antetitulo="El Archivo de las Tormentas"><h1>Caminos heroicos</h1></CabeceraPagina><Panel><Link to={rutaInicio}>Enciclopedia</Link>{error ? <p>No se pudieron cargar los caminos.</p> : !caminos ? <p>Cargando caminos…</p> : <ul>{caminos.map(camino => <li key={camino.id}><Link to={`${rutaCaminos}/${camino.id}`}>{camino.nombre}</Link></li>)}</ul>}</Panel></>;
}
