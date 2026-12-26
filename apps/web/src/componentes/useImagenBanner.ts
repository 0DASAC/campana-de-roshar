// Cambia el banner global de una vista y restaura el anterior al desmontarla.
import { useEffect } from 'react';

export function useImagenBanner(imagen?: string) {
  useEffect(() => {
    if (!imagen) return;
    const anterior = document.body.style.getPropertyValue('--imagen-banner');
    document.body.style.setProperty('--imagen-banner', `url(${JSON.stringify(imagen)})`);
    return () => {
      if (anterior) document.body.style.setProperty('--imagen-banner', anterior);
      else document.body.style.removeProperty('--imagen-banner');
    };
  }, [imagen]);
}
