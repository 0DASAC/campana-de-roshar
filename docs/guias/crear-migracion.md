# Cambiar el esquema de PostgreSQL

Desde la raíz con el [entorno local](../tutoriales/inicio-local.md) preparado, comprueba a qué base de datos se conectará Prisma en las [variables de entorno](../referencia/entorno.md). `DIRECT_URL` tiene prioridad si está definida.

## Aplicar migraciones ya versionadas

```bash
pnpm db:up
pnpm db:deploy
pnpm db:seed
pnpm db:generate
```

Las migraciones cambian la estructura. Para editar los datos iniciales, modifica el archivo de la categoría correspondiente en [semillas](../../packages/database/prisma/semillas). El [catálogo](../../packages/database/prisma/semillas/objetos.ts) reúne las seis categorías. Cada archivo usa `satisfies Prisma.ObjetoCreateInput[]` para que `pnpm typecheck` compruebe los campos y las relaciones.

Tras aplicar las migraciones, ejecuta `pnpm db:seed`. La carga actualiza los 52 objetos y sus relaciones en una transacción mediante identificadores estables. Puedes repetirla sin duplicar cartas ni borrar objetos ajenos. Al repetirla se sobrescriben las ediciones manuales de las cartas incluidas en las semillas.

Cada entrada de `objetos` contiene los datos comunes, los bloques opcionales `arma` y `armadura`, y las listas `rasgos` y `habilidades`. Conserva los identificadores. Usa un único registro por tipo de rasgo con su condición de pericia y parámetros numéricos. Expresa las distancias en metros. Cada habilidad tiene posición, orden, descripción y un nombre opcional. Usa `null` para vaciar un campo opcional y elimina el bloque de una propiedad para retirar esa relación. Quitar un objeto completo del archivo no lo borra de la base.

Esto actualiza la base local y el cliente. Para consultar el estado del historial ejecuta `pnpm --filter @roshar/database exec prisma migrate status`.

## Crear una migración de desarrollo

1. Edita el [esquema](../../packages/database/prisma/schema.prisma) y revisa cómo afectará a los registros existentes.
2. Ejecuta `pnpm db:migrate --name descripcion` con un nombre que exprese el cambio. Prisma necesita permisos para crear una base temporal de desarrollo.
3. Revisa el SQL añadido al [historial](../../packages/database/prisma/migrations). Si Prisma propone reiniciar una base con datos que quieres conservar, detente y revisa la divergencia antes de aceptar.
4. Ejecuta `pnpm typecheck` para regenerar el cliente y comprobar los tipos. Versiona el esquema y la migración juntos. El cliente generado queda fuera de Git.

Para Neon sigue el [procedimiento de producción](despliegue.md#2-preparar-las-migraciones).
