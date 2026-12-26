// Asocia las URL con los controladores y redirige los enlaces anteriores de las fichas.
import { ControladorAcceso } from '../autenticacion/controladores/ControladorAcceso';
import { VistaCuenta } from '../autenticacion/VistaCuenta';
import { RutaProtegida } from '../autenticacion/RutaProtegida';
import { rutaAcceso, rutaRegistro, rutaCuenta } from './rutas';
import { ControladorOrdenesRadiantes } from '../ordenesRadiantes/controladores/ControladorOrdenesRadiantes';
import { rutaOrdenesRadiantes } from './rutas';
import { ControladorCaminos } from '../caminos/controladores/ControladorCaminos';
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
    <Route path={rutaCaminos} element={<ControladorCaminos />} />
    <Route path={`${rutaCaminos}/:id`} element={<ControladorCaminos key="detalle-camino" />} />
    <Route path={rutaEstados} element={<ControladorEstados />} />
    <Route path={rutaCartasEvento} element={<ControladorCartasEvento />} />
    <Route path={rutaEjemplo} element={<ControladorFichaEjemplo />} />
    <Route path={rutaObjetos} element={<ControladorObjetos />} />
    <Route path={rutaAcceso} element={<ControladorAcceso key="acceso" />} />
    <Route path={rutaRegistro} element={<ControladorAcceso key="registro" registro />} />
    <Route element={<RutaProtegida />}>
      <Route path={rutaCuenta} element={<VistaCuenta />} />
      <Route path={rutaPersonajes} element={<ControladorPersonajes />} />
      <Route path={patronFicha} element={<Ficha />} />
    </Route>
    <Route path="*" element={<Navigate replace to={rutaPersonajes} />} />
  </Routes>;
}
