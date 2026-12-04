import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'build',
  },
  server: {
    proxy: {
      '/scores': 'http://127.0.0.1:3002',
    },
  },
  test: {
    globals: true,
  },
});
