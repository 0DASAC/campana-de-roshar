// Asocia las URL con los controladores y redirige los enlaces anteriores de las fichas.
import { Navigate, Route, Routes, useParams, useSearchParams } from 'react-router';
import { ControladorPersonajes } from '../personajes/controladores/ControladorPersonajes';
import { ControladorFicha } from '../personajes/controladores/ControladorFicha';
import { patronFicha, rutaFicha, rutaPersonajes } from './rutas';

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
    <Route path={rutaPersonajes} element={<ControladorPersonajes />} />
    <Route path={patronFicha} element={<Ficha />} />
    <Route path="*" element={<Navigate replace to={rutaPersonajes} />} />
  </Routes>;
}
