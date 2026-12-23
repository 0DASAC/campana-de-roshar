# Campaña de Roshar

Usa [el índice del README](README.md#documentación) para consultar solo la guía que corresponda a la tarea. Ejecuta los comandos de pnpm desde la raíz.

## Idioma y nomenclatura

- Escribe en español la documentación, los comentarios, los textos de interfaz y las descripciones de las pruebas. Usa tildes y ñ en los textos.
- Usa los mismos términos en español en el código, los contratos y la base de datos. Esto incluye archivos, variables, funciones, tipos, componentes, rutas de la API, modelos de Prisma, campos, tablas y columnas.
- En los identificadores, omite las tildes y representa la ñ con `ni`. Por ejemplo, «campaña» se escribe `Campania` y «daño recibido», `danioRecibido`.
- Respeta los nombres que exigen las herramientas y bibliotecas, como `route.ts`, `GET` y `useState`. Conserva el código generado.

## Responsabilidad de los archivos

- Añade una frase breve en español al inicio de los módulos cuya responsabilidad de arquitectura o negocio convenga aclarar: controladores HTTP o React, servicios, modelos, contratos, reglas de dominio y utilidades compartidas con lógica relevante. Explica para qué existe el módulo y mantén la frase al día.
- No es una cabecera obligatoria para todos los archivos. Evita añadirla por rutina a componentes de presentación, pruebas, estilos, configuraciones o archivos que solo reexportan símbolos. Usa comentarios cuando aporten contexto que no resulte evidente.
- Respeta las cabeceras obligatorias y los formatos sin comentarios. No modifiques código generado, archivos de bloqueo o migraciones existentes para añadir esta explicación.

## Cómo trabajar en el repositorio

- Nombra las ramas con el formato `tipo/nombre`. Usa `feat`, `fix`, `docs` o `refactor` según el cambio.
- Sigue las [convenciones de arquitectura](docs/explicacion/arquitectura.md#organización-por-funcionalidad). Separa las rutas, los controladores, las vistas y los formularios. Reutiliza los controles y las variables de diseño. Cubre los cambios de comportamiento con pruebas.
- Para cambios en la API, lee [apps/api/AGENTS.md](apps/api/AGENTS.md). Si cambia un contrato, revisa [Zod](packages/contracts/src/index.ts) y su consumidor en [React](apps/web/src). Mantén Prisma y las credenciales en el servidor.
- En la API, concentra las operaciones de cada funcionalidad y su acceso a Prisma en el servicio correspondiente, sin una capa de repositorios separada. Mantén la validación HTTP y la elección de respuestas en los controladores.
- Para cambios de comportamiento, revisa las [especificaciones](docs/especificaciones). Consulta las decisiones de producto pendientes con el usuario antes de asumir reglas.
- Antes de crear o modificar documentación, consulta las [convenciones de documentación](docs/README.md).
- Elige las [comprobaciones](docs/referencia/comprobaciones.md) según el cambio.

## Organización de las pruebas

- Guarda las pruebas en una carpeta `pruebas/` en la raíz de cada aplicación o paquete, separada de `src/`. Refleja dentro de `pruebas/` la ruta y el nombre del módulo probado: `src/http/respuestas.ts` corresponde a `pruebas/http/respuestas.test.ts`.
- Usa `.test.ts` o `.test.tsx` para pruebas unitarias y de componentes, y `.integracion.ts` para pruebas de integración. Si un archivo prueba varios módulos, separa los casos en los archivos correspondientes de la estructura reflejada.
- Agrupa las pruebas de navegador por funcionalidad dentro de `pruebas/` y usa `.spec.ts`, como `apps/web/pruebas/personajes/personajes.spec.ts`. Estos archivos cubren flujos completos de la funcionalidad; Playwright solo debe descubrir archivos `.spec.ts`.
- Al mover una prueba, actualiza las importaciones, la configuración de TypeScript, los patrones de descubrimiento y los enlaces de documentación afectados. No coloques pruebas dentro de `src/`.

## Ramas, commits y PR

Usa `tipo/nombre` para las ramas y `tipo: nombre` para los commits. Los tipos son `feat`, `fix`, `docs` y `refactor`. Para preparar o revisar un PR, sigue la [guía](docs/guias/preparar-pr.md) y la [skill del repositorio](.agents/skills/preparar-pr/SKILL.md). Verifica los pasos de prueba, la persona asignada y las etiquetas. Si no se proporciona una issue, deja su sección vacía. Reserva las capturas de pantalla al revisor humano.
