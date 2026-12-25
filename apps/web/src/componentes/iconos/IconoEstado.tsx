import ventaja from './ventaja.svg';
import desventaja from './desventaja.svg';

export function IconoEstado({ tipo, tamano = 40, decorativo = false }: {
  tipo: 'ventaja' | 'desventaja'; tamano?: number; decorativo?: boolean;
}) {
  return <img src={tipo === 'ventaja' ? ventaja : desventaja} width={tamano} height={tamano}
    alt={decorativo ? '' : tipo === 'ventaja' ? 'Ventaja' : 'Desventaja'} />;
}
