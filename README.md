# Campaña de Roshar

App no oficial para gestionar hojas de personaje y habilidades de nuestra campaña de rol en El Archivo de las Tormentas. Código abierto para compartir aventuras entre amigos.

## Requisitos

- Node.js 24 (versión fijada en `.nvmrc`).
- pnpm 12.30.1 (`npm install --global pnpm@12.30.1` si aún no lo tienes).
- Docker con Compose v2 para PostgreSQL local, o una instancia PostgreSQL externa.

## Inicio local

Desde la raíz del repositorio:

```bash
pnpm install
pnpm run setup
pnpm db:up
pnpm db:generate
pnpm db:deploy
pnpm dev
```

`pnpm run setup` crea `.env` a partir de `.env.example` sin sobrescribir un archivo existente. Revisa sus valores. Si cambias el puerto o las credenciales de PostgreSQL, actualiza también `DATABASE_URL` y `DIRECT_URL` si lo has definido. Las credenciales del ejemplo son solo para desarrollo local.

Abre http://127.0.0.1:5173. Vite sirve React y reenvía `/api/*` a Next.js en http://127.0.0.1:3000, conservando la ruta. La pantalla inicial comprueba la API usando un contrato compartido y validación con Zod. No necesita PostgreSQL para renderizarse.

```bash
curl http://127.0.0.1:5173/api/health
curl http://127.0.0.1:5173/api/health/database
```

El primer endpoint comprueba la API. El segundo ejecuta `SELECT 1` y devuelve HTTP 503 cuando la base de datos no está disponible.

## Estructura

```text
apps/
  web/                  React + Vite + TypeScript
  api/                  Next.js; Route Handlers bajo src/app/api
packages/
  contracts/            Tipos y esquemas Zod compartidos
  database/             Prisma, cliente PostgreSQL y migraciones; solo servidor
  eslint-config/        Reglas comunes y variantes React/Next.js
  typescript-config/    Configuraciones TypeScript estrictas
```

Cada paquete declara sus dependencias. Los módulos internos se enlazan mediante `workspace:*`; el catálogo de pnpm centraliza versiones comunes y el lockfile se versiona. Los paquetes internos exportan TypeScript fuente: Vite y Next.js lo compilan dentro de sus aplicaciones; no se publican por separado.

`@roshar/database` está marcado con `server-only` y no debe importarse desde React. Los contratos públicos se definen en `@roshar/contracts`; los tipos TypeScript no sustituyen la validación de datos recibidos.

## Comandos

| Comando | Función |
| --- | --- |
| `pnpm dev` | Genera Prisma e inicia ambas apps en paralelo |
| `pnpm lint` | ESLint en los paquetes y aplicaciones, sin warnings |
| `pnpm typecheck` | Genera Prisma y tipos de rutas; comprueba TypeScript |
| `pnpm build` | Genera Prisma y compila en orden de dependencias |
| `pnpm db:up` | Inicia PostgreSQL y espera su healthcheck |
| `pnpm db:down` | Detiene PostgreSQL conservando el volumen |
| `pnpm db:generate` | Genera el cliente Prisma; no requiere conexión |
| `pnpm db:migrate --name nombre` | Crea y aplica una migración de desarrollo |
| `pnpm db:deploy` | Aplica las migraciones versionadas, incluida la inicial |
| `pnpm db:studio` | Abre Prisma Studio |

La migración inicial crea la tabla `Character` con nombre y fechas. Para cambiar el esquema, edita `packages/database/prisma/schema.prisma` y ejecuta `pnpm db:migrate --name descripcion`. Versiona las migraciones; el cliente generado queda ignorado. `migrate dev` necesita permisos para crear su base de datos temporal (shadow database).

## Variables de entorno

El archivo `.env` raíz lo leen Compose, la configuración de Vite y el paquete de base de datos. Las variables inyectadas por el entorno tienen prioridad. `API_PROXY_TARGET` configura el destino del proxy de desarrollo. Solo las variables con prefijo `VITE_` se exponen al navegador: nunca uses ese prefijo para credenciales.

La API utiliza `DATABASE_URL`. Prisma CLI utiliza `DIRECT_URL` si está definida y, si no, `DATABASE_URL`, de modo que Docker local sigue funcionando con la configuración actual. En Neon se usa una URL con pooling para la API y una directa para las migraciones.

Las credenciales de PostgreSQL se aplican al inicializar un volumen vacío; cambiar `.env` no cambia la contraseña de una base existente. `db:down` conserva los datos.

## Verificación y despliegue

GitHub Actions instala con `--frozen-lockfile`, ejecuta lint y tipos, aplica las migraciones a PostgreSQL, compila y comprueba el endpoint de base de datos.

La configuración de producción usa dos proyectos de Vercel (`apps/web` y `apps/api`) y PostgreSQL en Neon. `apps/web/vercel.ts` genera el rewrite `/api/*` a partir de `API_ORIGIN`, configurado en Vercel; `apps/api/vercel.json` genera Prisma antes del build. El desarrollo local conserva el proxy de Vite y PostgreSQL en Docker.

Consulta [la guía de despliegue](docs/deployment.md) para configurar los proyectos, variables, previews y migraciones. El workflow manual **Migrar base de datos de producción** aplica las migraciones usando el secreto `DIRECT_URL` del environment `production` de GitHub. La CI habitual sigue probando una base efímera independiente.

El endpoint `/api/health` sirve para liveness y `/api/health/database` para readiness. Si alojas Next.js en un servidor propio, puedes usar `pnpm --filter @roshar/api start`; ese comando escucha en loopback para usarlo detrás de un proxy local. En Vercel no se ejecuta `next start`: la plataforma despliega los Route Handlers como funciones.

## Licencia

Consulta [LICENSE](./LICENSE).
