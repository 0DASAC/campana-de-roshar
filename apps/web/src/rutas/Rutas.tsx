// Asocia las URL con los controladores y redirige los enlaces anteriores de las fichas.
import { Navigate, NavLink, Outlet, Route, Routes, useParams, useSearchParams } from 'react-router';
import { ControladorObjetos } from '../objetos/controladores/ControladorObjetos';
import estilos from './Indices.module.css';
import { ControladorPersonajes } from '../personajes/controladores/ControladorPersonajes';
import { ControladorFicha } from '../personajes/controladores/ControladorFicha';
import { VistaInicio } from '../inicio/vistas/VistaInicio';
import { ControladorFichaEjemplo } from '../fichaEjemplo/controladores/ControladorFichaEjemplo';
import { patronFicha, rutaInicio, rutaEjemplo, rutaFicha, rutaObjetos, rutaPersonajes } from './rutas';

function Indices() {
  return <>
    <nav className={estilos.indices} aria-label="Registros de campaña">
      <NavLink to={rutaPersonajes}>Personajes</NavLink>
      <NavLink to={rutaObjetos}>Objetos</NavLink>
    </nav>
    <Outlet />
  </>;
}

function Inicio() {
  const [consulta] = useSearchParams();
  const id = consulta.get('personaje');
  return id ? <Navigate replace to={rutaFicha(id)} /> : <VistaInicio />;
}

function Ficha() {
  const { id } = useParams();
  return id ? <ControladorFicha key={id} id={id} /> : <Navigate replace to={rutaPersonajes} />;
}

export function Rutas() {
  return <Routes>
    <Route path={rutaInicio} element={<Inicio />} />
    <Route path="/enciclopedia/objetos" element={<Navigate replace to={rutaObjetos} />} />
    <Route path={rutaEjemplo} element={<ControladorFichaEjemplo />} />
    <Route element={<Indices />}>
      <Route path={rutaPersonajes} element={<ControladorPersonajes />} />
      <Route path={rutaObjetos} element={<ControladorObjetos />} />
    </Route>
    <Route path={patronFicha} element={<Ficha />} />
    <Route path="*" element={<Navigate replace to={rutaPersonajes} />} />
  </Routes>;
}
