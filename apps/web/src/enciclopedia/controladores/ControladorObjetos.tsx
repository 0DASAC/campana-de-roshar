// Coordina la carga del catálogo, los reintentos y la carta seleccionada.
import { useEffect, useState } from 'react';
import type { Objeto } from '@roshar/contracts';
import { leerUnidades } from '../../personajes/servicios/preferenciasUnidades';
import { cargarCatalogo } from '../../objetos/servicios/catalogo';
import { VistaObjetos } from '../vistas/VistaObjetos';

export function ControladorObjetos() {
  const [unidades] = useState(leerUnidades);
  const [objetos, cambiarObjetos] = useState<Objeto[] | null>(null);
  const [error, cambiarError] = useState(false);
  const [intento, reintentar] = useState(0);
  const [id, seleccionar] = useState<string | null>(null);

  useEffect(() => {
    const peticion = new AbortController();
    cargarCatalogo(peticion.signal).then(datos => {
      if (!peticion.signal.aborted) cambiarObjetos(datos);
    }).catch(() => {
      if (!peticion.signal.aborted) cambiarError(true);
    });
    return () => peticion.abort();
  }, [intento]);

  return <VistaObjetos unidad={unidades.alcance} objetos={objetos} error={error}
    seleccionado={objetos?.find(objeto => objeto.id === id)}
    alSeleccionar={seleccionar}
    alReintentar={() => { cambiarError(false); reintentar(intento + 1); }} />;
}
