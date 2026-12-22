# Preparar un PR

Cada PR debe permitir que otra persona entienda el problema, revise una entrega concreta y reproduzca el resultado desde la rama publicada.

## 1. Elige el tipo y la persona responsable

Nombra la rama `tipo/nombre`. Usa minúsculas, guiones y la [nomenclatura del proyecto](../../AGENTS.md#idioma-y-nomenclatura). Escribe el asunto de cada commit como `tipo: nombre`, con un espacio después de los dos puntos y una descripción breve en español. Por ejemplo, para `fix/guardar-caminos` sirve `fix: conserva las comas en los nombres de caminos`. Evita añadir un ámbito entre paréntesis.

| Tipo | Cuándo usarlo | Etiqueta en GitHub |
| --- | --- | --- |
| `feat` | Incorpora una capacidad | `Feature` |
| `fix` | Corrige un fallo | `Bugfix` |
| `docs` | Documenta un proceso o comportamiento | `Documentation` |
| `refactor` | Reorganiza código sin cambiar el comportamiento | `Refactor` |

En **Assignees**, selecciona a una persona responsable de llevar el cambio hasta su integración. Si te encargas del PR, asígnatelo. En **Labels**, usa la etiqueta del tipo de rama y conserva las etiquetas complementarias pertinentes. La revisión se solicita por separado.

## 2. Completa la descripción

Usa la [plantilla de GitHub](../../.github/pull_request_template.md) y conserva sus cinco secciones en este orden.

1. **Issue relacionada**. Si se proporciona una issue de GitHub, confirma su número y escribe `#123` con el número real. Si no se proporciona, deja la sección vacía. No crees una issue para rellenarla. Reserva `Closes #123` para cuando corresponda cerrar la issue al integrar en la rama predeterminada.
2. **Problema o necesidad**. Explica qué ocurre, a quién afecta y por qué importa. Por ejemplo, al guardar solo el nivel se podía dividir un camino cuyo nombre contenía una coma.
3. **¿Qué entrega este PR?** Resume los cambios que se pueden comprobar. Acota la entrega a la diferencia con su rama base. Indica aquí si depende de otro PR. Por ejemplo, ahora cada camino tiene su propio campo y conserva las comas.
4. **Capturas de pantalla**. Deja la sección vacía para el revisor humano. Solo él añade la evidencia de su revisión. Al editar un PR, conserva intacto el contenido que haya añadido. La ausencia de capturas no impide publicar ni solicitar revisión.
5. **Cómo probar**. En **Configuración**, indica versiones, servicios, variables necesarias sin valores secretos y datos iniciales. En **Pasos**, numera acciones reproducibles, comandos desde la raíz y resultados esperados. Distingue lo ejecutado de lo pendiente. Elige las [comprobaciones](../referencia/comprobaciones.md) según el alcance.

## 3. Publica y comprueba el resultado

Desde la raíz, comprueba la rama, los asuntos de los commits y las etiquetas disponibles.

```bash
gh label list
git branch --show-current
git log --format='%s' origin/main..HEAD
```

Si el PR está encadenado, sustituye `origin/main` por la rama base real. Guarda la descripción completa fuera del árbol de trabajo. Para abrir un borrador de documentación a tu cargo, adapta este ejemplo.

```bash
gh pr create --draft --base main --title 'docs: explica el alta de personajes' \
  --body-file /tmp/descripcion-pr.md --assignee @me --label Documentation
```

Revisa el cuerpo renderizado y los metadatos del PR en GitHub. Puedes usar [`$preparar-pr`](../../.agents/skills/preparar-pr/SKILL.md) en Codex o ejecutar el comprobador de solo lectura con Node.js 24 y GitHub CLI autenticado. Sustituye `123` por el número del PR.

```bash
node .agents/skills/preparar-pr/scripts/comprobar-pr.mjs 123
```

El comprobador señala problemas de formato y metadatos. La sección de capturas queda fuera de la validación de contenido. Comprueba que otra persona pueda seguir las instrucciones. Al actualizar un PR anterior a este estándar, conserva su historial y comunica las diferencias de nomenclatura.
