// Responde a las comprobaciones de disponibilidad de la API.
import type { HealthResponse } from '@roshar/contracts';

export function GET() {
  const health: HealthResponse = { status: 'ok', service: 'roshar-api', timestamp: new Date().toISOString() };
  return Response.json(health, { headers: { 'Cache-Control': 'no-store' } });
}
