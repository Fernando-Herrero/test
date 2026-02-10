import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['**/*.{test,spec}.{ts,tsx}'],
    server: {
      deps: {
        inline: [
          /@exodus\/encoding-lite/,
          /html-encoding-sniffer/,
          /@csstools/,
          /@asamuzakjp/
        ]
      }
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@exodus/encoding-lite': '@exodus/encoding-lite' 
    },
  },
});