# Variables y entornos

Las variables exportadas en la terminal tienen prioridad sobre el `.env` de la raíz. Consulta los valores locales en [.env.example](../../.env.example). Mantén las credenciales fuera de Git y de variables públicas `VITE_*`.

| Variable | Consumidor | Local | Despliegue previsto |
| --- | --- | --- | --- |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | [Compose](../../compose.yaml) | Inicializan un volumen vacío | No se usan en Vercel |
| `POSTGRES_PORT` | Compose | Puerto local de PostgreSQL, por defecto 5432 | No se usa en Vercel |
| `DATABASE_URL` | [Cliente de Prisma](../../packages/database/src/index.ts) | Conexión a Docker | API en Vercel, conexiones agrupadas de Neon |
| `DIRECT_URL` | [Herramienta de línea de comandos de Prisma](../../packages/database/prisma.config.ts) | Opcional, si se omite usa `DATABASE_URL` | Secreto del entorno `production` de GitHub, conexión directa a Neon |
| `API_PROXY_TARGET` | [Vite](../../apps/web/vite.config.ts) | Por defecto `http://127.0.0.1:3000` | Solo desarrollo |
| `API_ORIGIN` | [Configuración web de Vercel](../../apps/web/vercel.ts) | Vite no la necesita | Origen HTTPS de la API sin ruta, credenciales ni parámetros |

[El código de configuración de la base de datos](../../packages/database/src/env.ts) busca la raíz del espacio de trabajo para leer `.env`. Omitir `DIRECT_URL` y definirla como una cadena vacía producen resultados distintos porque la configuración usa `??`. En local puedes dejar comentada la línea de ejemplo.

Si cambias el puerto o los datos de acceso, revisa también las direcciones de conexión. Modificar las variables de inicialización de Compose no actualiza las credenciales de un volumen existente. `pnpm db:down` conserva el volumen.

[Inicio local](../tutoriales/inicio-local.md) · [Configuración de producción y vistas previas](../guias/despliegue.md)
