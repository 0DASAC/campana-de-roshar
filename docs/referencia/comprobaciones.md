# Comprobaciones e integración continua

Desde la raíz, `pnpm lint` ejecuta ESLint sin permitir avisos, `pnpm typecheck` genera los tipos de Prisma y Next.js y comprueba TypeScript, y `pnpm build` compila las aplicaciones. Los tres funcionan sin conexión activa a PostgreSQL.

En cada envío de cambios o solicitud de incorporación de cambios, [GitHub Actions](../../.github/workflows/ci.yaml) también aplica las migraciones a una base temporal, inicia la API compilada y comprueba la conexión a PostgreSQL por HTTP. Estas comprobaciones no validan el cuerpo JSON, el reenvío de peticiones ni la interfaz. El repositorio aún no incluye el comando `pnpm test`, pruebas unitarias ni pruebas de navegador.

## Diagnóstico local

Con `pnpm dev` activo, compara [las respuestas esperadas](api.md) desde otra terminal.

```bash
curl -i http://127.0.0.1:3000/api/health
curl -i http://127.0.0.1:5173/api/health
curl -i http://127.0.0.1:5173/api/health/database
```

| Resultado | Qué revisar |
| --- | --- |
| Falla el puerto 3000 | Arranque de Next.js. |
| Funciona 3000 pero falla 5173 | Vite y [`API_PROXY_TARGET`](entorno.md). |
| La web muestra un error pese al HTTP 200 | JSON recibido y [esquema Zod](../../packages/contracts/src/index.ts). |
| Solo falla la última consulta con 503 | `docker compose ps postgres` y `DATABASE_URL`. |
| PostgreSQL responde pero faltan tablas | [Migraciones](../guias/crear-migracion.md). `SELECT 1` solo confirma la conexión. |
