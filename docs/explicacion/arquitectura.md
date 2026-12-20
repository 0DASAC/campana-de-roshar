# Arquitectura y flujo de datos

La interfaz React y la API Next.js son aplicaciones independientes. Comparten contratos de datos y se comunican por HTTP. La API concentra el acceso a PostgreSQL.

```mermaid
flowchart LR
    Web["React en el navegador"] -->|"/api/*"| Entorno{"Entorno"}
    Entorno -->|Local| Vite["Vite · 5173"]
    Entorno -->|Producción| Reenvio["Vercel · web"]
    Vite --> Local["Next.js · 3000"]
    Reenvio --> Produccion["Vercel · API"]
    Local -->|Prisma| Docker[("PostgreSQL en Docker")]
    Produccion -->|Prisma| Neon[("PostgreSQL en Neon")]
```

## Decisiones de diseño

**Un espacio de trabajo con pnpm.** El [catálogo](../../pnpm-workspace.yaml) centraliza las versiones compartidas. Cada paquete declara sus dependencias internas con `workspace:*`. Los [comandos de la raíz](../../package.json) coordinan la generación de Prisma y la compilación. Las aplicaciones comparten [TypeScript](../../packages/typescript-config) y [ESLint](../../packages/eslint-config).

**Reglas compartidas.** [`@roshar/dominio`](../../packages/dominio/src/index.ts) define dados, medidas, conversiones y habilidades. La web usa estas reglas para presentar la ficha y [`@roshar/contracts`](../../packages/contracts/src/personajes.ts) las reutiliza al validar los datos de la API. Las preferencias de visualización pertenecen al navegador para que cada jugador pueda elegir sus unidades sin modificar el personaje.

**Dos aplicaciones, un prefijo HTTP.** [React](../../apps/web/src/App.tsx) pide rutas relativas bajo `/api/`. [Vite](../../apps/web/vite.config.ts) en desarrollo y [Vercel](../../apps/web/vercel.ts) en producción conservan la ruta hasta [Next.js](../../apps/api/src/app/api). Esto permite desplegar cada aplicación por separado. Si cambia el [contrato compartido](../../packages/contracts/src/index.ts), hay que prever que una versión anterior de la web pueda seguir usando la API.

**Un esquema, bases independientes.** Solo el servidor usa [`@roshar/database`](../../packages/database/src/index.ts). El cliente Prisma se crea al primer uso y se reutiliza en el proceso. [Docker Compose](../../compose.yaml) y Neon comparten el [esquema](../../packages/database/prisma/schema.prisma) y las [migraciones](../../packages/database/prisma/migrations). Los registros y el historial aplicado pertenecen a cada base. Por eso el [despliegue](../guias/despliegue.md) contempla una migración independiente.
