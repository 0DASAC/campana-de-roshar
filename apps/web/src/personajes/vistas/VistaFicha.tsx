import { Link } from 'react-router';
import type { EdicionPersonaje, FichaPersonaje } from '@roshar/contracts';
import { Aviso, Boton, CabeceraPagina, Panel } from '../../componentes/Controles';
import { Icono } from '../../componentes/Icono';
import type { PreferenciasUnidades } from '../servicios/preferenciasUnidades';
import { FormularioFicha } from '../formularios/FormularioFicha';
import { ResumenFicha } from '../componentes/ResumenFicha';
import estilos from './VistaFicha.module.css';

type Propiedades = {
  ficha: FichaPersonaje | null;
  volver: string;
  error: string;
  edicion: boolean;
  alEditar: () => void;
  alCancelar: () => void;
  alGuardar: (datos: EdicionPersonaje) => Promise<void>;
  preferencias: PreferenciasUnidades;
  cambiarUnidad: (cambio: Partial<PreferenciasUnidades>) => void;
  avisoUnidades: boolean;
};

export function VistaFicha({ ficha, volver, error, edicion, alEditar, alCancelar, alGuardar,
  preferencias, cambiarUnidad, avisoUnidades }: Propiedades) {
  return <>
    <Link className={estilos.volver} to={volver}><Icono nombre="volver" />Personajes</Link>
    {!ficha ? <Panel><Aviso>{error || 'Cargando ficha…'}</Aviso></Panel>
      : edicion ? <FormularioFicha ficha={ficha} error={error} alCancelar={alCancelar}
          alGuardar={alGuardar} preferencias={preferencias} cambiarUnidad={cambiarUnidad} />
      : <>
        <CabeceraPagina compacta antetitulo="Hoja de personaje"
          acciones={<Boton onClick={alEditar}><Icono nombre="editar" />Editar ficha</Boton>}>
          <h1>{ficha.nombre}</h1>
        </CabeceraPagina>
        <ResumenFicha ficha={ficha} preferencias={preferencias} cambiarUnidad={cambiarUnidad} />
      </>}
    {avisoUnidades && <p role="status">El navegador no pudo guardar las unidades. Se usarán mientras tengas esta ficha abierta.</p>}
  </>;
}
