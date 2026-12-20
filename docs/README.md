# Convenciones de documentación

## Dónde escribir

Organizamos la documentación con Diátaxis. Elige la carpeta según lo que necesita el lector.

| Carpeta | Propósito | Ejemplo |
| --- | --- | --- |
| `tutoriales/` | Aprender paso a paso hasta obtener un primer resultado | [Primera ejecución local](tutoriales/inicio-local.md) |
| `guias/` | Resolver una tarea concreta | [Crear una migración](guias/crear-migracion.md) |
| `referencia/` | Consultar datos precisos sobre el sistema actual | [Variables de entorno](referencia/entorno.md) |
| `explicacion/` | Entender por qué se tomó una decisión | [Arquitectura](explicacion/arquitectura.md) |

Como complemento a Diátaxis, usa `especificaciones/` para definir requisitos y criterios de aceptación con la [plantilla](especificaciones/plantilla.md). Distingue las propuestas de lo que ya funciona.

## Cómo mantener la documentación

- Actualiza la página existente si responde a la misma pregunta. Crea otra solo cuando el lector necesite consultarla por separado.
- Escribe en español y conserva los nombres exactos de comandos, rutas e identificadores, aunque estén en inglés.
- Explica las decisiones y los comportamientos que el código por sí solo no aclara. Enlaza la fuente o la página que ya contiene el detalle para evitar duplicarlo.
- Si cambia el comportamiento, actualiza los ejemplos afectados. Al añadir, mover o retirar páginas, revisa el [índice principal](../README.md#documentación) y comprueba los enlaces.
