// Coordina la carga, la selección y el banner de los caminos heroicos.
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { useImagenBanner } from '../../componentes/useImagenBanner';
import { VistaDetalleCamino } from '../VistaDetalleCamino';
import type { Camino } from '@roshar/contracts';
import { cargarCaminos } from '../servicios/caminos';
import { VistaCaminos } from '../VistaCaminos';

export function ControladorCaminos() {
  const { id } = useParams();
  const [caminos, cambiarCaminos] = useState<Camino[] | null>(null);
  const [error, cambiarError] = useState(false);
  useEffect(() => {
    const control = new AbortController();
    cargarCaminos(control.signal)
      .then(datos => { if (!control.signal.aborted) cambiarCaminos(datos); })
      .catch(() => { if (!control.signal.aborted) cambiarError(true); });
    return () => control.abort();
  }, []);
  const camino = caminos?.find(entrada => entrada.id === id);
  useImagenBanner(camino?.imagen);
  if (id) return <VistaDetalleCamino camino={camino} cargando={!caminos} error={error} />;
  return <VistaCaminos caminos={caminos} error={error} />;
}
