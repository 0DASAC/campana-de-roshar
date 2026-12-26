// Coordina la carga, el filtro y la selección de estados.
import { useEffect, useState } from 'react';
import type { CartaEstado } from '@roshar/contracts';
import { cargarCartasEstado } from '../servicios/cartasEstado';
import { VistaEstados, type FiltroEstado } from '../vistas/VistaEstados';
export function ControladorEstados() {
  const [cartas, cambiarCartas] = useState<CartaEstado[] | null>(null);
  const [error, cambiarError] = useState(false);
  const [intento, reintentar] = useState(0);
  const [tipo, cambiarTipo] = useState<FiltroEstado>('todos');
  const [id, seleccionar] = useState('');
  useEffect(() => {
    const peticion = new AbortController();
    cargarCartasEstado(peticion.signal).then(datos => { if (!peticion.signal.aborted) cambiarCartas(datos); })
      .catch(() => { if (!peticion.signal.aborted) cambiarError(true); });
    return () => peticion.abort();
  }, [intento]);
  return <VistaEstados cartas={cartas} error={error} tipo={tipo} id={id} alSeleccionar={seleccionar}
    alCambiarTipo={valor => { cambiarTipo(valor); seleccionar(''); }}
    alReintentar={() => { cambiarError(false); reintentar(intento + 1); }} />;
}
