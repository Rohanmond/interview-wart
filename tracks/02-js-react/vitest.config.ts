import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    include: ['**/*.test.ts'],
    exclude: ['node_modules/**'],
    // Default is Node. DOM utilities (Day 15+) opt in with `// @vitest-environment jsdom` at the top of the test.
    environment: 'node',
    reporters: ['verbose'],
  },
});
