import type { UnidadDistancia } from '@roshar/dominio';
import { Aviso, Boton, CabeceraPagina, Dialogo, Panel } from '../../componentes/Controles';
import { Icono } from '../../componentes/Icono';
import { CartaObjeto } from '../../objetos/componentes/CartaObjeto';
import { Ilustracion } from '../../objetos/componentes/Ilustracion';
import type { Objeto } from '@roshar/contracts';
import { resumen } from '../../objetos/modelos/objeto';
import estilos from './VistaObjetos.module.css';

type Propiedades = {
  unidad: UnidadDistancia;
  objetos: Objeto[] | null;
  error: boolean;
  seleccionado?: Objeto;
  alSeleccionar: (id: string | null) => void;
  alReintentar: () => void;
};

export function VistaObjetos({ unidad, objetos, error, seleccionado, alSeleccionar, alReintentar }: Propiedades) {
  const cerrar = () => alSeleccionar(null);
  return <>
    <CabeceraPagina antetitulo="El Archivo de las Tormentas" acciones={null}>
      <h1>Objetos</h1>
    </CabeceraPagina>
    <Panel className={estilos.registro}>
      {error && <Aviso error>No se pudo cargar el catálogo. <Boton onClick={alReintentar}>Reintentar</Boton></Aviso>}
      {!error && !objetos && <Aviso>Cargando objetos…</Aviso>}
      {objetos?.length === 0 && <Aviso>El catálogo está vacío.</Aviso>}
      {objetos && objetos.length > 0 && <table aria-label="Catálogo de objetos">
        <thead><tr><th>Objeto</th><th>Tipo</th><th>Características</th></tr></thead>
        <tbody>
          {objetos.map(objeto => <tr key={objeto.id}>
            <td>
              <button type="button" aria-haspopup="dialog" onClick={() => alSeleccionar(objeto.id)}>
                <Ilustracion objeto={objeto} miniatura />
                {objeto.nombre}
              </button>
            </td>
            <td>{objeto.categoria}</td>
            <td>{resumen(objeto)} <Icono nombre="abrir" /></td>
          </tr>)}
        </tbody>
      </table>}
    </Panel>
    {seleccionado && <Dialogo titulo={seleccionado.nombre} alCerrar={cerrar} ocupado={false} sinMarco>
      <CartaObjeto unidad={unidad} objeto={seleccionado} alCerrar={cerrar} />
    </Dialogo>}
  </>;
}
