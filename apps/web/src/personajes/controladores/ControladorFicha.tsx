// Coordina la carga, la edición y el guardado de una ficha y sus preferencias de unidades.
import { useEffect, useState } from 'react';
import type { EdicionPersonaje, FichaPersonaje } from '@roshar/contracts';
import { rutaPersonajes } from '../../rutas/rutas';
import { combinarFicha } from '../modelos/modeloFicha';
import { cargar, guardar, mensajeError } from '../servicios/personajes';
import { guardarUnidades, leerUnidades, type PreferenciasUnidades } from '../servicios/preferenciasUnidades';
import { VistaFicha } from '../vistas/VistaFicha';

export function ControladorFicha({ id }: { id: string }) {
  const [ficha, actualizarFicha] = useState<FichaPersonaje | null>(null);
  const [error, cambiarError] = useState('');
  const [unidades, actualizarUnidades] = useState(leerUnidades);
  const [edicion, cambiarEdicion] = useState<{ unidades: PreferenciasUnidades } | null>(null);
  const [avisoUnidades, avisar] = useState(false);

  useEffect(() => {
    const peticion = new AbortController();
    cargar(id, peticion.signal).then(datos => {
      if (!peticion.signal.aborted) actualizarFicha(datos);
    }).catch(fallo => {
      if (!peticion.signal.aborted) cambiarError(mensajeError(fallo));
    });
    return () => peticion.abort();
  }, [id]);

  function confirmarUnidades(preferencias: PreferenciasUnidades) {
    actualizarUnidades(preferencias);
    avisar(!guardarUnidades(preferencias));
  }

  function cambiarUnidad(cambio: Partial<PreferenciasUnidades>) {
    if (edicion) cambiarEdicion({ unidades: { ...edicion.unidades, ...cambio } });
    else confirmarUnidades({ ...unidades, ...cambio });
  }

  function finalizarEdicion() {
    cambiarEdicion(null);
    cambiarError('');
  }

  async function guardarCambios(datos: EdicionPersonaje) {
    if (!ficha || !edicion) return;
    try {
      await guardar(id, datos);
      actualizarFicha(combinarFicha(ficha, datos));
      if (edicion.unidades !== unidades) confirmarUnidades(edicion.unidades);
      finalizarEdicion();
    } catch (fallo) {
      cambiarError(mensajeError(fallo));
    }
  }

  return <VistaFicha ficha={ficha} error={error} volver={rutaPersonajes}
    edicion={edicion !== null} alEditar={() => cambiarEdicion({ unidades })}
    alCancelar={finalizarEdicion} alGuardar={guardarCambios}
    preferencias={edicion?.unidades ?? unidades} cambiarUnidad={cambiarUnidad} avisoUnidades={avisoUnidades} />;
}
