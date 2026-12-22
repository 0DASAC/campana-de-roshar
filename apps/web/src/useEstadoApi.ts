// Consulta la disponibilidad de la API y mantiene su estado para la interfaz.
import { useEffect, useState } from 'react';
import { healthResponseSchema } from '@roshar/contracts';

export function useEstadoApi() {
  const [estado, cambiarEstado] = useState({ activa: false, mensaje: 'Conectando…' });
  useEffect(() => {
    const controlador = new AbortController();
    fetch('/api/health', { signal: controlador.signal })
      .then(async respuesta => {
        if (!respuesta.ok) throw new Error();
        const { service } = healthResponseSchema.parse(await respuesta.json());
        cambiarEstado({ activa: true, mensaje: 'API conectada: ' + service });
      })
      .catch(() => {
        if (!controlador.signal.aborted) cambiarEstado({ activa: false, mensaje: 'API sin conexión' });
      });
    return () => controlador.abort();
  }, []);
  return estado;
}
