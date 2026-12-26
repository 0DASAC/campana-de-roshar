// Coordina la consulta y los estados de carga del catálogo de caminos heroicos.
import { useEffect, useState } from 'react';
import type { Camino } from '@roshar/contracts';
import { cargarCaminos } from '../servicios/caminos';
import { VistaCaminos } from '../VistaCaminos';

export function ControladorCaminos() {
  const [caminos, cambiarCaminos] = useState<Camino[] | null>(null);
  const [error, cambiarError] = useState(false);
  useEffect(() => {
    const control = new AbortController();
    cargarCaminos(control.signal)
      .then(datos => { if (!control.signal.aborted) cambiarCaminos(datos); })
      .catch(() => { if (!control.signal.aborted) cambiarError(true); });
    return () => control.abort();
  }, []);
  return <VistaCaminos caminos={caminos} error={error} />;
}
