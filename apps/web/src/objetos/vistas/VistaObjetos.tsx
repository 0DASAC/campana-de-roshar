import { Aviso, Boton, CabeceraPagina, Dialogo, Panel } from '../../componentes/Controles';
import { Icono } from '../../componentes/Icono';
import { CartaObjeto } from '../componentes/CartaObjeto';
import { Ilustracion } from '../componentes/Ilustracion';
import { resumen, type Objeto } from '../modelos/objeto';
import estilos from './VistaObjetos.module.css';

type Propiedades = {
  objetos: Objeto[] | null;
  error: boolean;
  seleccionado?: Objeto;
  alSeleccionar: (id: string | null) => void;
  alReintentar: () => void;
};

export function VistaObjetos({ objetos, error, seleccionado, alSeleccionar, alReintentar }: Propiedades) {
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
            <td>{objeto.tipo}</td>
            <td>{resumen(objeto)} <Icono nombre="abrir" /></td>
          </tr>)}
        </tbody>
      </table>}
    </Panel>
    {seleccionado && <Dialogo titulo={seleccionado.nombre} alCerrar={cerrar} ocupado={false}>
      <div className={estilos.cierre}><Boton variante="secundario" onClick={cerrar}>Cerrar</Boton></div>
      <CartaObjeto objeto={seleccionado} />
    </Dialogo>}
  </>;
}
