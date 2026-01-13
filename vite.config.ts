import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 4200,
    open: false,
    middlewareMode: false
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser'
  },
  preview: {
    port: 4200
  }
});
