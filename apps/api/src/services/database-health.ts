import { getDatabase } from '@roshar/database';

export async function checkDatabase(): Promise<void> {
  await getDatabase().$queryRaw`SELECT 1`;
}
