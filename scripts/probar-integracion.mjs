import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { setTimeout as esperar } from 'node:timers/promises';

// Una base efímera permite probar escrituras y borrados sin usar las conexiones de .env.
const clave = randomUUID();
const contenedor = execFileSync('docker', [
  'run', '--detach', '--rm', '--publish', '127.0.0.1::5432',
  '--env', 'POSTGRES_PASSWORD=' + clave, 'postgres:17.7-alpine',
], { encoding: 'utf8' }).trim();

try {
  const direccion = execFileSync('docker', ['port', contenedor, '5432/tcp'], { encoding: 'utf8' }).trim();
  const conexion = 'postgresql://postgres:' + clave + '@' + direccion + '/postgres';
  const env = { ...process.env, BETTER_AUTH_SECRET: randomUUID() + randomUUID(), BETTER_AUTH_URL: 'http://127.0.0.1:4173', DATABASE_URL: conexion, DIRECT_URL: conexion, BASE_PRUEBAS: conexion };
  for (let intento = 1; ; intento++) {
    try {
      execFileSync('docker', ['exec', contenedor, 'pg_isready', '-h', '127.0.0.1', '-U', 'postgres'], { stdio: 'ignore' });
      break;
    } catch {
      if (intento === 60) throw new Error('PostgreSQL no respondió en 30 segundos.');
      await esperar(500);
    }
  }
  execFileSync('pnpm', ['db:deploy'], { env, stdio: 'inherit' });
  execFileSync('pnpm', ['db:seed'], { env, stdio: 'inherit' });
  execFileSync('pnpm', ['test', '--project', 'integracion'], { env, stdio: 'inherit' });
  if (process.argv.includes('--navegador')) {
    execFileSync('pnpm', ['--filter', '@roshar/web', 'test:navegador'], { env, stdio: 'inherit' });
  }
} finally {
  execFileSync('docker', ['stop', contenedor], { stdio: 'ignore' });
}
