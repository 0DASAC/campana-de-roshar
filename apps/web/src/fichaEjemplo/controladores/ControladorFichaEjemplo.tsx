// Inicia el ejemplo con las unidades del jugador y descarta los cambios al salir.
import { useState } from 'react';
import { calcularHabilidad } from '@roshar/dominio';
import { leerUnidades } from '../../personajes/servicios/preferenciasUnidades';
import { atletismo, fichaEjemplo } from '../datos/fichaEjemplo';
import { VistaFichaEjemplo } from '../vistas/VistaFichaEjemplo';

export function ControladorFichaEjemplo() {
  const [unidades, actualizar] = useState(leerUnidades);
  return <VistaFichaEjemplo ficha={fichaEjemplo} preferencias={unidades}
    puntos={atletismo.puntos} modificador={calcularHabilidad(fichaEjemplo[atletismo.atributo], atletismo.puntos)}
    cambiarUnidad={cambio => actualizar(actuales => ({ ...actuales, ...cambio }))} />;
}
