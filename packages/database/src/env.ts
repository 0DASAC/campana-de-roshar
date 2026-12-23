// Localiza la raíz del monorepo y carga sus variables de entorno para el servidor.
import { config } from 'dotenv';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

// Funciona desde la raíz, los paquetes y el código compilado de Next.js.
let directory = process.cwd();
while (!existsSync(join(directory, 'pnpm-workspace.yaml'))) {
  const parent = dirname(directory);
  if (parent === directory) break;
  directory = parent;
}
config({ path: join(directory, '.env'), quiet: true });
