// Presenta los caminos y sus especialidades con acceso al árbol de talentos.
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import estilos from '../componentes/Catalogo.module.css';
import { Icono } from '../componentes/Icono';
import { Aviso, CabeceraPagina, Panel } from '../componentes/Controles';
import { rutaCaminos, rutaInicio } from '../rutas/rutas';
type Camino = { id: string; nombre: string; especialidades: { nombre: string }[] };
export function VistaCaminos() {
  const [caminos, cambiar] = useState<Camino[] | null>(null);
  const [error, cambiarError] = useState(false);
  useEffect(() => { const control = new AbortController(); fetch('/api/caminos', { signal: control.signal }).then(r => { if (!r.ok) throw new Error(); return r.json() as Promise<Camino[]>; }).then(cambiar).catch(() => { if (!control.signal.aborted) cambiarError(true); }); return () => control.abort(); }, []);
  return <>
    <CabeceraPagina antetitulo="El Archivo de las Tormentas"><h1>Caminos heroicos</h1></CabeceraPagina>
    <Panel className={estilos.registro}>
      <div className={estilos.barra}><Link to={rutaInicio}>Enciclopedia</Link></div>
      {error ? <Aviso error>No se pudieron cargar los caminos.</Aviso> :
        !caminos ? <Aviso>Cargando caminos…</Aviso> :
        caminos.length === 0 ? <Aviso>El catálogo está vacío.</Aviso> :
        <table aria-label="Catálogo de caminos">
          <thead><tr><th>Camino</th><th>Especialidades</th></tr></thead>
          <tbody>{caminos.map(camino => <tr key={camino.id}>
            <td><Link to={`${rutaCaminos}/${camino.id}`}>{camino.nombre}</Link></td>
            <td>{camino.especialidades.map(e => e.nombre).join(', ')} <Icono nombre="abrir" /></td>
          </tr>)}</tbody>
        </table>}
    </Panel>
  </>;
}
