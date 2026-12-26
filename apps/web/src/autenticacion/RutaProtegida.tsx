// Espera la sesión antes de montar la vista y descarta sus datos al cambiar de cuenta.
import { Navigate, Outlet, useLocation } from 'react-router';
import { Aviso, Boton } from '../componentes/Controles';
import { rutaAcceso } from '../rutas/rutas';
import { cliente } from './cliente';

export function RutaProtegida() {
  const { data, isPending, error, refetch } = cliente.useSession();
  const { pathname } = useLocation();
  if (isPending) return <Aviso>Comprobando sesión…</Aviso>;
  if (error) return <Aviso error>No se pudo comprobar la sesión. <Boton onClick={() => void refetch()}>Reintentar</Boton></Aviso>;
  if (!data) return <Navigate replace to={rutaAcceso} state={{ destino: pathname }} />;
  return <Outlet key={data.user.id} />;
}
