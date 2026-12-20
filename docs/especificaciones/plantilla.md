---
id: ESP-NNN
titulo: Nombre de la funcionalidad
tipo: especificacion
estado: borrador
alcance: []
relacionados: []
---

# Nombre de la funcionalidad

Indica quién necesita la funcionalidad y qué resultado espera. En `alcance`, enumera las rutas desde la raíz. En `relacionados`, usa enlaces relativos al documento. Distingue el estado de la propuesta (`borrador`, `aprobada`) del desarrollo (`en_desarrollo`, `implementada`).

## Alcance y reglas

Describe el inicio y el final del flujo. Enlaza las reglas de dominio, el contrato HTTP y los cambios de persistencia que correspondan. Indica qué queda fuera del alcance.

## Requisitos

- **RF-01** — Describe un comportamiento observable.
- **RF-02** — Describe qué ocurre si el flujo falla.

## Criterios de aceptación

| ID | Requisito | Condición | Resultado observable |
| --- | --- | --- | --- |
| CA-01 | RF-01 | Situación inicial y acción del usuario | Resultado esperado |
| CA-02 | RF-02 | Condición de fallo | Respuesta esperada |

## Verificación

Indica cómo reproducir los criterios, qué se ha comprobado y qué queda pendiente. Enlaza pruebas automatizadas solo cuando existan.

## Decisiones pendientes

Registra las preguntas abiertas sin convertirlas en requisitos.
