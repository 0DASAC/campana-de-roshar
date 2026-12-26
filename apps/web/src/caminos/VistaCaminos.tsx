import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { CabeceraPagina, Panel } from '../componentes/Controles';
import { rutaInicio } from '../rutas/rutas';
import { IconoPrincipal } from '../componentes/IconoPrincipal';
type Camino = { id: string; nombre: string; imagen: string; icono: string | null };
export function VistaCaminos() {
  const [caminos, cambiar] = useState<Camino[] | null>(null);
  const [error, cambiarError] = useState(false);
  useEffect(() => { const control = new AbortController(); fetch('/api/caminos', { signal: control.signal }).then(r => { if (!r.ok) throw new Error(); return r.json() as Promise<Camino[]>; }).then(cambiar).catch(() => { if (!control.signal.aborted) cambiarError(true); }); return () => control.abort(); }, []);
  return <><CabeceraPagina antetitulo="El Archivo de las Tormentas"><h1>Caminos heroicos</h1></CabeceraPagina><Panel><Link to={rutaInicio}>Enciclopedia</Link>{error ? <p>No se pudieron cargar los caminos.</p> : !caminos ? <p>Cargando caminos…</p> : <ul>{caminos.map(camino => <li key={camino.id}><IconoPrincipal icono={camino.icono} tamano="lista" />{camino.nombre}</li>)}</ul>}</Panel></>;
}
