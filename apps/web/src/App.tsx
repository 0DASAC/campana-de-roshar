// Monta la cabecera general y las rutas de la aplicación.
import { BrowserRouter, Link } from 'react-router';
import { Boton } from './componentes/Controles';
import { Rutas } from './rutas/Rutas';
import { rutaInicio } from './rutas/rutas';
import estilos from './App.module.css';

function Contenido() {
  return <>
    <div className={estilos.cabecera}>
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
    </div>
    <main className={estilos.ancho}><Rutas /></main>
  </>;
}

export function App() {
  return <BrowserRouter><Contenido /></BrowserRouter>;
}
