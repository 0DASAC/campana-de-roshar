// Muestra el glifo de un camino heroico o una orden radiante junto a su nombre.
import estilos from './IconoPrincipal.module.css';

export function IconoPrincipal({ icono, tamano }: {
  icono: string | null | undefined;
  tamano: 'lista' | 'detalle';
}) {
  if (!icono) return null;
  return <img className={`${estilos.icono} ${estilos[tamano]}`} src={icono} alt="" />;
}
