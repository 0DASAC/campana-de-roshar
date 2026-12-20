# Campaña de Roshar

Usa [el índice del README](README.md#documentación) para consultar solo la guía que corresponda a la tarea. Ejecuta los comandos de pnpm desde la raíz.

## Idioma y nomenclatura

- Escribe en español la documentación, los comentarios, los textos de interfaz y las descripciones de las pruebas. Usa tildes y ñ en los textos.
- Usa los mismos términos en español en el código, los contratos y la base de datos. Esto incluye archivos, variables, funciones, tipos, componentes, rutas de la API, modelos de Prisma, campos, tablas y columnas.
- En los identificadores, omite las tildes y representa la ñ con `ni`. Por ejemplo, «campaña» se escribe `Campania` y «daño recibido», `danioRecibido`.
- Respeta los nombres que exigen las herramientas y bibliotecas, como `route.ts`, `GET` y `useState`. Conserva el código generado.

## Cómo trabajar en el repositorio

- Para cambios en la API, lee [apps/api/AGENTS.md](apps/api/AGENTS.md). Si cambia un contrato, revisa [Zod](packages/contracts/src/index.ts) y su consumidor en [React](apps/web/src/App.tsx). Mantén Prisma y las credenciales en el servidor.
- Para cambios de comportamiento, revisa las [especificaciones](docs/especificaciones). Consulta las decisiones de producto pendientes con el usuario antes de asumir reglas.
- Antes de crear o modificar documentación, consulta las [convenciones de documentación](docs/README.md).
- Elige las [comprobaciones](docs/referencia/comprobaciones.md) según el cambio.
