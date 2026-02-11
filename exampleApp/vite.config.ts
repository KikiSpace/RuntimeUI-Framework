import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [
          ['@babel/plugin-proposal-decorators', { legacy: true }],
          ['@babel/plugin-proposal-class-properties', { loose: true }],
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      // Use only specific exports, not the full framework
      'runtime-ui-framework': path.resolve(__dirname, '../src/index.ts'),
    },
  },
  optimizeDeps: {
    exclude: [
      'runtime-ui-framework',
      '@typescript-eslint/parser',
      '@typescript-eslint/typescript-estree',
    ],
  },
  build: {
    commonjsOptions: {
      exclude: ['@typescript-eslint/parser'],
    },
  },
});
