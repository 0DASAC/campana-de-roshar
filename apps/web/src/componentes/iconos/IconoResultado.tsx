import complicacion from './complicacion.svg';
import oportunidad from './oportunidad.svg';

export function IconoResultado({ tipo, tamano = 40, decorativo = false }: {
  tipo: 'complicacion' | 'oportunidad'; tamano?: number; decorativo?: boolean;
}) {
  return <img src={tipo === 'complicacion' ? complicacion : oportunidad} width={tamano} height={tamano}
    alt={decorativo ? '' : tipo === 'complicacion' ? 'Complicación' : 'Oportunidad'} />;
}
