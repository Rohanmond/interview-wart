/// <reference types="vitest" />
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Every folder in vanilla/ with an index.html becomes its own page (rounds where frameworks are not allowed).
const vanillaPages = Object.fromEntries(
  readdirSync(resolve(__dirname, 'vanilla'), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => [d.name, resolve(__dirname, 'vanilla', d.name, 'index.html')]),
);

export default defineConfig({
  plugins: [react()],
  server: { port: 5174 },
  build: {
    rollupOptions: {
      input: { main: resolve(__dirname, 'index.html'), ...vanillaPages },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
    include: ['src/**/*.test.tsx', 'vanilla/**/*.test.ts'],
    css: false,
    reporters: ['verbose'],
    testTimeout: 5000,
  },
});
