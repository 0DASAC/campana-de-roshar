import { rutaOrdenesRadiantes } from '../../rutas/rutas';
import { rutaCaminos } from '../../rutas/rutas';
import { Link } from 'react-router';
import { ControladorPersonajes } from '../../personajes/controladores/ControladorPersonajes';
import { Accesos } from '../../autenticacion/Accesos';
import { cliente } from '../../autenticacion/cliente';
import { CabeceraPagina } from '../../componentes/Controles';
import { Icono } from '../../componentes/Icono';
import iconoCaminos from './caminos-heroicos.svg';
import iconoHoja from './hoja-de-personaje.svg';
import iconoObjetos from './objetos.svg';
import glifoRadiante from './ordenes-radiantes.svg';
import { rutaEstados, rutaCartasEvento, rutaEjemplo, rutaObjetos, rutaPersonajes } from '../../rutas/rutas';
import estilos from './Inicio.module.css';

export function VistaInicio() {
  const { data, isPending } = cliente.useSession();
  return <>
    <CabeceraPagina antetitulo="El Archivo de las Tormentas">
      <h1>Campaña de Roshar</h1>
      {!isPending && !data && <Link className={estilos.personajes} to={rutaPersonajes}>
        <Icono nombre="persona" />Ver personajes<Icono nombre="abrir" />
      </Link>}
    </CabeceraPagina>
    {!isPending && data && <ControladorPersonajes key={data.user.id} enInicio />}
    {!isPending && !data && <section className={estilos.cuenta} aria-labelledby="titulo-cuenta">
      <span className={estilos.iconoCuenta}><Icono nombre="candado" tamano={26} /></span>
      <h2 id="titulo-cuenta">Tus personajes</h2>
      <p>Inicia sesión para crear y consultar tus fichas.</p>
      <div className={estilos.accionesCuenta}>
        <Accesos />
      </div>
    </section>}
    <section className={estilos.biblioteca}>
      <h2>Enciclopedia</h2>
      <p>¿Es tu primera partida? Aprende a leer una ficha o consulta el equipo para tu aventura.</p>
      <div className={estilos.entradas}>
        <Link className={estilos.entrada} to={rutaOrdenesRadiantes}><img src={glifoRadiante} alt="" /><div><h3>Órdenes radiantes</h3><p>Consulta las órdenes radiantes y sus especialidades.</p><strong>Ver órdenes <Icono nombre="abrir" /></strong></div></Link>
        <Link className={estilos.entrada} to={rutaCaminos}><img src={iconoCaminos} alt="" /><div><h3>Caminos heroicos</h3><p>Consulta los caminos y sus especialidades.</p><strong>Ver caminos <Icono nombre="abrir" /></strong></div></Link>
        <Link className={estilos.entrada} to={rutaEjemplo}>
          <img src={iconoHoja} alt="" />
          <div>
            <h3>Hoja de personaje</h3>
            <p>Descubre cómo se combinan los atributos y los puntos de habilidad en una ficha de ejemplo.</p>
            <strong>Ver ejemplo <Icono nombre="abrir" /></strong>
          </div>
        </Link>
        <Link className={estilos.entrada} to={rutaObjetos}>
          <img src={iconoObjetos} alt="" />
          <div>
            <h3>Catálogo de objetos</h3>
            <p>Elige un objeto para abrir su carta y consultar sus propiedades y usos.</p>
            <strong>Explorar objetos <Icono nombre="abrir" /></strong>
          </div>
        </Link>
        <Link className={estilos.entrada} to={rutaCartasEvento}>
          <span className={estilos.iconoCartas} aria-hidden="true" />
          <div><h3>Complicaciones y oportunidades</h3><p>Consulta las cartas de tus aventuras.</p>
            <strong>Ver cartas <Icono nombre="abrir" /></strong></div>
        </Link>
        <Link className={estilos.entrada} to={rutaEstados}>
          <span className={estilos.iconoEstados} aria-hidden="true" />
          <div><h3>Estados</h3><p>Consulta las ventajas y desventajas de los personajes.</p>
            <strong>Ver estados <Icono nombre="abrir" /></strong></div>
        </Link>
      </div>
    </section>
  </>;
}
