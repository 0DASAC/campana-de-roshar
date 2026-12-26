import type { Camino } from '@roshar/contracts';
import { Link } from 'react-router';
import { Aviso, CabeceraPagina, Panel } from '../componentes/Controles';
import estilos from '../componentes/Catalogo.module.css';
import { Icono } from '../componentes/Icono';
import { rutaCaminos, rutaInicio } from '../rutas/rutas';
import { IconoPrincipal } from '../componentes/IconoPrincipal';
export function VistaCaminos({ caminos, error }: { caminos: Camino[] | null; error: boolean }) {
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
