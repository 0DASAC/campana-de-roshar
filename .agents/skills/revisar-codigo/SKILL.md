---
name: revisar-codigo
description: Revisa cambios locales, ramas, funcionalidades o el código de un PR de Campaña de Roshar. Contrasta la implementación con la arquitectura y la documentación, comprueba la coherencia visual y evalúa duplicaciones y regresiones. Para redactar solo la descripción o comprobar los metadatos de un PR usa preparar-pr.
---

# Revisar código de Campaña de Roshar

Entrega la revisión en español. Por defecto, informa en la conversación y conserva intactos los archivos y el PR. Corrige o publica comentarios solo si se solicita.

## Delimitar la revisión

- Identifica el alcance solicitado. Para cambios locales consulta `git status --short`, `git diff`, `git diff --cached` y el contenido de los archivos nuevos pertinentes. Para una rama o un PR identifica su base real y compara `git diff BASE...RAMA`. Distingue los cambios sin confirmar de los publicados. Si el encargo es una funcionalidad completa, sigue su flujo aunque no haya diferencias en Git.
- Lee las [instrucciones del proyecto](../../../AGENTS.md) y las aplicables a los directorios afectados. En una revisión de PR sigue también [preparar-pr](../preparar-pr/SKILL.md) para la plantilla y los metadatos. Mantén esa comprobación separada de la revisión técnica.
- Lee los archivos completos relevantes y sus consumidores. En una revisión de cambios informa de problemas introducidos o agravados por ellos. Comprueba la versión anterior antes de atribuir una regresión.

## Contrastar las fuentes con el comportamiento

Consulta la [arquitectura](../../../docs/explicacion/arquitectura.md) y elige en el [índice](../../../README.md#documentación) las especificaciones, guías y referencias aplicables. Para cada flujo afectado:

1. Identifica la regla documentada y su estado. Distingue requisitos vigentes, propuestas y decisiones pendientes. Expón las contradicciones sin inventar reglas de producto.
2. Sigue el dato o la acción desde la entrada hasta el resultado visible o persistido. Comprueba quién valida, transforma, guarda y presenta. Contrasta con las pruebas y con una funcionalidad equivalente del proyecto.
3. Haz el recorrido inverso. Busca rutas, etiquetas de interfaz, campos o comandos anteriores en la documentación, incluso fuera del diff. Reproduce los pasos afectados y comprueba sus resultados esperados. Si el cambio es intencionado y deja obsoleto un tutorial, señala el paso que debe actualizarse según las [convenciones de documentación](../../../docs/README.md).

## Revisar según el alcance

- **Convenciones y arquitectura.** Comprueba nombres en español, tildes en textos, responsabilidad de los módulos y ubicación de pruebas. En React revisa los límites entre rutas, controladores, vistas, formularios, modelos y servicios. Busca reglas de dominio reimplementadas, acceso a almacenamiento desde la presentación y dependencias entre funcionalidades que obliguen a importar pantallas enteras para reutilizar una pieza.
- **Interfaz.** Compara el cambio con una pantalla afín, los [estilos base](../../../apps/web/src/estilos/base.css), las [variables](../../../apps/web/src/estilos/variables.css), los [controles](../../../apps/web/src/componentes/Controles.tsx) y sus [variantes](../../../apps/web/src/componentes/Controles.module.css). Busca controles recreados, valores equivalentes a variables existentes, selectores globales accidentales y sobrescrituras que rompan estados compartidos. Revisa foco, teclado, nombres accesibles, contraste y desbordamiento móvil. Distingue lo deducible del CSS de lo comprobado en ejecución.
- **Navegación y estado.** Verifica acceso directo y recarga en [Vercel](../../../apps/web/vercel.ts), enlaces anteriores y navegación de vuelta. Cuando corresponda, prueba carga, vacío, error, reintento, cancelación y respuestas tardías. Comprueba que un fallo no borre el borrador ni confirme preferencias pendientes.
- **API y datos.** Consulta [las instrucciones de la API](../../../apps/api/AGENTS.md). Contrasta petición y respuesta con [Zod](../../../packages/contracts/src/index.ts), el consumidor React y la referencia HTTP. Comprueba compatibilidad con despliegues independientes, validación y respuestas en controladores, operaciones y Prisma en servicios, transacciones y migraciones. Verifica que las credenciales y el acceso a la base permanezcan en el servidor.
- **Pruebas.** Identifica qué caso fallaría si se reintrodujera el defecto. Elige las [comprobaciones](../../../docs/referencia/comprobaciones.md) pertinentes desde la raíz y verifica que las pruebas se descubren y ejercitan el resultado observable. Indica qué quedó sin ejecutar y por qué.

## Evaluar duplicación

Busca en todo el repositorio nombres, fórmulas, validaciones, estructuras JSX y grupos de declaraciones CSS equivalentes. Usa `rg` con términos del dominio y compara los resultados en contexto. Incluye implementaciones con nombres distintos. Excluye archivos generados y de bloqueo de este análisis.

- Cita ambas ubicaciones y pregunta qué cambio futuro exigiría editar las dos. Si la misma regla ya diverge, muestra una entrada que produzca resultados distintos. Si existe una pieza compartida compatible, indica cuál y qué trabajo evita.
- Una coincidencia de aspecto o unas pocas líneas repetidas pueden responder a necesidades independientes. Conserva la separación si compartirlas exige excepciones artificiales o acopla funcionalidades sin una responsabilidad común. Evita recomendar una abstracción solo por el número de repeticiones.
- Distingue la divergencia demostrable del riesgo de mantenimiento. Por ejemplo, dos redondeos incompatibles que alteran una medida guardada son un defecto. Dos tarjetas con estructura parecida y contenidos independientes solo justifican una sugerencia si hay un beneficio concreto.

## Comunicar el resultado

Abre con los hallazgos ordenados por impacto. Para cada uno indica archivo y línea, escenario, resultado observado o deducido, consecuencia, fuente de la expectativa y corrección mínima verificable. En un diff ancla el hallazgo en el cambio que lo causa y enlaza también la referencia afectada. Agrupa los síntomas de una misma causa.

Separa los defectos de las mejoras opcionales y de las preguntas de producto. Si no hay defectos demostrables, dilo. Cierra con el alcance, las fuentes contrastadas, las pruebas ejecutadas y las limitaciones. Evita presentar una comprobación pendiente como un fallo.
