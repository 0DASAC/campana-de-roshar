// Expone el estado de conexión de la API con PostgreSQL.
import { comprobarBaseDatos } from '../../../../servicios/estadoBaseDatos';

export const runtime = 'nodejs';

export async function GET() {
  try {
    await comprobarBaseDatos();
    return Response.json({ status: 'ok', database: 'connected' }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ status: 'error', database: 'unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
