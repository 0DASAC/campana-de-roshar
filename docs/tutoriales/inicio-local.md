# Primera ejecución local

Al terminar verás la tabla de personajes y podrás comprobar la conexión a PostgreSQL por separado. Trabaja desde la raíz del repositorio con los [requisitos del proyecto](../../README.md#requisitos).

## 1. Preparar el espacio de trabajo

Si utilizas nvm, ejecuta `nvm install` y `nvm use` desde la raíz para leer [.nvmrc](../../.nvmrc). Comprueba las versiones e instala las dependencias de las dos aplicaciones y los paquetes compartidos.

```bash
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm run setup
```

El [programa de preparación](../../scripts/setup.mjs) copia [.env.example](../../.env.example) a `.env` solo si falta. Revisa que las [variables de conexión](../referencia/entorno.md) apunten a tu base local antes de continuar.

## 2. Preparar los datos e iniciar las aplicaciones

Si usas PostgreSQL externo, omite los comandos `db:up` y `db:down` de Docker.

```bash
pnpm db:up
pnpm db:deploy
pnpm db:seed
pnpm dev
```

El primer comando espera a que PostgreSQL acepte conexiones. El segundo aplica las migraciones pendientes y el tercero carga el catálogo. El último genera el cliente de Prisma e inicia Next.js y Vite. Deja esa terminal abierta.

## 3. Comprobar el resultado

Abre [la web local](http://127.0.0.1:5173) y pulsa **Registrarse**. Crea una cuenta con nombre, correo y contraseña. Si ya tienes cuenta, pulsa **Iniciar sesión** e introduce tu nombre y contraseña. Comprueba que se carga la tabla de personajes, aunque esté vacía. En otra terminal, comprueba por HTTP que responden la API y PostgreSQL por separado.

```bash
curl -i http://127.0.0.1:5173/api/health
curl -i http://127.0.0.1:5173/api/health/database
```

Espera un HTTP 200 en ambas consultas: la primera debe incluir `"status":"ok"` y `"service":"roshar-api"`; la segunda, `"database":"connected"`. Si la pantalla funciona pero la consulta falla, sigue el [diagnóstico por servicio](../referencia/comprobaciones.md#diagnóstico-local).

## 4. Terminar la sesión

Pulsa Ctrl+C donde ejecutaste `pnpm dev`. Para detener PostgreSQL conservando los datos, ejecuta `pnpm db:down`. La próxima vez inicia la base con `pnpm db:up`, aplica las migraciones que hayan llegado y ejecuta `pnpm dev`.
