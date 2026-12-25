import { Link } from 'react-router';
import { CabeceraPagina, Panel } from '../../componentes/Controles';
import { rutaInicio } from '../../rutas/rutas';
export function VistaEstados() {
  return <><CabeceraPagina antetitulo="El Archivo de las Tormentas"><h1>Estados</h1></CabeceraPagina>
    <Panel><Link to={rutaInicio}>Enciclopedia</Link><p>Consulta las ventajas y desventajas que afectan a los personajes.</p></Panel></>;
}
