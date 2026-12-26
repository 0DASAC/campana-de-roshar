// Oculta los datos privados durante una comprobación fallida y conserva el borrador de la misma cuenta.
import { Activity, type ReactNode } from 'react';
import { Aviso, Boton } from '../componentes/Controles';
import { cliente } from './cliente';

type Propiedades = {
  sesion: ReturnType<typeof cliente.useSession>;
  children: ReactNode;
  visitante: ReactNode;
};

export function EstadoSesion({ sesion, children, visitante }: Propiedades) {
  const { data, error, isPending, isRefetching, refetch } = sesion;
  if (!data && !error && !isPending) return visitante;
  const comprobando = isPending || isRefetching;
  return <>
    {error ? <Aviso error>No se pudo comprobar la sesión. <Boton onClick={() => void refetch()}>Reintentar</Boton></Aviso>
      : comprobando && <Aviso>Comprobando sesión…</Aviso>}
    {data && <Activity key={data.user.id} mode={error || comprobando ? 'hidden' : 'visible'}>
      {children}
    </Activity>}
  </>;
}
