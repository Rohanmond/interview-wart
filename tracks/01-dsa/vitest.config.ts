import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    include: ['**/*.test.ts'],
    exclude: ['node_modules/**'],
    // Performance tests build big inputs; give them room on a laptop.
    testTimeout: 20_000,
    reporters: ['verbose'],
  },
});
