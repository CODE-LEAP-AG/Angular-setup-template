/// <reference types="vitest" />

import { defineConfig } from 'vite';
import analog from '@analogjs/platform';
import tailwindcss from '@tailwindcss/vite';

import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { ValidateEnv, Schema } from '@julr/vite-plugin-validate-env';

export default defineConfig(({ mode }) => {
  return {
    root: __dirname,
    cacheDir: '../../node_modules/.vite',
    build: {
      outDir: '../../dist/apps/app/client',
      reportCompressedSize: true,
      target: ['es2020'],
    },
    plugins: [
      ValidateEnv({
        VITE_TOKEN_KEY: Schema.string(),
        VITE_API_PATH: Schema.string(),
      }),
      analog({
        ssr: false,
        static: false,
        prerender: {
          routes: [],
        },
      }),
      tailwindcss(),
      nxViteTsPaths(),
    ],
    server: {
      fs: {
        allow: ['.'],
      },
    },
    test: {
      globals: true,
      environment: 'happy-dom',
      setupFiles: ['src/test-setup.ts'],
      include: ['**/*.spec.ts'],
      reporters: ['default'],
      coverage: {
        reportsDirectory: '../../coverage/apps/app',
        provider: 'v8',
        thresholds: {
          statements: 80,
          branches: 80,
          functions: 80,
          lines: 80,
        },
      },
    },
    define: {
      'import.meta.vitest': mode !== 'production',
    },
  };
});
