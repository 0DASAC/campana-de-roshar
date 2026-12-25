// Inicia el ejemplo con las unidades del jugador y descarta los cambios al salir.
import { useState } from 'react';
import { calcularHabilidad } from '@roshar/dominio';
import { leerUnidades } from '../../personajes/servicios/preferenciasUnidades';
import { atletismo, fichaEjemplo } from '../datos/fichaEjemplo';
import { VistaEjemplo } from '../vistas/VistaEjemplo';

export function ControladorEjemplo() {
  const [unidades, actualizar] = useState(leerUnidades);
  return <VistaEjemplo ficha={fichaEjemplo} preferencias={unidades}
    puntos={atletismo.puntos} modificador={calcularHabilidad(fichaEjemplo[atletismo.atributo], atletismo.puntos)}
    cambiarUnidad={cambio => actualizar(actuales => ({ ...actuales, ...cambio }))} />;
}
