// Proporciona el cliente Prisma compartido del servidor y clasifica los errores de conexión.
import 'server-only';
import './env';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/client';

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export function getDatabase(): PrismaClient {
  if (globalForPrisma.prisma) return globalForPrisma.prisma;
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('Falta configurar DATABASE_URL en el servidor.');
  const adapter = new PrismaPg({ connectionString, connectionTimeoutMillis: 5000 });
  const prisma = new PrismaClient({ adapter });
  globalForPrisma.prisma = prisma;
  return prisma;
}
