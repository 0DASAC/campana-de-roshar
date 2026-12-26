// Coordina la consulta del listado, el alta, el borrado y la navegación a las fichas.
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import type { ResumenPersonaje } from '@roshar/contracts';
import { rutaFicha } from '../../rutas/rutas';
import { crear, eliminar, listar, mensajeError } from '../servicios/personajes';
import { VistaPersonajes } from '../vistas/VistaPersonajes';
import { FormularioPersonaje } from '../formularios/FormularioPersonaje';

export function ControladorPersonajes({ enInicio = false }: { enInicio?: boolean }) {
  const navegar = useNavigate();
  const [personajes, cambiarPersonajes] = useState<ResumenPersonaje[] | null>(null);
  const [errorCarga, cambiarErrorCarga] = useState('');
  const [intento, reintentar] = useState(0);
  const [dialogo, mostrarDialogo] = useState<ResumenPersonaje | 'nuevo' | null>(null);
  const [ocupado, ocupar] = useState(false);
  const [error, cambiarError] = useState('');

  useEffect(() => {
    const peticion = new AbortController();
    listar(peticion.signal, enInicio).then(datos => {
      if (!peticion.signal.aborted) cambiarPersonajes(datos);
    }).catch(fallo => {
      if (!peticion.signal.aborted) cambiarErrorCarga(mensajeError(fallo));
    });
    return () => peticion.abort();
  }, [intento, enInicio]);

  function cerrar() {
    mostrarDialogo(null);
    cambiarError('');
  }

  async function confirmar(nombre: string) {
    if (!dialogo || ocupado) return;
    ocupar(true);
    try {
      if (dialogo === 'nuevo') {
        const nuevo = await crear(nombre);
        await navegar(rutaFicha(nuevo.id));
      } else {
        await eliminar(dialogo.id);
        cambiarPersonajes(lista => lista && lista.filter(p => p.id !== dialogo.id));
        cerrar();
      }
    } catch (fallo) {
      cambiarError(mensajeError(fallo));
    } finally {
      ocupar(false);
    }
  }

  return <>
    <VistaPersonajes enInicio={enInicio} personajes={personajes} error={errorCarga} enlace={rutaFicha}
      alReintentar={() => { cambiarErrorCarga(''); reintentar(intento + 1); }}
      alCrear={() => mostrarDialogo('nuevo')} alEliminar={mostrarDialogo} />
    {dialogo && <FormularioPersonaje personaje={dialogo === 'nuevo' ? null : dialogo}
      alCerrar={cerrar} alConfirmar={confirmar} ocupado={ocupado} error={error} />}
  </>;
}
