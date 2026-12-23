// Adapta los valores del formulario al contrato de edición y reconstruye la ficha del borrador.
import { entradaEditarPersonaje, type EdicionPersonaje, type FichaPersonaje } from '@roshar/contracts';
import { z } from 'zod';

// Las filas vacías del formulario no son caminos. Las comas forman parte del nombre.
export const esquemaFormulario = entradaEditarPersonaje.safeExtend({
  caminos: z.array(z.string()).transform(filas => filas.filter(nombre => nombre.trim()))
    .pipe(entradaEditarPersonaje.shape.caminos),
});

export const numeroOpcional = (valor: string | number | null) =>
  valor === '' || valor === null ? null : Number(valor);

export const textoOpcional = (valor: string | null) => valor?.trim() || null;

export function combinarFicha(original: FichaPersonaje, datos: EdicionPersonaje): FichaPersonaje {
  const puntos = new Map(datos.habilidades.map(fila => [fila.id, fila.puntos]));
  return {
    ...original,
    ...datos,
    habilidades: original.habilidades.map(h => ({ ...h, puntos: puntos.get(h.id) ?? h.puntos })),
  };
}
