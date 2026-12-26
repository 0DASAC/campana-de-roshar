---
id: ESP-001
titulo: Catálogo de objetos
tipo: especificacion
estado: implementada
alcance:
  - packages/database/prisma
  - packages/contracts/src/objetos.ts
  - apps/api/src/objetos
  - apps/api/src/app/api/objetos
  - apps/web/src/objetos
  - apps/web/src/rutas
  - apps/web/src/componentes/Controles.tsx
  - apps/web/vercel.ts
  - apps/web/pruebas
relacionados:
  - ../explicacion/arquitectura.md
  - ../referencia/comprobaciones.md
---

# Catálogo de objetos

Quien administra la campaña necesita consultar los 52 objetos desde el mismo espacio donde gestiona personajes y abrir una carta con la ilustración, las propiedades y los textos de cada objeto.

## Alcance y reglas

La primera entrega es de consulta. Quedan fuera la edición del catálogo, los usuarios y permisos, el inventario, la asignación a personajes, el consumo de cargas y el cálculo de efectos. La navegación de administración organiza las pantallas. Hasta que haya autorización en el servidor, cualquiera con acceso a la web podrá consultar el catálogo.

### Almacenamiento

PostgreSQL conserva los textos, los créditos de origen, las propiedades y la ruta de la ilustración. La [migración del catálogo](../../packages/database/prisma/migrations/20261224130000_catalogo_objetos/migration.sql) crea las cinco tablas con sus restricciones y relaciones en una transacción. El [seed del catálogo](../../packages/database/prisma/semillas/objetos.ts), ejecutado con `pnpm db:seed` después de las migraciones, carga o actualiza las 52 cartas de forma idempotente. Cada objeto conserva su identificador aunque cambien el nombre o la ilustración.

El [servicio web](../../apps/web/src/objetos/servicios/catalogo.ts) consulta `GET /api/objetos` y resuelve las rutas de los SVG incluidos en la web mediante `import.meta.glob`. Los cambios de texto se leen en la siguiente consulta. Añadir una ilustración requiere desplegar el archivo con la web.

### Modelo de datos

El [esquema Prisma](../../packages/database/prisma/schema.prisma) separa la clasificación de la carta de sus capacidades. El [contrato compartido](../../packages/contracts/src/objetos.ts) valida cada carta con Zod.

| Modelo | Relación por objeto | Datos |
| --- | --- | --- |
| Objeto | Una ficha | Identificador estable, nombre, categoría, subcategoría, descripción, imagen, créditos de la carta original, marcos, cargas máximas y usos máximos |
| Arma | Opcional, única | Habilidad, cantidad y caras de los dados, tipo de daño, alcance, distancias en metros y texto de pericia |
| Armadura | Opcional, única | Desvío, incluido el cero |
| RasgoObjeto | Uno por tipo de rasgo presente | Condición de pericia, valor, valor secundario, valor de experto y orden |
| HabilidadObjeto | Una fila por bloque de reglas | Nombre opcional, descripción, posición superior o inferior y orden |

- Las 52 cartas incluyen 21 armas, 7 armaduras, 9 fabriales, 8 piezas de equipo, 5 monedas y 2 recompensas. El dolorial aumentador es un único fabrial con estadísticas de arma. Las monedas comparten valor en marcos y descripción. La subcategoría distingue, entre otros casos, los objetos investidos y el rango de las recompensas.
- Las [reglas de dominio](../../packages/dominio/src/rasgos.ts) aplican cada rasgo siempre, solo con pericia o solo sin ella. El valor de experto sustituye al habitual cuando corresponde. El valor secundario de Arrojadiza indica la distancia máxima. La carta convierte las distancias a la unidad de alcance elegida.
- Un arma requiere dos manos cuando está activo el rasgo A dos manos y una en los demás casos. Con pericia, la espada larga y la lanza corta pasan a una mano y el mandoble mantiene dos.
- Las habilidades superiores preceden a la ilustración y las inferiores aparecen después. Se respeta el orden de cada grupo. Los máximos impresos pertenecen al catálogo. Las cargas y los usos restantes de cada ejemplar quedan para el inventario.

## Requisitos

- **RF-01** — Mostrar solo el catálogo en `/objetos` y solo los personajes en `/personajes`, sin pestañas compartidas que cubran el banner. Acceder a ambos índices desde el inicio. Mantener las fichas y la acción Nuevo personaje en sus contextos actuales.
- **RF-02** — Mostrar inicialmente todos los objetos en orden alfabético, con miniatura, nombre, tipo y un resumen específico como daño, desvío, cargas, valor o rango. Evitar columnas vacías por tipo. Permitir abrir la carta con ratón, tacto o teclado.
- **RF-03** — Abrir un diálogo con nombre, tipo, ilustración completa en proporción 4:3, propiedades, reglas y descripción. Respetar párrafos, listas y símbolos transcritos. Mostrar solo apartados aplicables y permitir desplazamiento en móvil. Cerrar con botón o Escape, devolver el foco al objeto y conservar la posición de la tabla.
- **RF-04** — Si falla una imagen, mantener los textos disponibles con un aviso. Si no se puede cargar el catálogo, ofrecer reintento y conservar el acceso al inicio. Distinguir una lista vacía de un fallo de carga.

## Organización de la interfaz

Las [rutas de los índices](../../apps/web/src/rutas/Rutas.tsx) se presentan sin pestañas compartidas; el inicio enlaza a ambos índices. La ficha de personaje queda fuera de esa disposición. [Vercel](../../apps/web/vercel.ts) permite recargar directamente `/objetos`. La ruta `/enciclopedia/objetos` redirige al catálogo.

El [controlador](../../apps/web/src/objetos/controladores/ControladorObjetos.tsx) gestiona la carga y el identificador seleccionado. La [vista](../../apps/web/src/objetos/vistas/VistaObjetos.tsx) monta la [carta](../../apps/web/src/objetos/componentes/CartaObjeto.tsx) en el diálogo compartido. La carta coloca la ilustración junto a las propiedades principales en escritorio y encima de ellas en móvil. La cabecera identifica el tipo y el nombre. Las reglas se separan de la descripción en cursiva.

## Criterios de aceptación

| ID | Requisito | Situación | Resultado esperado |
| --- | --- | --- | --- |
| CA-01 | RF-01 | Abrir ambos índices desde el inicio, recargar y usar Atrás | Cada índice muestra solo su contenido, sin pestañas, y siguen funcionando las fichas de personajes |
| CA-02 | RF-02 | Abrir el catálogo inicial | Aparecen los 52 registros una sola vez con su imagen correspondiente |
| CA-03 | RF-03 | Abrir el uniforme, la armadura esquirlada y el dolorial aumentador | Se ven desvío 0, desvío y cargas, y daño y cargas, respectivamente |
| CA-04 | RF-03 | Abrir el moldeador de almas y las esferas de 30 marcos en móvil | La carta larga se lee completa y la moneda muestra su valor y descripción |
| CA-05 | RF-02, RF-03 | Abrir con teclado y cerrar con Escape | El foco vuelve al control de origen sin perder la posición |
| CA-06 | RF-04 | Simular una imagen ausente y un fallo de carga del catálogo | Se conserva la carta en el primer caso y se ofrece reintento en el segundo |

## Verificación

Las [pruebas de integración](../../apps/api/pruebas/objetos/servicioObjetos.integracion.ts) comprueban la carga inicial y los requisitos de manos. Las pruebas de [modelo](../../apps/web/pruebas/objetos/modelos/objeto.test.ts), [recursos](../../apps/web/pruebas/objetos/servicios/catalogo.test.ts) y [carta](../../apps/web/pruebas/objetos/componentes/CartaObjeto.test.tsx) verifican los campos, la correspondencia de las imágenes y los casos especiales. Las [pruebas de navegador](../../apps/web/pruebas/objetos/objetos.spec.ts) cubren navegación, teclado, recarga y recuperación ante errores en escritorio y móvil.

Desde la raíz ejecutar `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` y `pnpm test:navegador` según las [comprobaciones del proyecto](../referencia/comprobaciones.md). Tras desplegar, abrir directamente `/objetos` y comprobar la recarga de la tabla en Vercel.
