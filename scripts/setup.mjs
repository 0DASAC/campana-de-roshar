import { copyFile } from 'node:fs/promises';
import { constants } from 'node:fs';

try {
  await copyFile(new URL('../.env.example', import.meta.url), new URL('../.env', import.meta.url), constants.COPYFILE_EXCL);
  console.log('.env creado. Revisa las variables antes de iniciar PostgreSQL.');
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
  console.log('.env ya existe; se conserva su contenido.');
}
