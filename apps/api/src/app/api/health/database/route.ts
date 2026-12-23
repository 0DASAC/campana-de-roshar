// Expone el estado de conexión de la API con PostgreSQL.
import { checkDatabase } from '../../../../services/database-health';

export const runtime = 'nodejs';

export async function GET() {
  try {
    await checkDatabase();
    return Response.json({ status: 'ok', database: 'connected' }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ status: 'error', database: 'unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
