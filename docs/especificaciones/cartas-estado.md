---
id: ESP-003
titulo: Cartas de estado
tipo: especificacion
estado: borrador
alcance: [packages/database, packages/contracts, apps/api, apps/web]
relacionados: [cartas-complicaciones-oportunidades.md, ../referencia/comprobaciones.md]
---

# Cartas de estado

Desde **Enciclopedia → Estados**, el grupo podrá consultar qué implica cada estado durante la partida. El catálogo seguirá el patrón de [Complicaciones y oportunidades](../../apps/web/src/cartasEvento/vistas/VistaCartasEvento.tsx), con una tabla filtrable y un diálogo de detalle.

## Alcance y reglas

La fuente entregada está en la carpeta local de Roshar, dentro de `Estados/`. Usar `estados.json` y los dos SVG. Los cuatro JPG son referencias de transcripción. La aplicación y las pruebas deben funcionar sin acceso a esa carpeta.

| Categoría | Símbolo | Cartas |
| --- | --- | --- |
| Ventaja (4) | ventaja.svg | Resuelto, Concentrado, Mejorado, Empoderado |
| Desventaja (10) | desventaja.svg | Tumbado, Desorientado, Sorprendido, Ralentizado, Retenido, Afligido, Inconsciente, Agotado, Aturdido, Inmovilizado |

- **RF-01** — Conservar los 14 nombres y sus textos completos, incluidos párrafos, viñetas, ejemplos y parámetros entre corchetes. Cada estado tiene un único texto.
- **RF-02** — Poder repetir la carga para restaurar las cartas iniciales sin duplicarlas ni borrar registros ajenos.
- **RF-03** — Abrir Estados desde la enciclopedia, recargar directamente la página y volver al inicio.
- **RF-04** — Mostrar todas las cartas inicialmente y permitir filtrar por Ventaja o Desventaja. Diferenciar carga, lista vacía y error con reintento.
- **RF-05** — Abrir una carta desde su fila y cerrarla con el botón o Escape. Conservar el filtro y devolver el foco a la fila.

La entrega se limita a consulta. Asignar estados a personajes, contar acumulaciones o turnos y modificar estadísticas requiere acordar las reglas de juego por separado.

## Plan en tres PR apilados

### 1. Modelo y semillas

Crear `feat/cartas-estado-modelo` desde `main` actualizado. Incluir esta especificación y su enlace en el índice.

1. En [Prisma](../../packages/database/prisma/schema.prisma), crear `CartaEstado` con `id String @id`, `nombre String`, `tipo TipoCartaEstado` y `texto String`. Definir el enum con `ventaja` y `desventaja`. Crear una [migración aditiva](../guias/crear-migracion.md). La estructura de tres contextos de CartaEvento es específica de las cartas de evento.
2. Recorrer `categorias[].cartas[]` una vez. Convertir el nombre de la categoría al enum y conservar literalmente nombre y texto. Fijar identificadores explícitos como `estado-mejorado` en `packages/database/prisma/semillas/cartasEstado.ts`. Verificar unicidad, campos no vacíos y coincidencia con el JSON. Omitir foto e icono en la base.
3. Crear `cargarCartasEstado` en `packages/database/src/semillas/cartasEstado.ts` siguiendo [la carga de eventos](../../packages/database/src/semillas/cartasEvento.ts). Usar una transacción con upsert por id y el cliente de [seed.ts](../../packages/database/prisma/seed.ts).
4. Probar CA-01 y CA-02 en `packages/database/pruebas/semillas/cartasEstado.integracion.ts` con PostgreSQL temporal.

### 2. Acceso desde la enciclopedia

Crear `feat/cartas-estado-acceso` sobre la rama del PR 1 y usarla como base del PR 2.

1. Incorporar ambos SVG en `apps/web/src/componentes/iconos/`. Proponer un componente reutilizable `IconoEstado` independiente de la vista, con tamaño configurable y alternativa accesible cuando falte una etiqueta. Mantener los colores y proporciones originales.
2. Añadir la entrada «Estados» en [VistaInicio](../../apps/web/src/inicio/vistas/VistaInicio.tsx). Definir `rutaEstados` como `/enciclopedia/estados` en [rutas.ts](../../apps/web/src/rutas/rutas.ts), registrarla en [Rutas.tsx](../../apps/web/src/rutas/Rutas.tsx) y añadir la reescritura en [Vercel](../../apps/web/vercel.ts).
3. Montar una página inicial con título, explicación breve de las dos categorías y enlace «Enciclopedia». Comprobar CA-03 en la prueba de inicio. La navegación debe funcionar antes de incorporar la API.

### 3. API, tabla y detalle

Crear `feat/cartas-estado-vista` sobre la rama del PR 2 y usarla como base del PR 3.

1. Definir en `packages/contracts/src/cartasEstado.ts` los esquemas Zod de tipo, carta y lista. Exportarlos desde [el índice](../../packages/contracts/src/index.ts). Cada carta expone id, nombre, tipo y texto. Rechazar tipos desconocidos y cadenas vacías.
2. Seguir [las instrucciones de la API](../../apps/api/AGENTS.md). Publicar `GET /api/cartas-estado` con el manejo de errores compartido. Encapsular Prisma en `apps/api/src/cartasEstado/servicioCartasEstado.ts`. Devolver 200 con la lista ordenada por nombre e id, incluida la lista vacía. Actualizar [la referencia HTTP](../referencia/api.md).
3. En `apps/web/src/cartasEstado/`, separar el servicio de consulta y validación, el controlador de carga, filtro y selección, y las vistas de listado y detalle. Cancelar consultas al desmontar y limpiar la selección al cambiar el filtro.
4. Reutilizar los controles y extraer los estilos comunes de [la tabla de eventos](../../apps/web/src/cartasEvento/vistas/VistaCartasEvento.module.css) para ambos catálogos. Mantener la barra con regreso y filtro «Todos / Ventaja / Desventaja», las columnas «Carta» y «Tipo», el icono junto al nombre, la flecha, la fila pulsable y el foco visible. Comprobar también el catálogo de eventos tras la extracción.
5. Abrir el [diálogo compartido](../../apps/web/src/componentes/Controles.tsx) con nombre, símbolo, categoría y texto. Renderizar texto plano con saltos de línea conservados y desplazamiento vertical para cartas largas. Evitar encabezados de combate, conversación y empresa.

## Criterios de aceptación

| ID | Requisito | Condición | Resultado observable |
| --- | --- | --- | --- |
| CA-01 | RF-01 | Migrar y sembrar una base limpia | Hay 14 ids distintos, 4 ventajas y 10 desventajas con los textos originales. |
| CA-02 | RF-02 | Cambiar un texto, agregar una carta ajena y repetir la carga dos veces | Se restaura el texto y permanecen 15 cartas, incluida la ajena. |
| CA-03 | RF-03 | Entrar desde inicio, recargar y volver | Se mantiene la ruta al recargar y el enlace devuelve a la enciclopedia. |
| CA-04 | RF-04 | Elegir Todos, Ventaja y Desventaja en la base inicial | La tabla muestra 14, 4 y 10 filas de datos respectivamente. |
| CA-05 | RF-04 | Simular lista vacía y fallo de red por separado | El vacío tiene un aviso propio y el reintento recupera la tabla tras el fallo. |
| CA-06 | RF-05 | Abrir Mejorado con teclado e Inconsciente con pulsación en móvil | Se distinguen las viñetas y se lee el último párrafo sin desbordamiento horizontal. Al cerrar se recuperan foco y filtro. |

## Verificación

Desde la raíz, ejecutar `pnpm lint`, `pnpm typecheck` y `pnpm test` en cada entrega. En el PR 1 añadir `pnpm test:integracion`. En los PR 2 y 3 ejecutar `pnpm build` y después `pnpm test:navegador`, que incluye integración. Cubrir contrato, servicio, vista y navegación en las carpetas de pruebas reflejadas según [las convenciones](../../AGENTS.md). Verificar la recarga de la URL en Vercel cuando haya despliegue.

Se revisaron el JSON, los símbolos y el catálogo fusionado. La implementación y las pruebas quedan pendientes.
