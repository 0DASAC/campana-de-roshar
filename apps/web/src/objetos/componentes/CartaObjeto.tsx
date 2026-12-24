import type { Objeto } from '@roshar/contracts';
import type { UnidadDistancia } from '@roshar/dominio';
import { Icono } from '../../componentes/Icono';
import { caracteristicas, detalles } from '../modelos/objeto';
import { Ilustracion } from './Ilustracion';
import estilos from './CartaObjeto.module.css';

type Propiedades = { objeto: Objeto; unidad?: UnidadDistancia; alCerrar?: () => void };

function Habilidades({ habilidades }: { habilidades: Objeto['habilidades'] }) {
  if (!habilidades.length) return null;
  return <div className={estilos.reglas}>
    {habilidades.map(habilidad => <section key={habilidad.orden}>
      {habilidad.nombre && <strong>{habilidad.nombre}:</strong>}
      <p>{habilidad.descripcion}</p>
    </section>)}
  </div>;
}

export function CartaObjeto({ objeto, unidad, alCerrar }: Propiedades) {
  const destacados = Object.entries(caracteristicas(objeto));
  const datos = Object.entries(detalles(objeto, unidad));
  const descripcion = objeto.descripcion && <p className={estilos.descripcion}>{objeto.descripcion}</p>;

  return <article className={estilos.carta} aria-label={objeto.nombre}>
    <header className={estilos.cabecera}>
      <div className={estilos.tipo}>
        {objeto.categoria}{objeto.subcategoria && ' · ' + objeto.subcategoria}
      </div>
      <h2>{objeto.nombre}</h2>
      {alCerrar && <button type="button" aria-label="Cerrar" onClick={alCerrar}><Icono nombre="cerrar" /></button>}
    </header>
    <div className={estilos.contenido}>
      <Habilidades habilidades={objeto.habilidades.filter(h => h.posicion === 'Superior')} />
      <div className={estilos.resumen}>
        <div className={estilos.marco}><Ilustracion objeto={objeto} /></div>
        <div className={estilos.ficha}>
          {destacados.length > 0 && <dl className={estilos.valores}>
            {destacados.map(([nombre, valor]) => <div key={nombre}><dt>{nombre}</dt><dd>{valor}</dd></div>)}
          </dl>}
          {datos.length > 0 ? <dl className={estilos.detalles}>
            {datos.map(([nombre, valor]) => <div key={nombre}><dt>{nombre}</dt><dd>{valor}</dd></div>)}
          </dl> : descripcion}
        </div>
      </div>
      <Habilidades habilidades={objeto.habilidades.filter(h => h.posicion === 'Inferior')} />
      {datos.length > 0 && descripcion}
      {(objeto.ilustradorOriginal || objeto.derechosOriginales) && <footer>
        Carta original · {[objeto.ilustradorOriginal, objeto.derechosOriginales].filter(Boolean).join(' · ')}
      </footer>}
    </div>
  </article>;
}
