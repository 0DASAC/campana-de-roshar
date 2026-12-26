# Personajes, objetos y estado de la API

## Personajes

La [tabla](../../apps/web/src/personajes/vistas/VistaPersonajes.tsx) de `/personajes` abre la [ficha](../../apps/web/src/personajes/vistas/VistaFicha.tsx) en `/personajes/<id>`. Los enlaces anteriores `/?personaje=<id>` redirigen a la ficha. Cada camino se edita en un campo independiente y admite comas. Las filas vacías se descartan al guardar. Los datos del personaje se guardan al pulsar **Guardar**. El borrado requiere confirmación en la interfaz y elimina los puntos asociados. La API exige sesión (401) y restringe todas las operaciones al propietario, incluso para administradores. Una ficha ajena responde 404. El nombre del jugador procede de la cuenta y se ignora al editar. Las escrituras exigen el origen de la web.

Las fichas anteriores a la migración conservan su nombre de jugador histórico y quedan ocultas. Tras confirmar la titularidad, asigna en PostgreSQL el identificador de la cuenta en `Personaje.usuarioId` exclusivamente en las filas pendientes. Verifica la lista con cada usuario antes de retirar la columna histórica en una futura migración.

| Petición | Resultado |
| --- | --- |
| `GET /api/personajes` | 200 con los personajes ordenados por nombre e identificador. Con `?vista=inicio` devuelve como máximo los cinco primeros. |
| `POST /api/personajes` | Recibe `{"nombre":"Lira"}` y devuelve 201 con el resumen del personaje creado. |
| `GET /api/personajes/:id` | 200 con la ficha y el catálogo completo de habilidades. |
| `PUT /api/personajes/:id` | Sustituye los campos editables y las asignaciones de puntos en una transacción. Devuelve 204. |
| `DELETE /api/personajes/:id` | Elimina el personaje y devuelve 204. |

Los [contratos](../../packages/contracts/src/personajes.ts) definen los campos. Cada habilidad aparece una sola vez en la edición, con un identificador y entre cero y cinco puntos. Si falta una asignación en la base, la [API](../../apps/api/src/personajes/servicioPersonajes.ts) devuelve cero puntos. La ficha suma esos puntos al atributo indicado en el catálogo. Por ejemplo, Velocidad 3 y dos puntos de Agilidad dan +5.

La API devuelve 400 para datos inválidos, 404 si falta el personaje, 503 si la base no está disponible y 500 ante un error interno inesperado.

Los recursos actuales y sus máximos (`saludMaxima`, `concentracionMaxima` e `investiduraMaxima`) se editan manualmente y se guardan como enteros. Los máximos no se calculan a partir de los atributos. Un campo vacío se guarda como `null` y el cero es válido. Las ediciones que omiten los máximos conservan sus valores guardados.

### Estadísticas secundarias

Las defensas (`defensaFisica`, `defensaCognitiva` y `defensaEspiritual`) y el `desvio` se introducen manualmente como enteros. Cambiar los atributos no las modifica. Un campo vacío se guarda como `null` y se muestra como «—». El cero es un valor válido.

La API usa kilogramos (`capacidadLevantamientoKg`) y metros (`movimientoMetros`, `alcanceSentidosMetros`). Las medidas admiten cero y valores positivos. Un valor `null` indica que la medida está sin definir.

La [ficha](../../apps/web/src/personajes/componentes/EstadisticasSecundarias.tsx) convierte cada medida a la unidad elegida. Las [preferencias](../../apps/web/src/personajes/servicios/preferenciasUnidades.ts) se guardan en `localStorage` bajo `roshar.unidades` y se comparten entre los personajes del mismo navegador y origen. En lectura se aplican al instante. En edición admiten **Guardar** y **Cancelar**.

Para guardar `2d8`, envía `cantidadDadosRecuperacion` igual a 2 y `carasDadoRecuperacion` igual a 8. La cantidad debe ser un entero positivo y las caras pueden ser 4, 6, 8, 10, 12 o 20. Para quitar los dados, envía ambos campos con `null`.

## Objetos

`GET /api/objetos` devuelve 200 con la lista de cartas del [catálogo](../especificaciones/catalogo-objetos.md), con categoría, subcategoría, máximos de cargas y usos, valor en marcos y ruta relativa del SVG. Cada carta incluye los bloques opcionales `arma` y `armadura` (nulos cuando no corresponden) y las listas ordenadas `rasgos` y `habilidades`. Las habilidades indican su posición en la carta. La [API](../../apps/api/src/objetos/servicioObjetos.ts) consulta PostgreSQL en cada petición y valida la respuesta con el [contrato compartido](../../packages/contracts/src/objetos.ts). Devuelve 503 si la base no está disponible o 500 ante un fallo inesperado. La consulta no exige autenticación.

Aplicar la migración del catálogo y ejecutar `pnpm db:seed` antes de desplegar la API y después publicar la web.

## Estado

Consulta `GET /api/health` para comprobar por HTTP que responde la API independientemente de la carga de personajes, y `GET /api/health/database` para comprobar PostgreSQL. Ambas rutas de diagnóstico responden JSON con `Cache-Control: no-store`. Los comandos están en el [diagnóstico local](comprobaciones.md#diagnóstico-local).

| Petición | Respuesta |
| --- | --- |
| [GET /api/health](../../apps/api/src/app/api/health/route.ts) | HTTP 200 con `status: ok`, `service: roshar-api` y `timestamp` en formato ISO. Funciona aunque PostgreSQL esté caído. |
| [GET /api/health/database](../../apps/api/src/app/api/health/database/route.ts) | HTTP 200 con `{"status":"ok","database":"connected"}` o HTTP 503 con `{"status":"error","database":"unavailable"}`. |

## Patrón de implementación

Las utilidades compartidas de [peticiones](../../apps/api/src/http/peticiones.ts) y [respuestas](../../apps/api/src/http/respuestas.ts) leen JSON y unifican las respuestas sin caché y la captura de excepciones. Los endpoints de personajes conservan sus validaciones y errores específicos. Los fallos inesperados devuelven mensajes generales: «Servicio temporalmente no disponible. Vuelve a intentarlo.» para 503 y «Error interno al procesar la solicitud.» para 500, sin exponer los detalles de la excepción.

Las rutas `route.ts` traducen el resultado a HTTP. El [servicio de base de datos](../../apps/api/src/servicios/estadoBaseDatos.ts) ejecuta `SELECT 1` mediante `getDatabase()`. La respuesta de error omite los detalles de conexión.

Para los datos que consume React, define el esquema Zod en `@roshar/contracts` y deriva el tipo con `z.infer`. El servidor usa el tipo y la web valida el JSON recibido. La ruta que comprueba PostgreSQL define su propio contrato de respuesta.

[Diagnóstico local](comprobaciones.md#diagnóstico-local)

## Complicaciones y oportunidades

`GET /api/cartas-evento` devuelve las cartas ordenadas por tipo, título e identificador. Cada entrada contiene `id`, `tipo`, `titulo` y `textos` con `combate`, `conversacion` y `empresa`. La API valida la respuesta con el [contrato compartido](../../packages/contracts/src/cartasEvento.ts). Tras aplicar la migración, ejecuta `pnpm db:seed` para cargar las 52 cartas.

## Estados

`GET /api/cartas-estado` devuelve las cartas ordenadas por nombre e identificador, con id, nombre, tipo y texto. Después de aplicar la migración ejecuta `pnpm db:seed` para cargar los 14 estados.

## Caminos heroicos

`GET /api/caminos` devuelve 200 con los seis caminos ordenados por nombre. Cada entrada incluye `id`, `nombre`, `tipo: "camino"`, `imagen`, `icono`, `especialidades` ordenadas por `orden` y `talentos`. Los talentos conservan texto, tipo de acción, prerrequisito, posición (`fila`, `columna`), `especialidadId` y las conexiones no dirigidas (`conexionesA`, `conexionesB`) con extremos `talentoAId` y `talentoBId`.

La API y la web validan el catálogo con el [contrato compartido](../../packages/contracts/src/caminos.ts). La consulta no exige autenticación y devuelve 503 si la base no está disponible o 500 ante un fallo inesperado. Aplica las migraciones y ejecuta `pnpm db:seed` antes de publicar la API y después la web. El listado está en `/enciclopedia/caminos` y admite acceso directo y recarga en Vercel.

El detalle de `/enciclopedia/caminos/<id>` muestra el banner, el talento principal y las especialidades con sus conexiones. Las conexiones también se presentan como texto para lectores de pantalla. Una URL con un identificador inexistente muestra un aviso; el detalle admite recarga directa en Vercel.

## Órdenes radiantes

`GET /api/ordenes-radiantes` devuelve 200 con las nueve órdenes del catálogo, ordenadas por nombre, y excluye los caminos heroicos. Cada entrada tiene `tipo: "ordenRadiante"` y los mismos campos de identificación, banner, glifo, especialidades y talentos descritos para los caminos. Los textos incluyen ideales, acciones y prerrequisitos; las conexiones se expresan mediante los identificadores de ambos talentos.

La API y la web validan los datos con el [contrato compartido](../../packages/contracts/src/ordenesRadiantes.ts), que reutiliza la estructura de talentos y especialidades de caminos. La consulta no exige autenticación y devuelve 503 si la base no está disponible o 500 ante un fallo inesperado. Ejecuta `pnpm db:seed` con las migraciones al día antes de publicar la API y después la web; las órdenes no requieren una migración adicional. El listado está en `/enciclopedia/ordenes-radiantes` y admite recarga en Vercel.

El detalle de `/enciclopedia/ordenes-radiantes/<id>` presenta el banner, los ideales, las especialidades y las conexiones de talentos, también disponibles como texto para lectores de pantalla. Una orden inexistente muestra un aviso. El detalle admite acceso directo y recarga en Vercel.

## Autenticación

La web usa el cliente de Better Auth con el mismo origen. El servidor admite `POST /api/auth/sign-up/email` con `username`, `email` y `password`, `POST /api/auth/sign-in/username` con `username` y `password`, `GET /api/auth/get-session` y `POST /api/auth/sign-out`. Las escrituras requieren el encabezado `Origin` de la web. Los límites de registro e inicio de sesión devuelven 429 al agotarse.

Las rutas privadas redirigen a `/iniciar-sesion` y recuperan la ficha solicitada tras el acceso. En `/mi-cuenta` se muestran el nombre y el correo. Consulta la [configuración del servidor](entorno.md#cuentas-y-sesiones).
