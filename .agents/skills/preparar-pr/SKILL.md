---
name: preparar-pr
description: Prepara o revisa pull requests de Campaña de Roshar. Úsala al redactar o actualizar un PR, comprobar su issue, etiquetas y responsable, o verificar nombres de ramas y commits. No se necesita para cambios de código sin tareas de PR.
---

# Preparar un PR de Roshar

Lee la [guía](../../../docs/guias/preparar-pr.md) y usa la [plantilla](../../../.github/pull_request_template.md) como fuente de los encabezados. Trabaja desde la raíz.

1. Identifica la rama base real. Para un PR existente consulta `gh pr view NUMERO --json baseRefName,headRefName,body,assignees,labels,commits`. En una serie compara solo la entrega actual con `git diff BASE...RAMA`. Revisa la nomenclatura antes de crear ramas o commits.
2. Si se proporciona una issue, comprueba que el número corresponde a una issue real de GitHub y escríbelo con `#` delante. Conserva una referencia ya presente al actualizar. Si no se proporciona ninguna, deja «Issue relacionada» vacía, sin texto de relleno. No busques, crees ni solicites una issue para completar el PR. Indica las dependencias entre PR en «¿Qué entrega este PR?».
3. Redacta en español el problema y los resultados observables. En «Cómo probar», indica preparación, pasos numerados y resultados esperados según la rama. Distingue pruebas ejecutadas de comprobaciones pendientes.
4. **Reserva «Capturas de pantalla» para el revisor humano.** En un PR nuevo deja solo el encabezado y una línea en blanco. No generes ni adjuntes capturas, enlaces, marcadores ni explicaciones en esa sección. Al actualizar, preserva literalmente cualquier contenido humano que ya exista allí. Su ausencia no es un defecto.
5. Identifica a una persona responsable y la etiqueta del tipo de rama según la guía. Conserva las etiquetas adicionales y las dependencias. Si faltan datos, señala cuáles. No reescribas el historial publicado para adaptar nombres anteriores.
6. Si solo se pidió una propuesta, devuelve el texto y los metadatos sugeridos. Al publicar o editar con autorización, vuelve a leer el PR antes de modificarlo para conservar cambios ajenos. Verifica después con `node .agents/skills/preparar-pr/scripts/comprobar-pr.mjs NUMERO`. Si una operación falla, consulta el estado antes de reintentar para evitar duplicados.
