import { BrowserRouter, Link } from 'react-router';
import { Boton } from './componentes/Controles';
import { Rutas } from './rutas/Rutas';
import { rutaInicio } from './rutas/rutas';
import estilos from './App.module.css';

export function App() {
  return <BrowserRouter>
    <header className={estilos.barra}>
      <div className={estilos.ancho}>
        <Link className={estilos.marca} to={rutaInicio}>
          <img src="/brujula.svg" alt="" />Campaña de Roshar
        </Link>
        <nav className={estilos.accesos} aria-label="Cuenta">
          <Boton disabled>Iniciar sesión</Boton>
          <Boton disabled variante="secundario">Registrarse</Boton>
        </nav>
      </div>
    </header>
    <main className={estilos.ancho}><Rutas /></main>
  </BrowserRouter>;
}
