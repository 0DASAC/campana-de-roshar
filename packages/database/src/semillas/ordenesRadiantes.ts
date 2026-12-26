// Importa las órdenes radiantes del catálogo proporcionado sin alterar sus textos.
import { readFileSync } from 'node:fs';
import type { PrismaClient } from '../generated/prisma/client';
import { cargarPrincipales, type PrincipalJson } from './principales';

const datos = JSON.parse(readFileSync(new URL('../../prisma/semillas/ordenesRadiantes.json', import.meta.url), 'utf8')) as { ordenesRadiantes: PrincipalJson[] };
export function cargarOrdenesRadiantes(cliente: PrismaClient): Promise<void> {
  return cargarPrincipales(cliente, datos.ordenesRadiantes, 'ordenRadiante', 'ordenes-radiantes');
}
