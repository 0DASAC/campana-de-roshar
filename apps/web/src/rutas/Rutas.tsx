// Asocia las URL con los controladores y redirige los enlaces anteriores de las fichas.
import { Navigate, Route, Routes } from 'react-router';
import { ControladorPersonajes } from '../personajes/controladores/ControladorPersonajes';
import { rutaPersonajes } from './rutas';

export function Rutas() {
  return <Routes>
    <Route path={rutaPersonajes} element={<ControladorPersonajes />} />
    <Route path="*" element={<Navigate replace to={rutaPersonajes} />} />
  </Routes>;
}
