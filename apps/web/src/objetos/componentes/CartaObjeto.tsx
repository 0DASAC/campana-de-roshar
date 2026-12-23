import type { Objeto } from '@roshar/contracts';
import { Icono } from '../../componentes/Icono';
import { caracteristicas, detalles } from '../modelos/objeto';
import { Ilustracion } from './Ilustracion';
import estilos from './CartaObjeto.module.css';

type Propiedades = { objeto: Objeto; alCerrar?: () => void };

export function CartaObjeto({ objeto, alCerrar }: Propiedades) {
  const destacados = Object.entries(caracteristicas(objeto));
  const datos = Object.entries(detalles(objeto));
  const descripcion = objeto.descripcion && <p className={estilos.descripcion}>{objeto.descripcion}</p>;

  return <article className={estilos.carta} aria-label={objeto.nombre}>
    <header className={estilos.cabecera}>
      <div className={estilos.tipo}>
        {objeto.tipo}{'subtipo' in objeto && ' · ' + objeto.subtipo}
        {objeto.objetoInvestido && ' · Objeto Investido'}
      </div>
      <h2>{objeto.nombre}</h2>
      {alCerrar && <button type="button" aria-label="Cerrar" onClick={alCerrar}><Icono nombre="cerrar" /></button>}
    </header>
    <div className={estilos.contenido}>
      <div className={estilos.resumen}>
        <div className={estilos.marco}><Ilustracion objeto={objeto} /></div>
        <div className={estilos.ficha}>
          {destacados.length > 0 && <dl className={estilos.valores}>
            {destacados.map(([nombre, valor]) => <div key={nombre}><dt>{nombre}</dt><dd>{valor}</dd></div>)}
          </dl>}
          {datos.length > 0 ? <dl className={estilos.detalles}>
            {datos.map(([nombre, valor]) => <div key={nombre}><dt>{nombre}</dt><dd>{valor}</dd></div>)}
          </dl> : descripcion}
          {'soloReverso' in objeto && objeto.soloReverso && <p>Solo se dispone del reverso de esta carta.</p>}
        </div>
      </div>
      {objeto.reglas && <section className={estilos.reglas}>
        <h3>Reglas de uso</h3>
        {objeto.reglas.split('\n').map((parrafo, indice) => <p key={indice}>{parrafo}</p>)}
      </section>}
      {datos.length > 0 && descripcion}
      {(objeto.ilustradorOriginal || objeto.derechosOriginales) && <footer>
        Carta original · {[objeto.ilustradorOriginal, objeto.derechosOriginales].filter(Boolean).join(' · ')}
      </footer>}
    </div>
  </article>;
}
