// Conecta el seed de Prisma con el catálogo editable y libera la conexión al terminar.
import '../src/env';
import { cargarOrdenesRadiantes } from '../src/semillas/ordenesRadiantes';
import { cargarCaminos } from '../src/semillas/caminos';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';
import { cargarCatalogo } from '../src/semillas/catalogo';
import { cargarCartasEvento } from '../src/semillas/cartasEvento';
import { cargarCartasEstado } from '../src/semillas/cartasEstado';

const conexion = process.env.DIRECT_URL ?? process.env.DATABASE_URL;
if (!conexion) throw new Error('Configura DIRECT_URL o DATABASE_URL para cargar el catálogo.');
const cliente = new PrismaClient({ adapter: new PrismaPg({ connectionString: conexion }) });
try {
  await cargarCaminos(cliente);
  await cargarOrdenesRadiantes(cliente);
  await cargarCatalogo(cliente);
  await cargarCartasEvento(cliente);
  await cargarCartasEstado(cliente);
} finally {
  await cliente.$disconnect();
}
