---
id: ESP-001
titulo: Catálogo de objetos
tipo: especificacion
estado: implementada
alcance:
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

Git conserva una copia normalizada de los datos en `apps/web/src/objetos/catalogo/objetos.json` y los 52 SVG en la subcarpeta `ilustraciones/`. Este catálogo es la fuente de los datos de la aplicación. La aplicación no depende de las fotografías ni de la carpeta del escritorio. Los textos de las cartas se mantienen separados de las etiquetas de interfaz de React.

El [servicio local](../../apps/web/src/objetos/servicios/catalogo.ts) solicita el JSON al entrar en Objetos y resuelve las rutas relativas de `imagen` mediante `import.meta.glob`. La vista usa las URL generadas en elementos `img`. Así Vite incluye los archivos en el despliegue y actualiza sus URL al cambiar el contenido. La tabla puede cargar las miniaturas de forma diferida.

Los datos son pequeños, comunes a toda la campaña y de solo lectura. Versionarlos junto con sus imágenes permite revisar cada cambio y desplegar ambos a la vez sin sincronizar bases de datos. Corregir un texto exigirá volver a desplegar la web. Esta fase no requiere API nueva, Prisma, migraciones ni almacenamiento externo.

Cada definición tiene un `id` de texto estable y único, asignado durante la importación, por ejemplo `espada-larga`. Mantenerlo aunque cambien el nombre o la ilustración. Cuando el servidor necesite validar asignaciones, se podrá compartir el catálogo o importarlo a PostgreSQL conservando los identificadores. La edición en línea, el contenido por campaña o el acceso restringido justificarían servir los datos desde la API. Si las imágenes también fueran privadas, requerirían acceso controlado. Las cantidades y cargas restantes pertenecerían a cada ejemplar.

### Modelo de datos

El [modelo](../../apps/web/src/objetos/modelos/objeto.ts) valida con Zod mediante variantes por `tipo` y bloques reutilizables. Inferir los tipos de TypeScript del esquema. Mantener los campos comunes `id`, `nombre`, `tipo` e `imagen`. Conservar cuando existan `descripcion`, `reglas`, `objetoInvestido`, `soloReverso`, `ilustradorOriginal` y `derechosOriginales`. Los dos últimos identifican la carta de origen y deben distinguirse de la autoría del SVG.

| Tipo | Cantidad inicial | Campos específicos |
| --- | ---: | --- |
| Arma | 21 | `habilidad`, `dadoDeDanio`, `tipoDeDanio`, `alcance`, `rasgos`, `rasgosDeExperto` y `pericia` opcional |
| Armadura | 7 | `desvio`, `rasgos`, `rasgosDeExperto` y `cargas` cuando proceda |
| Fabrial | 9 | `cargas` y `reglas`. Si `subtipo` es `Arma`, exigir también el bloque de arma |
| Equipo | 8 | Descripción y reglas cuando existan |
| Moneda | 5 | `marcos` como entero positivo |
| Recompensa | 2 | `rango` y `reglas` |

- Convertir la notación de los dados a cantidad y caras con [el esquema de dominio](../../packages/dominio/src/dados.ts). Mostrarla con `formatearDados`, por ejemplo `2d8`. Conservar los tipos de daño observados, golpe, laceración, vital y espiritual.
- Conservar el alcance tal como figura en la carta, incluidos los intervalos y modificadores. Guardar cada grupo de rasgos como lista de textos. Evitar deducir efectos a partir de la prosa.
- Admitir desvío cero y distinguirlo de un campo ausente. Las cargas expresan el valor impreso. Los objetos Investidos conservan su tipo principal.
- Mantener una sola entrada para el dolorial aumentador. El escudo es un arma según su carta. Las esferas de 30 y 80 marcos solo muestran el reverso en las fotos. Conservar el valor conocido e indicar que falta el anverso.

## Requisitos

- **RF-01** — Mostrar las pestañas Personajes y Objetos en una cabecera compartida de los índices. Usar enlaces con estado activo a `/personajes` y `/objetos`. Mantener el inicio, las fichas y la acción Nuevo personaje en sus contextos actuales.
- **RF-02** — Mostrar inicialmente todos los objetos en orden alfabético, con miniatura, nombre, tipo y un resumen específico como daño, desvío, cargas, valor o rango. Evitar columnas vacías por tipo. Permitir abrir la carta con ratón, tacto o teclado.
- **RF-03** — Abrir un diálogo con nombre, tipo, ilustración completa en proporción 4:3, propiedades, reglas y descripción. Respetar párrafos, listas y símbolos transcritos. Mostrar solo apartados aplicables y permitir desplazamiento en móvil. Cerrar con botón o Escape, devolver el foco al objeto y conservar la posición de la tabla.
- **RF-04** — Si falla una imagen, mantener los textos disponibles con un aviso. Si no se puede cargar el catálogo, ofrecer reintento y conservar la navegación a Personajes. Distinguir una lista vacía de un fallo de carga.

## Organización de la interfaz

Las [rutas de los índices](../../apps/web/src/rutas/Rutas.tsx) comparten la navegación. La ficha de personaje queda fuera de esa disposición. [Vercel](../../apps/web/vercel.ts) permite recargar directamente `/objetos`.

El [controlador](../../apps/web/src/objetos/controladores/ControladorObjetos.tsx) gestiona la carga y el identificador seleccionado. La [vista](../../apps/web/src/objetos/vistas/VistaObjetos.tsx) monta la [carta](../../apps/web/src/objetos/componentes/CartaObjeto.tsx) en el diálogo compartido. La carta recibe un objeto y se puede reutilizar sin la tabla.

## Criterios de aceptación

| ID | Requisito | Situación | Resultado esperado |
| --- | --- | --- | --- |
| CA-01 | RF-01 | Cambiar de pestaña, recargar y usar Atrás | Se conserva la ruta activa y siguen funcionando las fichas de personajes |
| CA-02 | RF-02 | Abrir el catálogo inicial | Aparecen los 52 registros una sola vez con su imagen correspondiente |
| CA-03 | RF-03 | Abrir el uniforme, la armadura esquirlada y el dolorial aumentador | Se ven desvío 0, desvío y cargas, y daño y cargas, respectivamente |
| CA-04 | RF-03 | Abrir el moldeador de almas y las esferas de 30 marcos en móvil | La carta larga se lee completa y la incompleta identifica el texto pendiente |
| CA-05 | RF-02, RF-03 | Abrir con teclado y cerrar con Escape | El foco vuelve al control de origen sin perder la posición |
| CA-06 | RF-04 | Simular una imagen ausente y un fallo de carga del catálogo | Se conserva la carta en el primer caso y se ofrece reintento en el segundo |

## Verificación

Las pruebas de [modelo](../../apps/web/pruebas/objetos/modelos/objeto.test.ts), [recursos](../../apps/web/pruebas/objetos/servicios/catalogo.test.ts) y [carta](../../apps/web/pruebas/objetos/componentes/CartaObjeto.test.tsx) verifican los campos, la correspondencia de las imágenes y los casos especiales. Las [pruebas de navegador](../../apps/web/pruebas/objetos/objetos.spec.ts) cubren navegación, teclado, recarga y recuperación ante errores en escritorio y móvil.

Desde la raíz ejecutar `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` y `pnpm test:navegador` según las [comprobaciones del proyecto](../referencia/comprobaciones.md). Tras desplegar, abrir directamente `/objetos` y comprobar la recarga de la tabla en Vercel.
