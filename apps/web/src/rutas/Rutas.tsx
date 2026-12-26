// Asocia las URL con los controladores y redirige los enlaces anteriores de las fichas.
import { ControladorOrdenesRadiantes } from '../ordenesRadiantes/controladores/ControladorOrdenesRadiantes';
import { rutaOrdenesRadiantes } from './rutas';
import { VistaDetalleCamino } from '../caminos/VistaDetalleCamino';
import { VistaCaminos } from '../caminos/VistaCaminos';
import { rutaCaminos } from './rutas';
import { Navigate, Route, Routes, useParams, useSearchParams } from 'react-router';
import { ControladorEstados } from '../cartasEstado/controladores/ControladorEstados';
import { ControladorCartasEvento } from '../cartasEvento/controladores/ControladorCartasEvento';
import { ControladorObjetos } from '../objetos/controladores/ControladorObjetos';
import { ControladorPersonajes } from '../personajes/controladores/ControladorPersonajes';
import { ControladorFicha } from '../personajes/controladores/ControladorFicha';
import { VistaInicio } from '../inicio/vistas/VistaInicio';
import { ControladorFichaEjemplo } from '../fichaEjemplo/controladores/ControladorFichaEjemplo';
import { patronFicha, rutaEstados, rutaCartasEvento, rutaInicio, rutaEjemplo, rutaFicha, rutaObjetos, rutaPersonajes } from './rutas';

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
    <Route path={`${rutaOrdenesRadiantes}/:id`} element={<ControladorOrdenesRadiantes key="detalle-orden" />} />
    <Route path={rutaOrdenesRadiantes} element={<ControladorOrdenesRadiantes />} />
    <Route path={rutaCaminos} element={<VistaCaminos />} />
    <Route path={`${rutaCaminos}/:id`} element={<VistaDetalleCamino />} />
    <Route path={rutaEstados} element={<ControladorEstados />} />
    <Route path={rutaCartasEvento} element={<ControladorCartasEvento />} />
    <Route path={rutaEjemplo} element={<ControladorFichaEjemplo />} />
      <Route path={rutaPersonajes} element={<ControladorPersonajes />} />
      <Route path={rutaObjetos} element={<ControladorObjetos />} />
    <Route path={patronFicha} element={<Ficha />} />
    <Route path="*" element={<Navigate replace to={rutaPersonajes} />} />
  </Routes>;
}
