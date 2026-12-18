/// <reference types="vitest" />
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5175,
    // The Vue playground calls /api/... and Vite forwards it to the mock HighLevel API (mock-api/server.ts).
    proxy: { '/api': { target: 'http://localhost:4010', rewrite: (p) => p.replace(/^\/api/, '') } },
  },
  test: {
    globals: true,
    include: ['js/**/*.test.ts', 'vue/**/*.test.ts', 'mock-api/**/*.test.ts'],
    // Pure TS exercises run in Node; Vue components run in a fake browser (jsdom).
    environmentMatchGlobs: [
      ['vue/**/*.dom.test.ts', 'jsdom'],
      ['**', 'node'],
    ],
    setupFiles: ['./lib/setupTests.ts'],
    css: false,
    reporters: ['verbose'],
    testTimeout: 5000,
  },
});
