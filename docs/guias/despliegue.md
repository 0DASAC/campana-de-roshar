# Desplegar en Vercel y Neon

## 1. Crear la base de datos

En Neon crea un proyecto con PostgreSQL 17 cerca de la región de la API. Conserva los parámetros TLS de las conexiones. Usa la [referencia de variables](../referencia/entorno.md) para separar las credenciales de la aplicación y de migración.

## 2. Preparar las migraciones

1. En GitHub, guarda la conexión directa de Neon como secreto `DIRECT_URL` del entorno `production`.
2. Ejecuta [Migrar base de datos de producción](../../.github/workflows/migrate-production.yaml) desde GitHub Actions en la rama `main`. Este proceso manual aplica las migraciones pendientes con `pnpm db:deploy` y carga o actualiza el catálogo con `pnpm db:seed`.
3. Espera a que termine antes de publicar código que dependa del nuevo esquema. Los despliegues automáticos de Vercel funcionan de manera independiente.

## 3. Publicar las aplicaciones

Importa el mismo repositorio en dos proyectos. En ambos habilita el acceso a archivos fuera del directorio raíz para incluir `packages/`. Usa Node.js 24, la versión de pnpm del [repositorio](../../package.json) y las dependencias de desarrollo para compilar.

| Orden | Directorio raíz | Configuración | Variable de producción |
| --- | --- | --- | --- |
| 1. API | `apps/api` | [Next.js y generación de Prisma](../../apps/api/vercel.json) | `DATABASE_URL` de Neon con conexiones agrupadas y [variables de sesión](../referencia/entorno.md#cuentas-y-sesiones) `BETTER_AUTH_URL` y `BETTER_AUTH_SECRET` |
| 2. Web | `apps/web` | [Vite y reenvío de rutas](../../apps/web/vercel.ts) | `API_ORIGIN` con el dominio HTTPS estable de la API, sin `/api` |

Para las vistas previas configura otra base o rama de Neon, aplica allí las migraciones y ejecuta `pnpm db:seed` y usa una API de pruebas como destino de la web. El proceso de producción solo migra la base asociada a su secreto.

## Comprobar el despliegue

Sustituye el dominio de ejemplo por el de la web.

```bash
curl -i https://campana-web.vercel.app/api/health
curl -i https://campana-web.vercel.app/api/health/database
```

Comprueba que ambas rutas devuelvan HTTP 200 y el [JSON esperado](../referencia/api.md). Ante un 503 en la segunda, revisa la conexión de la API a Neon. Si recibes una página de inicio de sesión, revisa la protección de acceso entre proyectos.

## Referencias

- [Varias aplicaciones en un solo repositorio con Vercel](https://vercel.com/docs/monorepos)
- [Configuración programática de Vercel](https://vercel.com/docs/project-configuration/vercel-ts)
- [Agrupación de conexiones en Neon](https://neon.com/docs/connect/connection-pooling)
- [Configuración de Prisma 7](https://www.prisma.io/docs/orm/v7/reference/prisma-config-reference)
