import type { ResumenPersonaje } from '@roshar/contracts';
import { Link } from 'react-router';
import { Acciones, Aviso, Boton, CabeceraPagina, Panel } from '../../componentes/Controles';
import { Icono } from '../../componentes/Icono';
import estilos from './VistaPersonajes.module.css';

type Propiedades = {
  personajes: ResumenPersonaje[] | null;
  error: string;
  enlace: (id: string) => string;
  alCrear: () => void;
  alEliminar: (personaje: ResumenPersonaje) => void;
  alReintentar: () => void;
};

export function VistaPersonajes({ personajes, error, enlace, alCrear, alEliminar, alReintentar }: Propiedades) {
  return <>
    <CabeceraPagina antetitulo="El Archivo de las Tormentas"
      acciones={<Boton onClick={alCrear}><Icono nombre="sumar" />Nuevo personaje</Boton>}>
      <h1>Personajes</h1>
    </CabeceraPagina>
    <Panel className={estilos.registro}>
      {!personajes ? <Aviso>{error || 'Cargando personajes…'}
        {error && <Boton onClick={alReintentar}>Reintentar</Boton>}
      </Aviso> : <table aria-label="Personajes de la campaña">
        <thead><tr><th>Personaje</th><th>Jugador</th><th>Ascendencia</th><th>Nivel</th><th>Acciones</th></tr></thead>
        <tbody>
          {personajes.map(personaje => <tr key={personaje.id}>
            <td><Link className={estilos.nombre} to={enlace(personaje.id)}>
              <span className={estilos.sello}><Icono nombre="persona" tamano={21} /></span>
              {personaje.nombre}
            </Link></td>
            <td>{personaje.nombreJugador || '—'}</td>
            <td>{personaje.ascendencia || '—'}</td>
            <td>{personaje.nivel}</td>
            <td><Acciones>
              <Link className={estilos.abrir} to={enlace(personaje.id)} aria-label={'Ver ficha de ' + personaje.nombre}>
                <span>Ver ficha</span><Icono nombre="abrir" tamano={16} />
              </Link>
              <Boton variante="borrar" onClick={() => alEliminar(personaje)}
                aria-label={'Eliminar a ' + personaje.nombre}><Icono nombre="borrar" /></Boton>
            </Acciones></td>
          </tr>)}
          {!personajes.length && <tr><td colSpan={5}>
            <div className={estilos.vacio}>
              <img src="/bitacora.svg" alt="" />
              <h2>Aún no hay personajes</h2>
              <p>Crea tu primer personaje para comenzar la campaña.</p>
            </div>
          </td></tr>}
        </tbody>
      </table>}
    </Panel>
  </>;
}
