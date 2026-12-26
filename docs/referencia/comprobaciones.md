# Comprobaciones e integración continua

Desde la raíz, `pnpm lint` ejecuta ESLint sin permitir avisos, `pnpm typecheck` genera los tipos de Prisma y Next.js y comprueba TypeScript, y `pnpm build` compila las aplicaciones. Los tres funcionan sin conexión activa a PostgreSQL.

## Pruebas

Cada aplicación o paquete guarda sus pruebas en `pruebas/`, fuera de `src/`, y refleja la ruta del módulo probado. Por ejemplo, `apps/api/src/http/respuestas.ts` tiene sus pruebas en `apps/api/pruebas/http/respuestas.test.ts`. Las pruebas unitarias y de componentes usan `.test.ts` o `.test.tsx`; las de integración, `.integracion.ts`.

Las pruebas de navegador usan `.spec.ts` y se agrupan por funcionalidad porque comprueban flujos completos. [Vitest](../../vitest.config.ts) distingue las pruebas unitarias de las de integración; [Playwright](../../apps/web/playwright.config.ts) solo descubre archivos `.spec.ts` para evitar ejecutar pruebas unitarias con el navegador.

| Comando desde la raíz | Cobertura | Requisitos |
| --- | --- | --- |
| `pnpm test` | Vitest comprueba dominio, contratos, utilidades HTTP y componentes de React con Testing Library. | Dependencias instaladas. |
| `pnpm test:integracion` | Vitest comprueba la reversión de la transacción de guardado y la repetición del seed del catálogo. | Docker. |
| `pnpm test:navegador` | Ejecuta la prueba de integración y Playwright comprueba la creación, la consulta, la edición, la recarga y el borrado de personajes en escritorio y móvil a través de la web y la API compiladas. | Ejecuta antes `pnpm build`. Usa Docker, Google Chrome y los puertos locales 3111 y 4173 libres. |

Las pruebas de semillas comprueban las tres conexiones del punto de unión de Asesino y el Paso firme aislado del Duelista. Para las nueve órdenes radiantes comparan todas las aristas con una [lista esperada independiente](../../packages/database/pruebas/semillas/datos/conexionesOrdenesRadiantes.json), además de verificar los textos y la repetición de la carga. Si se corrige el grafo del catálogo, revisa y actualiza también las aristas esperadas; no las regeneres a partir de la base persistida.

El [script de integración](../../scripts/probar-integracion.mjs) crea un contenedor temporal de PostgreSQL en un puerto local libre, aplica las migraciones, ejecuta `pnpm db:seed` y lo elimina al terminar. Sustituye las dos conexiones de la base para que las pruebas sean independientes del archivo `.env`.

[GitHub Actions](../../.github/workflows/ci.yaml) ejecuta las comprobaciones estáticas, las pruebas y la compilación. Comprueba la conexión por HTTP y reutiliza el PostgreSQL temporal del trabajo para [las pruebas con Chromium](../../apps/web/pruebas/personajes/personajes.spec.ts).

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
