import { getDatabase } from '@roshar/database';
import { expect, it } from 'vitest';
import { entradaEditarPersonaje } from '@roshar/contracts';
import { crearPersonaje, eliminarPersonaje, obtenerFicha, sustituirFicha } from '../../src/personajes/servicioPersonajes';

it('revierte los cambios y recupera las asignaciones anteriores si falla la inserción de puntos', async () => {
  if (!process.env.BASE_PRUEBAS || process.env.DATABASE_URL !== process.env.BASE_PRUEBAS) {
    throw new Error('Se necesita la base temporal de pruebas.');
  }
  const usuarioId = crypto.randomUUID();
  await getDatabase().usuario.create({ data: {
    id: usuarioId, nombre: 'Sol', nombreUsuario: 'sol', correo: 'sol@example.org',
  } });
  const { id } = await crearPersonaje(usuarioId, 'Prueba de transacción');
  try {
    const inicial = entradaEditarPersonaje.parse(await obtenerFicha(usuarioId, id));
    await sustituirFicha(usuarioId, id, { ...inicial, habilidades: [{ id: 'agilidad', puntos: 2 }] });
    const anterior = await obtenerFicha(usuarioId, id);
    expect(anterior?.habilidades.find(fila => fila.id === 'agilidad')?.puntos).toBe(2);

    // La clave foránea falla después de actualizar el personaje y borrar las filas previas.
    await expect(sustituirFicha(usuarioId, id, {
      ...inicial, nombre: 'Cambio parcial', habilidades: [{ id: 'inexistente', puntos: 1 }],
    })).rejects.toMatchObject({ code: 'P2003' });
    expect(await obtenerFicha(usuarioId, id)).toEqual(anterior);
  } finally {
    await eliminarPersonaje(usuarioId, id);
    await getDatabase().usuario.delete({ where: { id: usuarioId } });
  }
});
