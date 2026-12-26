// Recupera la ruta solicitada cuando hace falta volver a identificarse.
import { Navigate, Outlet, useLocation } from 'react-router';
import { rutaAcceso } from '../rutas/rutas';
import { cliente } from './cliente';
import { EstadoSesion } from './EstadoSesion';

export function RutaProtegida() {
  const sesion = cliente.useSession();
  const { pathname } = useLocation();
  return <EstadoSesion sesion={sesion} visitante={<Navigate replace to={rutaAcceso} state={{ destino: pathname }} />}>
    <Outlet />
  </EstadoSesion>;
}
