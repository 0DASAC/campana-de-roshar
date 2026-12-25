// Coordina la consulta de cartas y la selección por tipo y título.
import { useEffect, useState } from 'react';
import type { CartaEvento } from '@roshar/contracts';
import { cargarCartasEvento } from '../servicios/cartasEvento';
import { type FiltroCarta, VistaCartasEvento } from '../vistas/VistaCartasEvento';

export function ControladorCartasEvento() {
  const [cartas, cambiarCartas] = useState<CartaEvento[] | null>(null);
  const [error, cambiarError] = useState(false);
  const [intento, reintentar] = useState(0);
  const [tipo, cambiarTipo] = useState<FiltroCarta>('complicacion');
  const [id, seleccionar] = useState('');
  useEffect(() => {
    const peticion = new AbortController();
    cargarCartasEvento(peticion.signal).then(datos => { if (!peticion.signal.aborted) cambiarCartas(datos); })
      .catch(() => { if (!peticion.signal.aborted) cambiarError(true); });
    return () => peticion.abort();
  }, [intento]);
  return <VistaCartasEvento cartas={cartas} error={error} tipo={tipo} id={id}
    alCambiarTipo={valor => { cambiarTipo(valor); seleccionar(''); }} alSeleccionar={seleccionar}
    alReintentar={() => { cambiarError(false); reintentar(intento + 1); }} />;
}
