/// <reference types="vitest" />
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // The mock/fullstack API (tracks/03-machine-coding/api) runs on :4000. `npm run dev` at the root starts both.
    proxy: { '/api': 'http://localhost:4000' },
  },
  build: {
    rollupOptions: {
      // Vanilla JS variants are separate pages (for rounds where frameworks are not allowed).
      input: {
        main: resolve(__dirname, 'index.html'),
        vanillaAutocomplete: resolve(__dirname, 'vanilla/autocomplete/index.html'),
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
    include: ['src/**/*.test.tsx', 'vanilla/**/*.test.ts'],
    css: false,
    reporters: ['verbose'],
  },
});
