import { Link } from 'react-router';
import { CabeceraPagina, Panel } from '../../componentes/Controles';
import { rutaInicio } from '../../rutas/rutas';

export function VistaCartasEvento() {
  return <>
    <CabeceraPagina antetitulo="El Archivo de las Tormentas"><h1>Complicaciones y oportunidades</h1></CabeceraPagina>
    <Panel><Link to={rutaInicio}>Enciclopedia</Link><p>Las cartas estarán disponibles próximamente.</p></Panel>
  </>;
}
