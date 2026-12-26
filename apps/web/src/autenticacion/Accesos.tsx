import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Aviso, Boton } from '../componentes/Controles';
import { rutaAcceso, rutaCuenta, rutaInicio, rutaRegistro } from '../rutas/rutas';
import { cliente } from './cliente';

export function Accesos() {
  const navegar = useNavigate();
  const { data, isPending, error: falloSesion } = cliente.useSession();
  const [error, avisar] = useState(false);
  const [ocupado, ocupar] = useState(false);

  async function salir() {
    ocupar(true);
    avisar(false);
    try {
      const resultado = await cliente.signOut();
      if (resultado.error) avisar(true);
      else await navegar(rutaInicio, { replace: true });
    } catch {
      avisar(true);
    } finally {
      ocupar(false);
    }
  }

  if (isPending || falloSesion) return null;
  if (!data) return <>
    <Boton onClick={() => navegar(rutaAcceso)}>Iniciar sesión</Boton>
    <Boton variante="secundario" onClick={() => navegar(rutaRegistro)}>Registrarse</Boton>
  </>;
  return <>
    <Boton onClick={() => navegar(rutaCuenta)}>Mi cuenta</Boton>
    <Boton variante="secundario" disabled={ocupado} onClick={salir}>Cerrar sesión</Boton>
    {error && <Aviso error>No se pudo cerrar la sesión. Vuelve a intentarlo.</Aviso>}
  </>;
}
