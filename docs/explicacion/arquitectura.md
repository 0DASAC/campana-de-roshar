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

## Organización por funcionalidad

La web aplica modelo, vista y controlador con funciones y componentes React. Cada funcionalidad reúne las piezas que necesita. En [personajes](../../apps/web/src/personajes) el flujo de edición tiene estas responsabilidades.

| Pieza | Responsabilidad |
| --- | --- |
| [Rutas](../../apps/web/src/rutas/Rutas.tsx) | Interpretan la URL, resuelven enlaces anteriores y montan el controlador correspondiente. Las rutas de página también deben admitir recarga directa en [Vercel](../../apps/web/vercel.ts). |
| [Controladores](../../apps/web/src/personajes/controladores) | Coordinan servicios, navegación, errores y el estado confirmado. Cancelan las consultas al desmontarse. |
| [Vistas](../../apps/web/src/personajes/vistas) | Presentan datos, enlaces y acciones recibidos por propiedades. |
| [Formularios](../../apps/web/src/personajes/formularios) | React Hook Form mantiene el borrador. Zod valida antes de emitir el evento de guardado. Los formularios desconocen las rutas y los servicios HTTP. |
| [Modelos](../../apps/web/src/personajes/modelos) | Transforman la representación del formulario y reconstruyen la ficha con los datos del catálogo. |
| [Servicios](../../apps/web/src/personajes/servicios) | Encapsulan HTTP y el almacenamiento del navegador. |

La ficha confirmada permanece visible al cancelar. Al editar se monta un formulario con los valores iniciales. Si falla el envío, se conserva el borrador. Solo después del guardado se aplican las preferencias pendientes y se confirma la ficha. Las medidas se mantienen en unidades base y se redondean únicamente al mostrarlas.

En la API, los [controladores HTTP](../../apps/api/src/app/api/personajes) validan las peticiones y eligen el estado de la respuesta. El [servicio de personajes](../../apps/api/src/personajes/servicioPersonajes.ts) reúne las operaciones y el acceso a Prisma: completa el catálogo, comprueba las asignaciones y agrupa la actualización de la ficha y la sustitución de puntos en una transacción. Las consultas y escrituras permanecen en el servicio, sin una capa de repositorios separada. La [prueba de integración](../../apps/api/pruebas/personajes/servicioPersonajes.integracion.ts) comprueba la reversión ante un fallo de persistencia. Los cambios de comportamiento se cubren con las [pruebas correspondientes](../referencia/comprobaciones.md#pruebas).

## Estilos y componentes

Los [estilos base](../../apps/web/src/estilos/base.css) definen el aspecto del documento, la tipografía y el foco. Las [variables compartidas](../../apps/web/src/estilos/variables.css) centralizan colores, espacios, radios y sombras. Usa las variantes de [los controles comunes](../../apps/web/src/componentes/Controles.tsx) para botones, campos, selectores, paneles, cabeceras, avisos y diálogos.

Cada pantalla o grupo de componentes mantiene sus reglas y adaptaciones móviles en un archivo `.module.css`. Limita los selectores de elementos a una clase local. Por ejemplo, los puntos de habilidad usan botones nativos con estilos propios. Las insignias, los colores por atributo y los selectores de unidades pertenecen a [los componentes de personajes](../../apps/web/src/personajes/componentes).
