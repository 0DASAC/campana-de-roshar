import { CabeceraPagina } from './componentes/Controles';
import { useEstadoApi } from './useEstadoApi';
import estilos from './App.module.css';

export function App() {
  const { activa, mensaje } = useEstadoApi();
  return <>
    <header className={estilos.barra}>
      <div className={estilos.ancho}>
        <a className={estilos.marca} href="/">
          <img src="/brujula.svg" alt="" />Campaña de Roshar
        </a>
        <span className={estilos.estado} data-activa={activa} role="status">{mensaje}</span>
      </div>
    </header>
    <main className={estilos.ancho}>
      <CabeceraPagina antetitulo="El Archivo de las Tormentas" acciones={null}>
        <h1>Campaña de Roshar</h1>
      </CabeceraPagina>
      <p>Un lugar para tus personajes, sus habilidades y las aventuras que están por venir.</p>
    </main>
  </>;
}
