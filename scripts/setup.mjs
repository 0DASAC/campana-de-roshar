import { randomBytes } from "node:crypto";
import { copyFile, appendFile, readFile } from 'node:fs/promises';
import { constants } from 'node:fs';

try {
  await copyFile(new URL('../.env.example', import.meta.url), new URL('../.env', import.meta.url), constants.COPYFILE_EXCL);
  console.log('.env creado. Revisa las variables antes de iniciar PostgreSQL.');
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
  console.log('.env ya existe; se conservan sus valores.');
}

const archivo = new URL('../.env', import.meta.url);
if (!/^\s*BETTER_AUTH_SECRET\s*=/m.test(await readFile(archivo, 'utf8'))) {
  await appendFile(archivo, '\nBETTER_AUTH_SECRET=' + randomBytes(32).toString('hex') + '\n');
  console.log('Se generó un secreto local para las sesiones.');
}
