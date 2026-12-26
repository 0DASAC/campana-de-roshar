// Coordina la carga cancelable y los errores del catálogo de órdenes radiantes.
import { useEffect, useState } from 'react';
import type { OrdenRadiante } from '@roshar/contracts';
import { cargarOrdenesRadiantes } from '../servicios/ordenesRadiantes';
import { VistaOrdenesRadiantes } from '../vistas/VistaOrdenesRadiantes';
export function ControladorOrdenesRadiantes() {
  const [ordenes, cambiarOrdenes] = useState<OrdenRadiante[] | null>(null);
  const [error, cambiarError] = useState(false);
  useEffect(() => {
    const control = new AbortController();
    cargarOrdenesRadiantes(control.signal).then(datos => { if (!control.signal.aborted) cambiarOrdenes(datos); })
      .catch(() => { if (!control.signal.aborted) cambiarError(true); });
    return () => control.abort();
  }, []);
  return <VistaOrdenesRadiantes ordenes={ordenes} error={error} />;
}
