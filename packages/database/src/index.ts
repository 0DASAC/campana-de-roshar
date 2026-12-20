import 'server-only';
import './env';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/client';

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
  clasePrisma?: typeof PrismaClient;
};

export function getDatabase(): PrismaClient {
  // Tras regenerar Prisma, la recarga de Next.js puede conservar el cliente del esquema anterior.
  const anterior = globalForPrisma.prisma;
  if (anterior && (process.env.NODE_ENV !== 'development' || globalForPrisma.clasePrisma === PrismaClient)) {
    return anterior;
  }
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('Falta configurar DATABASE_URL en el servidor.');
  const adapter = new PrismaPg({ connectionString, connectionTimeoutMillis: 5000 });
  const prisma = new PrismaClient({ adapter });
  globalForPrisma.prisma = prisma;
  globalForPrisma.clasePrisma = PrismaClient;
  void anterior?.$disconnect();
  return prisma;
}
