// Coordina la carga, la selección y el banner de las órdenes radiantes.
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { VistaDetalleOrdenRadiante } from '../vistas/VistaDetalleOrdenRadiante';
import type { OrdenRadiante } from '@roshar/contracts';
import { cargarOrdenesRadiantes } from '../servicios/ordenesRadiantes';
import { VistaOrdenesRadiantes } from '../vistas/VistaOrdenesRadiantes';
export function ControladorOrdenesRadiantes() {
  const { id } = useParams();
  const [ordenes, cambiarOrdenes] = useState<OrdenRadiante[] | null>(null);
  const [error, cambiarError] = useState(false);
  useEffect(() => {
    const control = new AbortController();
    cargarOrdenesRadiantes(control.signal).then(datos => { if (!control.signal.aborted) cambiarOrdenes(datos); })
      .catch(() => { if (!control.signal.aborted) cambiarError(true); });
    return () => control.abort();
  }, []);
  const orden = ordenes?.find(entrada => entrada.id === id);
  useEffect(() => {
    if (!orden) return;
    const anterior = document.body.style.getPropertyValue('--imagen-banner');
    document.body.style.setProperty('--imagen-banner', `url(${JSON.stringify(orden.imagen)})`);
    return () => {
      if (anterior) document.body.style.setProperty('--imagen-banner', anterior);
      else document.body.style.removeProperty('--imagen-banner');
    };
  }, [orden]);
  if (id) return <VistaDetalleOrdenRadiante orden={orden} cargando={!ordenes} error={error} />;
  return <VistaOrdenesRadiantes ordenes={ordenes} error={error} />;
}
