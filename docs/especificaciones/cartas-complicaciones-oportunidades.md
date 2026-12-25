---
id: ESP-002
titulo: Cartas de complicación y oportunidad
tipo: especificacion
estado: borrador
alcance: [packages/database, packages/contracts, apps/api, apps/web]
relacionados: [../explicacion/arquitectura.md, ../referencia/comprobaciones.md]
---

# Cartas de complicación y oportunidad

Durante la partida, el grupo debe poder leer una carta y localizar el efecto que corresponde a la escena. Este borrador propone empezar por la consulta y dejar las reglas de mazo para una decisión de producto.

## Alcance y reglas

La fuente local es `/home/odasac/Escritorio/Roshar-20261222T204603Z-1-001/Roshar/Complicaciones y Oportunidades/complicaciones-y-oportunidades/`. Contiene `cartas.json` y cinco SVG. El agente necesita acceso a esa carpeta solo para la importación inicial. Versionar los datos normalizados y los cinco recursos dentro del proyecto.

- **RF-01** — Conservar las 26 complicaciones y 26 oportunidades, con los 52 títulos y 156 textos originales, incluidas tildes, cifras y puntuación. Cada carta reúne los tres contextos.
- **RF-02** — Repetir la carga debe actualizar las cartas por identificador y conservar los registros ajenos a las semillas.
- **RF-03** — Mostrar el tipo y el título, seguidos de Combate, Conversación y Empresa, en ese orden. Acompañar cada etiqueta con su símbolo. Omitir fotos, ilustraciones y espacios reservados para ellas.
- **RF-04** — Como propuesta de consulta, permitir elegir tipo y carta por título, leer los tres efectos y cambiar de carta. Distinguir carga, lista vacía y error con reintento.
- **RF-05** — Acceder a las cartas desde la sección Enciclopedia de la pantalla de inicio y poder volver a ella.

## Plan de implementación

### 1. Persistencia y semillas

En [schema.prisma](../../packages/database/prisma/schema.prisma) añadir el enum `TipoCartaEvento` con valores `complicacion` y `oportunidad`, y el modelo independiente `CartaEvento`. Crear una [migración aditiva](../guias/crear-migracion.md).

| Campo | Tipo Prisma | Decisión |
| --- | --- | --- |
| id | String @id | Identificador explícito y estable, por ejemplo `complicacion-la-emocion`. Fijarlo una vez aunque cambie el título. |
| tipo | TipoCartaEvento | Determina el símbolo general. |
| titulo | String | Texto visible, sin restricción de unicidad. |
| textoCombate, textoConversacion, textoEmpresa | String cada uno | Tres columnas obligatorias porque los contextos son fijos y siempre se leen juntos. |

Mantener el modelo independiente de Objeto y Personaje. Excluir `foto`, `iconos`, rutas de archivos y estado de partida.

Transformar una vez el arreglo `cartas` en `packages/database/prisma/semillas/cartasEvento.ts`. Mapear `textos.combate`, `textos.conversacion` y `textos.empresa` a sus columnas. Comprobar identificadores únicos, tipos válidos y textos no vacíos antes de escribir. Comparar el resultado con el JSON original durante la importación. Las pruebas permanentes deben funcionar sin esa carpeta externa.

Crear `packages/database/src/semillas/cartasEvento.ts` con `cargarCartasEvento(cliente)`. Seguir el [patrón del catálogo](../../packages/database/src/semillas/catalogo.ts) con una transacción y un upsert por id. Invocar la función desde [seed.ts](../../packages/database/prisma/seed.ts) junto a cargarCatalogo y reutilizar el cliente. Revisar las exportaciones de tipos del paquete de base de datos.

### 2. Contrato y API de lectura

Definir en [contratos](../../packages/contracts/src/index.ts) el enum Zod, el esquema de carta y la lista. Exponer `id`, `tipo`, `titulo` y `textos: { combate, conversacion, empresa }` como cadenas no vacías con el tipo restringido al enum. El servicio transforma las columnas en el objeto de textos.

Revisar [las instrucciones de la API](../../apps/api/AGENTS.md) y la guía local de Next.js antes de programar. Crear `apps/api/src/app/api/cartas-evento/route.ts` para `GET /api/cartas-evento`. Delegar en `apps/api/src/cartasEvento/` al controlador HTTP y al servicio con Prisma. Devolver 200 con la lista ordenada por tipo, título e id, o un arreglo vacío si no hay registros. Reutilizar el manejo de errores HTTP existente. Para 52 cartas basta una consulta y selección local. Documentar el contrato en [la referencia](../referencia/api.md) al implementarlo.

### 3. Símbolos y presentación

| Ubicación propuesta bajo apps/web/src | Recursos | Consumidor |
| --- | --- | --- |
| componentes/iconos/ | complicacion.svg, oportunidad.svg | Componente compartido IconoResultado, utilizable desde cualquier funcionalidad sin importar cartasEvento. |
| cartasEvento/iconos/ | combate.svg, conversacion.svg, empresa.svg | Componente privado IconoContextoCarta. |

Conservar los trazados, colores y el viewBox de 100 × 100. El [Icono actual](../../apps/web/src/componentes/Icono.tsx) usa trazos de 24 × 24. Importar los SVG como recursos y mostrar con tamaño configurable. Usar texto alternativo vacío cuando ya haya etiqueta y nombre accesible si el símbolo general aparece solo.

Crear en `apps/web/src/cartasEvento/` el servicio de consulta con validación Zod, el controlador de carga y selección y las vistas de consulta y de carta individual. Cancelar consultas al desmontar. Reutilizar controles y variables de diseño. Dar altura flexible a la carta para leer textos largos en móvil. Mantener la vista individual independiente del selector para poder usarla en una futura tirada.

Añadir el enlace «Complicaciones y oportunidades» en la sección Enciclopedia de [VistaInicio.tsx](../../apps/web/src/inicio/vistas/VistaInicio.tsx). Se propone definir `rutaCartasEvento` como `/enciclopedia/complicaciones-y-oportunidades` en [rutas.ts](../../apps/web/src/rutas/rutas.ts) y registrar el controlador en [Rutas.tsx](../../apps/web/src/rutas/Rutas.tsx). Incluir un enlace «Enciclopedia» a `rutaInicio` y comprobar la recarga directa en [Vercel](../../apps/web/vercel.ts).

## Criterios de aceptación

| ID | Requisito | Condición | Resultado observable |
| --- | --- | --- | --- |
| CA-01 | RF-01 | Base limpia migrada y sembrada | 52 ids distintos, 26 cartas por tipo y tres textos por carta coincidentes con la fuente. |
| CA-02 | RF-02 | Alterar un texto, insertar una carta ajena y repetir la carga dos veces | Se restaura el texto, se conservan los ids y la carta ajena, sin duplicados ni cambios en objetos. |
| CA-03 | RF-03 | Abrir «La emoción» y una oportunidad en móvil y escritorio | Cambia el símbolo de tipo, se leen los tres apartados completos y no se solicita ningún JPG. |
| CA-04 | RF-04 | Cambiar de tipo, simular lista vacía y fallo de red | La selección pertenece al tipo activo, la lista vacía se explica y el reintento recupera los datos. |
| CA-05 | RF-05 | Abrir «Complicaciones y oportunidades» desde Enciclopedia, recargar y pulsar «Enciclopedia» | La página de cartas se mantiene al recargar y el enlace devuelve al inicio. |

## Verificación

Cubrir semillas con integración en PostgreSQL, contratos y controlador con Vitest, vistas con Testing Library y el flujo aprobado con Playwright. Respetar las rutas reflejadas en `pruebas/` de cada paquete. Desde la raíz ejecutar `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` y `pnpm test:navegador`, que incluye integración. Consultar [los requisitos](../referencia/comprobaciones.md).

Solo se ha inspeccionado la fuente y la estructura del proyecto. La implementación y sus pruebas quedan pendientes.

## Decisiones pendientes

Confirmar con el usuario antes de implementar el flujo de juego.

1. ¿Se permite consultar cualquier carta por título, se roba al azar por tipo o se ofrecen ambas opciones?
2. Si hay robo, ¿pueden repetirse cartas, cuándo se reinicia el mazo y quién comparte el descarte? Si hay estado persistente, diseñarlo por separado del catálogo.
3. ¿Los efectos se resuelven manualmente en mesa? Dejar cualquier cambio automático de recursos o atributos pendiente de reglas explícitas.
