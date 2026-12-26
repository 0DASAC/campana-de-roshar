import { expect, test, vi } from 'vitest';
const consultar = vi.hoisted(() => vi.fn().mockResolvedValue([]));
vi.mock('@roshar/database', () => ({ getDatabase: () => ({ principal: { findMany: consultar } }) }));
import { listarOrdenesRadiantes } from '../../src/ordenesRadiantes/servicioOrdenesRadiantes';

test('filtra las órdenes radiantes y ordena sus especialidades sin incluir caminos', async () => {
  await listarOrdenesRadiantes();
  expect(consultar).toHaveBeenCalledWith({
    where: { tipo: 'ordenRadiante' }, orderBy: { nombre: 'asc' },
    include: { especialidades: { orderBy: { orden: 'asc' } }, talentos: { include: { conexionesA: true, conexionesB: true } } },
  });
});
