# Campaña de Roshar

Aplicación no oficial para nuestra campaña de rol en *El Archivo de las Tormentas*. La tabla de personajes permite crear, abrir y eliminar fichas. Cada ficha permite editar los datos generales, los atributos, los recursos actuales y los puntos de habilidad.

Cada cuenta puede tener varios personajes. Solo su propietario puede consultar, editar o borrar las fichas. La enciclopedia y la ficha de ejemplo son públicas. Consulta la [configuración de las sesiones](docs/referencia/entorno.md#cuentas-y-sesiones).

## Requisitos

Usa [Node.js 24](.nvmrc), [pnpm 12.30.1](package.json) y Docker con Compose para PostgreSQL local. También puedes conectar una instancia externa.

Para la primera instalación sigue el [tutorial de inicio local](docs/tutoriales/inicio-local.md). Con las dependencias, el entorno y las migraciones al día, ejecuta desde la raíz y abre [la web](http://127.0.0.1:5173).

```bash
pnpm db:up
pnpm dev
```

## Documentación

El español es el idioma del proyecto para la documentación, la interfaz, el código y los modelos de datos. Consulta las [convenciones de idioma y nomenclatura](AGENTS.md#idioma-y-nomenclatura).

| Necesito… | Consultar |
| --- | --- |
| Entender el diseño y las decisiones técnicas | [Arquitectura](docs/explicacion/arquitectura.md) |
| Consultar el comportamiento de la aplicación | [Personajes, objetos y estado de la API](docs/referencia/api.md) |
| Revisar la configuración o la cobertura actual | [Variables](docs/referencia/entorno.md) · [Comprobaciones e integración continua](docs/referencia/comprobaciones.md) |
| Actualizar la base o publicar una versión | [Migraciones](docs/guias/crear-migracion.md) · [Vercel y Neon](docs/guias/despliegue.md) |
| Definir una funcionalidad | [Plantilla de especificación](docs/especificaciones/plantilla.md) |
| Consultar el alcance del catálogo | [Catálogo de objetos](docs/especificaciones/catalogo-objetos.md) |
| Planificar las cartas de complicación y oportunidad | [Especificación en borrador](docs/especificaciones/cartas-complicaciones-oportunidades.md) |
| Planificar las cartas de estado | [Especificación en borrador](docs/especificaciones/cartas-estado.md) |
| Crear o actualizar documentación | [Estructura y convenciones](docs/README.md) |
| Preparar o revisar un PR | [Ramas, commits, descripción y etiquetas](docs/guias/preparar-pr.md) |

[Instrucciones para agentes](AGENTS.md) · [Licencia](LICENSE)
