// La enciclopedia usa datos ficticios sin depender de los personajes de la campaña.
import type { FichaPersonaje } from '@roshar/contracts';

export const atletismo = { id: 'atletismo', nombre: 'Atletismo', atributo: 'fuerza', puntos: 1 } as const;

export const fichaEjemplo: FichaPersonaje = {
  id: 'ejemplo', nombre: 'Lira', nivel: 1, nombreJugador: 'Sol', ascendencia: 'Humana', caminos: ['Cazadora'],
  fuerza: 2, velocidad: 1, intelecto: 1, voluntad: 1, discernimiento: 2, presencia: 0,
  saludActual: 8, saludMaxima: 12, concentracionActual: 3, concentracionMaxima: 3,
  investiduraActual: 0, investiduraMaxima: 0, desvio: 0,
  defensaFisica: 13, defensaCognitiva: 12, defensaEspiritual: 12,
  capacidadLevantamientoKg: 50, movimientoMetros: 6, alcanceSentidosMetros: 9,
  cantidadDadosRecuperacion: 1, carasDadoRecuperacion: 6,
  habilidades: [
    { id: 'agilidad', nombre: 'Agilidad', atributo: 'velocidad', puntos: 0 },
    atletismo,
    { id: 'disciplina', nombre: 'Disciplina', atributo: 'voluntad', puntos: 0 },
    { id: 'saber', nombre: 'Saber', atributo: 'intelecto', puntos: 1 },
    { id: 'percepcion', nombre: 'Percepción', atributo: 'discernimiento', puntos: 1 },
    { id: 'supervivencia', nombre: 'Supervivencia', atributo: 'discernimiento', puntos: 1 },
  ],
};
