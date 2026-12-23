import { defineConfig } from '@playwright/test';

if (!process.env.BASE_PRUEBAS || process.env.DATABASE_URL !== process.env.BASE_PRUEBAS) {
  throw new Error('Inicia la base temporal con pnpm test:navegador desde la raíz.');
}

const baseURL = 'http://127.0.0.1:4173';
const api = 'http://127.0.0.1:3111';

export default defineConfig({
  testDir: './pruebas',
  testMatch: '**/*.spec.ts',
  workers: 1,
  use: { baseURL, channel: process.env.CI ? undefined : 'chrome' },
  projects: [
    { name: 'escritorio', use: { viewport: { width: 1280, height: 920 } } },
    { name: 'móvil', use: { viewport: { width: 390, height: 844 } } },
  ],
  webServer: [
    {
      command: 'pnpm --filter @roshar/api exec next start --hostname 127.0.0.1 --port 3111',
      cwd: '../..',
      url: api + '/api/health/database',
    },
    {
      command: 'pnpm --filter @roshar/web preview --host 127.0.0.1 --port 4173 --strictPort',
      cwd: '../..',
      env: { API_PROXY_TARGET: api },
      url: baseURL,
    },
  ],
});
