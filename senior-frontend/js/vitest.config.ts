import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    include: ['**/*.test.ts'],
    exclude: ['node_modules/**'],
    environment: 'node',
    reporters: ['verbose'],
    // A wrong async utility can hang forever; fail it fast instead.
    testTimeout: 3000,
  },
});
