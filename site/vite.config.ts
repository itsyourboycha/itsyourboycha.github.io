import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: { assetsInlineLimit: 0 },
  server: { port: 5629, strictPort: true },
  preview: { port: 5629, strictPort: true },
});
