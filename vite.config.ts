import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        reconstruction: resolve('reconstruction/index.html'),
        archive: resolve('legacy/index.html'),
        fallback: resolve('legacy/fallback.html'),
      },
    },
  },
})
