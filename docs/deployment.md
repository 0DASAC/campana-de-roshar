# Despliegue: Vercel y Neon

El mismo monorepo funciona con dos entornos: Vite + Next.js + PostgreSQL en Docker durante el desarrollo, y dos proyectos Vercel + PostgreSQL en Neon en producción. No es necesario publicar los paquetes compartidos ni construir contenedores para Vercel.

## 1. Crear la base de datos

Crea un proyecto Neon con PostgreSQL 17, como el contenedor local, y elige una región próxima a la API. Copia las dos conexiones desde el panel de Neon:

- `DATABASE_URL`: conexión con pooling para las consultas de la API.
- `DIRECT_URL`: conexión sin pooling para Prisma CLI y migraciones.

Conserva los parámetros TLS de las URLs que proporciona Neon. Los datos locales y los de producción son independientes: las migraciones comparten la estructura, no copian los registros.

El cliente actual usa `@prisma/adapter-pg` y funciona con PostgreSQL local y Neon mediante TCP. No hace falta cambiar de adaptador. Prisma CLI selecciona `DIRECT_URL ?? DATABASE_URL`; la API siempre utiliza `DATABASE_URL`.

## 2. Preparar las migraciones

En GitHub, crea el environment `production` y agrega su secreto `DIRECT_URL` con la conexión directa de Neon. Configura revisores y limita los despliegues del environment a `main` si tu plan lo permite.

Desde Actions, ejecuta **Migrar base de datos de producción** sobre el commit de `main` que vas a publicar. Es un workflow manual (`workflow_dispatch`), restringido a `main`, con ejecuciones serializadas y sin cancelación de migraciones en curso. Instala las dependencias y ejecuta `pnpm db:deploy`. Los pushes y pull requests no activan este workflow.

El workflow aplica todas las migraciones pendientes de ese commit. Comprueba que termine correctamente antes de publicar la API. En esta configuración las migraciones y el despliegue Vercel son pasos separados: el workflow no publica aplicaciones ni bloquea por sí mismo los despliegues de Vercel. Mantén los despliegues de producción de Vercel bajo control manual hasta integrar ambos pasos. Si habilitas despliegues automáticos, las migraciones necesarias deben aplicarse antes de publicar el código que depende de ellas.

En desarrollo crea las migraciones con `pnpm db:migrate --name descripcion` y versiónalas. En producción usa `pnpm db:deploy`; no ejecutes `migrate dev`, `db push` ni comandos de reset.

## 3. Crear el proyecto API en Vercel

Importa el repositorio y configura:

| Ajuste | Valor |
| --- | --- |
| Root Directory | `apps/api` |
| Framework | Next.js |
| Include source files outside Root Directory | Habilitado |
| Node.js | 24.x compatible con `engines.node` |
| pnpm | 12.30.1, según `packageManager` |
| Install Command | Del archivo `vercel.json` |
| Build Command | Del archivo `vercel.json` |
| Output Directory | Predeterminado de Next.js |

El build ejecuta `pnpm --filter @roshar/database db:generate && pnpm run build` desde `apps/api`. Generar Prisma no abre una conexión a la base de datos. Las migraciones se ejecutan por separado y no forman parte del build.

Configura `DATABASE_URL` con pooling en el entorno Production de la API. `DIRECT_URL` solo es necesaria donde se ejecuta Prisma CLI; no hace falta configurarla en Vercel si las migraciones se ejecutan exclusivamente en GitHub Actions.

Vercel debe usar la versión fijada de pnpm, no una versión distinta deducida únicamente del lockfile. Si es necesario, habilita `ENABLE_EXPERIMENTAL_COREPACK=1` en ambos proyectos. No reduzcas la instalación solo a dependencias de producción: el build necesita TypeScript, Prisma CLI y los paquetes de configuración.

Despliega la API después de aplicar las migraciones y copia su dominio HTTPS estable. Verifica `/api/health` y `/api/health/database` directamente en ese dominio.

## 4. Crear el proyecto web en Vercel

Importa otra vez el mismo repositorio y configura:

| Ajuste | Valor |
| --- | --- |
| Root Directory | `apps/web` |
| Framework | Vite |
| Include source files outside Root Directory | Habilitado |
| Node.js / pnpm | Igual que la API |
| Install Command | `pnpm install --frozen-lockfile` |
| Build Command | `pnpm run build` |
| Output Directory | `dist` |

Configura `API_ORIGIN` en Production con el origen de la API, por ejemplo `https://campana-api.vercel.app`. Es un ejemplo: utiliza el dominio real del proyecto API. No incluyas `/api`, credenciales ni parámetros.

`vercel.ts` permite leer esa variable al evaluar la configuración del despliegue, sin fijar dominios en el repositorio. El despliegue falla explícitamente si falta la variable o no es un origen HTTPS válido. No se usa `API_ORIGIN` al ejecutar Vite localmente ni `pnpm build` fuera de Vercel. Para usar Vercel CLI, la variable también debe estar disponible durante la evaluación de la configuración; vincula y descarga las variables del entorno correspondiente antes de construir.

La regla conserva la ruta: `/api/health` se reenvía a `https://campana-api.vercel.app/api/health`. El navegador utiliza rutas relativas y no necesita acceder directamente al dominio API. Esta regla no constituye autenticación; los endpoints de la API siguen siendo accesibles según sus propias políticas.

Si Vercel Deployment Protection protege el dominio de la API, el proxy debe poder autenticarse contra esa protección antes de funcionar. Revisa su configuración; un rewrite no evita la protección. No apuntes a una API protegida esperando que el navegador pueda resolver ese acceso automáticamente.

## 5. Previews independientes

Las variables de Production y Preview se configuran por separado. Para pruebas usa una base o rama independiente de Neon, con sus propias URLs, aplica allí las migraciones y despliega una API de pruebas. Configura `API_ORIGIN` de la web Preview con el dominio de esa API. Esta configuración no crea ramas de Neon ni vincula automáticamente previews de ambos proyectos.

No asignes las credenciales de producción a las previews. El workflow de producción no migra bases de previews.

## Variables por entorno

| Variable | Local | API Vercel | Web Vercel | GitHub `production` |
| --- | --- | --- | --- | --- |
| `DATABASE_URL` | Docker, `.env` raíz | Neon con pooling | No | No necesaria |
| `DIRECT_URL` | Opcional; usa `DATABASE_URL` si falta | No necesaria para runtime | No | Secreto: Neon sin pooling |
| `API_PROXY_TARGET` | `http://127.0.0.1:3000` | No | No | No |
| `API_ORIGIN` | No necesaria para Vite | No | Origen HTTPS de la API | No |
| `POSTGRES_*` | Docker Compose | No | No | No |

No subas archivos `.env`, credenciales ni archivos de vinculación `.vercel/`. La web no recibe conexiones PostgreSQL ni variables con credenciales. Las variables del entorno tienen prioridad sobre el archivo local.

## Comprobar el despliegue

Sustituye el dominio de ejemplo por el dominio real de la web:

```bash
curl --fail https://campana-web.vercel.app/api/health
curl --fail https://campana-web.vercel.app/api/health/database
```

Ambos deben responder HTTP 200 con `status: ok`. Una respuesta 503 en el segundo indica que debes revisar la conexión a PostgreSQL; una respuesta de protección o login indica un problema de acceso entre proyectos. Usa HTTPS y la misma región para API y base de datos cuando sea posible.

## Desarrollo local

El flujo local continúa igual:

```bash
pnpm run setup
pnpm db:up
pnpm db:generate
pnpm db:deploy
pnpm dev
```

No hace falta tener una cuenta Vercel ni Neon para trabajar localmente. No ejecutes comandos de base de datos con credenciales de producción cargadas en la terminal de desarrollo.

## Referencias

- [Monorepos en Vercel](https://vercel.com/docs/monorepos)
- [Configuración programática de Vercel](https://vercel.com/docs/project-configuration/vercel-ts)
- [Pooling de Neon](https://neon.com/docs/connect/connection-pooling)
- [Configuración de Prisma 7](https://www.prisma.io/docs/orm/v7/reference/prisma-config-reference)
