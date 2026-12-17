import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    // Renderizar o App inteiro no jsdom (styled-components + consultas
    // por role na árvore toda) passa dos 5s padrão em máquina lenta.
    testTimeout: 15000,
  },
});
