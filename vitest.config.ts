import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: { include: ['packages/*/pruebas/**/*.test.ts'] },
});
