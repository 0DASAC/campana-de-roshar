import { Link } from 'react-router';
import { Panel } from '../componentes/Controles';
import { rutaPersonajes } from '../rutas/rutas';
import { cliente } from './cliente';
import estilos from './Cuenta.module.css';

export function VistaCuenta() {
  const { data } = cliente.useSession();
  if (!data) return null;
  return <Panel className={estilos.cuenta}>
    <h1>Mi cuenta</h1>
    <div>Nombre de usuario <strong>{data.user.name}</strong></div>
    <div>Correo electrónico <strong>{data.user.email}</strong></div>
    <Link to={rutaPersonajes}>Ver mis personajes</Link>
  </Panel>;
}
