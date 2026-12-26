// Importa los caminos heroicos mediante el cargador compartido de árboles de talentos.
import { readFileSync } from 'node:fs';
import type { PrismaClient } from '../generated/prisma/client';
import { cargarPrincipales, type PrincipalJson } from './principales';

const datos = JSON.parse(readFileSync(new URL('../../prisma/semillas/caminos.json', import.meta.url), 'utf8')) as { caminos: PrincipalJson[] };
export function cargarCaminos(cliente: PrismaClient): Promise<void> {
  return cargarPrincipales(cliente, datos.caminos, 'camino', 'caminos');
}
