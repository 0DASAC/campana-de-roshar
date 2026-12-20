import { useEffect, useState } from 'react';
import { healthResponseSchema } from '@roshar/contracts';

export function App() {
  const [status, setStatus] = useState('Conectando con la API…');

  useEffect(() => {
    const controller = new AbortController();
    async function checkHealth() {
      try {
        const response = await fetch('/api/health', { signal: controller.signal });
        if (!response.ok) throw new Error('La API no responde.');
        const health = healthResponseSchema.parse(await response.json());
        setStatus(`API conectada: ${health.service}`);
      } catch {
        if (!controller.signal.aborted) setStatus('No se pudo conectar con la API. Comprueba que el backend esté iniciado.');
      }
    }
    void checkHealth();
    return () => controller.abort();
  }, []);

  return (
    <main>
      <p className="eyebrow">El Archivo de las Tormentas · Campaña de rol</p>
      <h1>Campaña de Roshar</h1>
      <p>Un lugar para tus personajes, sus habilidades y las aventuras que están por venir.</p>
      <p className="status" role="status">{status}</p>
    </main>
  );
}
