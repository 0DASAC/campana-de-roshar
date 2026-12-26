import type { Camino } from '@roshar/contracts';
import { Link } from 'react-router';
import { CabeceraPagina, Panel } from '../componentes/Controles';
import { rutaInicio } from '../rutas/rutas';
import { IconoPrincipal } from '../componentes/IconoPrincipal';
export function VistaCaminos({ caminos, error }: { caminos: Camino[] | null; error: boolean }) {
  return <><CabeceraPagina antetitulo="El Archivo de las Tormentas"><h1>Caminos heroicos</h1></CabeceraPagina><Panel><Link to={rutaInicio}>Enciclopedia</Link>{error ? <p>No se pudieron cargar los caminos.</p> : !caminos ? <p>Cargando caminos…</p> : <ul>{caminos.map(camino => <li key={camino.id}><IconoPrincipal icono={camino.icono} tamano="lista" />{camino.nombre}</li>)}</ul>}</Panel></>;
}
