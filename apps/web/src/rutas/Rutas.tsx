// Asocia las URL con los controladores y redirige los enlaces anteriores de las fichas.
import { Navigate, NavLink, Outlet, Route, Routes, useParams, useSearchParams } from 'react-router';
import { ControladorObjetos } from '../objetos/controladores/ControladorObjetos';
import estilos from './Indices.module.css';
import { ControladorPersonajes } from '../personajes/controladores/ControladorPersonajes';
import { ControladorFicha } from '../personajes/controladores/ControladorFicha';
import { patronFicha, rutaFicha, rutaObjetos, rutaPersonajes } from './rutas';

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
  return <Navigate replace to={id ? rutaFicha(id) : rutaPersonajes} />;
}

function Ficha() {
  const { id } = useParams();
  return id ? <ControladorFicha key={id} id={id} /> : <Navigate replace to={rutaPersonajes} />;
}

export function Rutas() {
  return <Routes>
    <Route path="/" element={<Inicio />} />
    <Route element={<Indices />}>
      <Route path={rutaPersonajes} element={<ControladorPersonajes />} />
      <Route path={rutaObjetos} element={<ControladorObjetos />} />
    </Route>
    <Route path={patronFicha} element={<Ficha />} />
    <Route path="*" element={<Navigate replace to={rutaPersonajes} />} />
  </Routes>;
}
