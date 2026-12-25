import { BrowserRouter, Link, NavLink, useMatch } from 'react-router';
import { Boton } from './componentes/Controles';
import { Rutas } from './rutas/Rutas';
import { rutaInicio, rutaObjetos, rutaPersonajes } from './rutas/rutas';
import estilos from './App.module.css';
import estilosIndices from './rutas/Indices.module.css';

function Contenido() {
  const personajes = useMatch(rutaPersonajes);
  const objetos = useMatch(rutaObjetos);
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
    {(personajes || objetos) && <div className={estilos.navegacion}><div className={estilos.ancho}>
      <nav className={estilosIndices.indices} aria-label="Registros de campaña">
        <NavLink to={rutaPersonajes}>Personajes</NavLink>
        <NavLink to={rutaObjetos}>Objetos</NavLink>
      </nav>
    </div></div>}
    </div>
    <main className={estilos.ancho}><Rutas /></main>
  </>;
}

export function App() {
  return <BrowserRouter><Contenido /></BrowserRouter>;
}
