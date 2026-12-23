// Coordina la carga, la edición y el guardado de una ficha y sus preferencias de unidades.
import { useEffect, useState } from 'react';
import type { FichaPersonaje } from '@roshar/contracts';
import { rutaPersonajes } from '../../rutas/rutas';
import { cargar, mensajeError } from '../servicios/personajes';
import { guardarUnidades, leerUnidades, type PreferenciasUnidades } from '../servicios/preferenciasUnidades';
import { VistaFicha } from '../vistas/VistaFicha';

export function ControladorFicha({ id }: { id: string }) {
  const [ficha, actualizarFicha] = useState<FichaPersonaje | null>(null);
  const [error, cambiarError] = useState('');
  const [unidades, actualizarUnidades] = useState(leerUnidades);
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

  function cambiarUnidad(cambio: Partial<PreferenciasUnidades>) {
    const preferencias = { ...unidades, ...cambio };
    actualizarUnidades(preferencias);
    avisar(!guardarUnidades(preferencias));
  }

  return <VistaFicha ficha={ficha} error={error} volver={rutaPersonajes}
    preferencias={unidades} cambiarUnidad={cambiarUnidad} avisoUnidades={avisoUnidades} />;
}
