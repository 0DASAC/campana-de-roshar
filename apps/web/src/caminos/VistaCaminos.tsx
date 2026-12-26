// Presenta los caminos y sus especialidades con acceso al árbol de talentos.
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Aviso, CabeceraPagina, Panel } from '../componentes/Controles';
import estilos from '../componentes/Catalogo.module.css';
import { Icono } from '../componentes/Icono';
import { rutaCaminos, rutaInicio } from '../rutas/rutas';
import { IconoPrincipal } from '../componentes/IconoPrincipal';
import { cargarCaminos, type Camino } from './servicios/caminos';
export function VistaCaminos() {
  const [caminos, cambiar] = useState<Camino[] | null>(null);
  const [error, cambiarError] = useState(false);
  useEffect(() => { const control = new AbortController(); cargarCaminos(control.signal).then(cambiar).catch(() => { if (!control.signal.aborted) cambiarError(true); }); return () => control.abort(); }, []);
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
            <td><Link to={`${rutaCaminos}/${camino.id}`}>
              <IconoPrincipal icono={camino.icono} tamano="lista" />{camino.nombre}
            </Link></td>
            <td>{camino.especialidades.map(e => e.nombre).join(', ')} <Icono nombre="abrir" /></td>
          </tr>)}</tbody>
        </table>}
    </Panel>
  </>;
}
