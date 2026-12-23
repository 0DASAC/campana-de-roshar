import { useState } from 'react';
import type { Objeto } from '@roshar/contracts';

export function Ilustracion({ objeto, miniatura = false }: { objeto: Objeto; miniatura?: boolean }) {
  const [fallo, indicarFallo] = useState(false);
  if (fallo || !objeto.imagen) return miniatura ? null : <span role="status">Ilustración no disponible</span>;
  return <img src={objeto.imagen} alt={miniatura ? '' : objeto.nombre}
    loading={miniatura ? 'lazy' : 'eager'} onError={() => indicarFallo(true)} />;
}
