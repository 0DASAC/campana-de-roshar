import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unitarias',
          include: ['packages/*/pruebas/**/*.test.ts', 'apps/*/pruebas/**/*.test.{ts,tsx}'],
        },
      },
      {
        ssr: { resolve: { conditions: ['react-server', 'node'] } },
        test: {
          name: 'integracion',
          include: process.env.BASE_PRUEBAS ? ['apps/api/pruebas/**/*.integracion.ts', 'packages/*/pruebas/**/*.integracion.ts'] : [],
        },
      },
    ],
  },
});
