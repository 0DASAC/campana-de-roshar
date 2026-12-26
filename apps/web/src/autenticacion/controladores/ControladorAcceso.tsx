// Registra o identifica al jugador y recupera la ruta privada que había solicitado.
import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router';
import { Panel } from '../../componentes/Controles';
import { rutaAcceso, rutaCuenta, rutaInicio, rutaPersonajes, rutaRegistro } from '../../rutas/rutas';
import { cliente } from '../cliente';
import { FormularioAcceso } from '../formularios/FormularioAcceso';
import estilos from '../Cuenta.module.css';

export function ControladorAcceso({ registro = false }: { registro?: boolean }) {
  const { state } = useLocation();
  const { data, refetch } = cliente.useSession();
  const [error, avisar] = useState('');
  const [ocupado, ocupar] = useState(false);
  const solicitado = state?.destino;
  const destino = solicitado === rutaCuenta || solicitado === rutaPersonajes
    || (typeof solicitado === 'string' && solicitado.startsWith(rutaPersonajes + '/'))
    ? solicitado : rutaInicio;
  if (data) return <Navigate replace to={destino} />;

  async function enviar(datos: FormData) {
    const username = String(datos.get('nombre')).trim();
    const password = String(datos.get('clave'));
    if (registro && password !== datos.get('confirmacion')) {
      avisar('Las contraseñas no coinciden.');
      return;
    }
    ocupar(true);
    avisar('');
    try {
      const resultado = registro
        ? await cliente.signUp.email({ username, name: username, password, email: String(datos.get('correo')).trim() })
        : await cliente.signIn.username({ username, password });
      if (resultado.error) {
        const { status } = resultado.error;
        if (!status || status >= 500) avisar('El servicio de cuentas no está disponible. Inténtalo de nuevo más tarde.');
        else if (status === 403) avisar('No tienes permiso para realizar esta operación.');
        else if (status === 429) avisar('Demasiados intentos. Espera un minuto y vuelve a intentarlo.');
        else avisar(registro ? 'Revisa el nombre y el correo. Es posible que ya estén en uso.' : 'El nombre o la contraseña son incorrectos.');
      } else {
        await refetch();
      }
    } catch {
      avisar('No se pudo conectar con la campaña. Inténtalo de nuevo.');
    } finally {
      ocupar(false);
    }
  }

  return <Panel className={estilos.cuenta}>
    <h1>{registro ? 'Crear cuenta' : 'Iniciar sesión'}</h1>
    <FormularioAcceso registro={registro} ocupado={ocupado} error={error} enviar={enviar} />
    <Link to={registro ? rutaAcceso : rutaRegistro} state={state} replace>
      {registro ? 'Ya tengo una cuenta' : 'Registrarse'}
    </Link>
  </Panel>;
}
