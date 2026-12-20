# API y pantalla de estado

La [pantalla inicial](../../apps/web/src/App.tsx) muestra un mensaje de carga mientras consulta `/api/health`. Si recibe una respuesta satisfactoria y el JSON cumple [`healthResponseSchema`](../../packages/contracts/src/index.ts), muestra el servicio conectado. Tanto un fallo de red como una respuesta inválida activan el mensaje de error.

La pantalla solo comprueba la API. La segunda ruta permite diagnosticar PostgreSQL por separado. Ambas responden JSON con `Cache-Control: no-store`.

| Petición | Respuesta |
| --- | --- |
| [GET /api/health](../../apps/api/src/app/api/health/route.ts) | HTTP 200 con `status: ok`, `service: roshar-api` y `timestamp` en formato ISO. Funciona aunque PostgreSQL esté caído. |
| [GET /api/health/database](../../apps/api/src/app/api/health/database/route.ts) | HTTP 200 con `{"status":"ok","database":"connected"}` o HTTP 503 con `{"status":"error","database":"unavailable"}`. |

## Patrón de implementación

Las rutas `route.ts` traducen el resultado a HTTP. El [servicio de base de datos](../../apps/api/src/services/database-health.ts) ejecuta `SELECT 1` mediante `getDatabase()`. La respuesta de error omite los detalles de conexión.

Para los datos que consume React, define el esquema Zod en `@roshar/contracts` y deriva el tipo con `z.infer`. El servidor usa el tipo y la web valida el JSON recibido. La ruta que comprueba PostgreSQL define su propio contrato de respuesta.

[Diagnóstico local](comprobaciones.md#diagnóstico-local)
