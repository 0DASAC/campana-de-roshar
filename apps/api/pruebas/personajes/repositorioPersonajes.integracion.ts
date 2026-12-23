import { expect, it } from 'vitest';
import { entradaEditarPersonaje } from '@roshar/contracts';
import { crearPersonaje, eliminarPersonaje, sustituirFicha } from '../../src/personajes/repositorioPersonajes';
import { obtenerFicha } from '../../src/personajes/servicioPersonajes';

it('revierte los cambios y recupera las asignaciones anteriores si falla la inserción de puntos', async () => {
  if (!process.env.BASE_PRUEBAS || process.env.DATABASE_URL !== process.env.BASE_PRUEBAS) {
    throw new Error('Se necesita la base temporal de pruebas.');
  }
  const { id } = await crearPersonaje('Prueba de transacción');
  try {
    const inicial = entradaEditarPersonaje.parse(await obtenerFicha(id));
    await sustituirFicha(id, { ...inicial, habilidades: [{ id: 'agilidad', puntos: 2 }] });
    const anterior = await obtenerFicha(id);
    expect(anterior?.habilidades.find(fila => fila.id === 'agilidad')?.puntos).toBe(2);

    // La clave foránea falla después de actualizar el personaje y borrar las filas previas.
    await expect(sustituirFicha(id, {
      ...inicial, nombre: 'Cambio parcial', habilidades: [{ id: 'inexistente', puntos: 1 }],
    })).rejects.toMatchObject({ code: 'P2003' });
    expect(await obtenerFicha(id)).toEqual(anterior);
  } finally {
    await eliminarPersonaje(id);
  }
});
