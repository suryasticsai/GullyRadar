import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GullyRadar is published to GitHub Pages under /GullyRadar/.
// All public PWA assets live in public/ and are copied into dist/ at build time.
export default defineConfig({
  base: '/GullyRadar/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    target: 'es2020',
    chunkSizeWarningLimit: 900,
  },
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  },
});
