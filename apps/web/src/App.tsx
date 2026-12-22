import { BrowserRouter, Link } from 'react-router';
import { Rutas } from './rutas/Rutas';
import { rutaPersonajes } from './rutas/rutas';
import { useEstadoApi } from './useEstadoApi';
import estilos from './App.module.css';

export function App() {
  const { activa, mensaje } = useEstadoApi();
  return <BrowserRouter>
    <header className={estilos.barra}>
      <div className={estilos.ancho}>
        <Link className={estilos.marca} to={rutaPersonajes}>
          <img src="/brujula.svg" alt="" />Campaña de Roshar
        </Link>
        <span className={estilos.estado} data-activa={activa} role="status">{mensaje}</span>
      </div>
    </header>
    <main className={estilos.ancho}><Rutas /></main>
  </BrowserRouter>;
}
