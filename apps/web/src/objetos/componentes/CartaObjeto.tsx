import { propiedades, type Objeto } from '../modelos/objeto';
import { Ilustracion } from './Ilustracion';
import estilos from './CartaObjeto.module.css';

export function CartaObjeto({ objeto }: { objeto: Objeto }) {
  const datos = Object.entries(propiedades(objeto));
  return <article className={estilos.carta} aria-label={objeto.nombre}>
    <div className={estilos.tipo}>
      {objeto.tipo}{'subtipo' in objeto && ' · ' + objeto.subtipo}
      {objeto.objetoInvestido && ' · Objeto Investido'}
    </div>
    <Ilustracion objeto={objeto} />
    {datos.length > 0 && <dl>
      {datos.map(([nombre, valor]) => <div key={nombre}><dt>{nombre}</dt><dd>{valor}</dd></div>)}
    </dl>}
    {objeto.reglas && <div className={estilos.reglas}>{objeto.reglas}</div>}
    {objeto.descripcion && <div className={estilos.descripcion}>{objeto.descripcion}</div>}
    {'soloReverso' in objeto && objeto.soloReverso && <div>Solo se dispone del reverso de esta carta.</div>}
    {(objeto.ilustradorOriginal || objeto.derechosOriginales) &&
      <small>Carta original · {[objeto.ilustradorOriginal, objeto.derechosOriginales].filter(Boolean).join(' · ')}</small>}
  </article>;
}
