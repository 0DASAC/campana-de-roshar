import { useEffect, useState } from 'react';
import { healthResponseSchema } from '@roshar/contracts';
import { TablaPersonajes } from './personajes/TablaPersonajes';
import { HojaPersonaje } from './personajes/HojaPersonaje';

function EstadoApi() {
  const [estado, cambiarEstado] = useState('Conectando…');
  useEffect(() => {
    const controlador = new AbortController();
    fetch('/api/health', { signal: controlador.signal })
      .then(async respuesta => {
        if (!respuesta.ok) throw new Error();
        const { service } = healthResponseSchema.parse(await respuesta.json());
        cambiarEstado('API conectada: ' + service);
      })
      .catch(() => {
        if (!controlador.signal.aborted) cambiarEstado('API sin conexión');
      });
    return () => controlador.abort();
  }, []);
  return <span className="estado" data-activa={estado.startsWith('API conectada')} role="status">{estado}</span>;
}

export function App() {
  const id = new URLSearchParams(window.location.search).get('personaje');
  return <>
    <header className="barra">
      <div className="ancho">
        <a className="marca" href="./"><img src="/brujula.svg" alt="" />Campaña de Roshar</a>
        <EstadoApi />
      </div>
    </header>
    <main className="ancho">{id ? <HojaPersonaje id={id} /> : <TablaPersonajes />}</main>
  </>;
}
