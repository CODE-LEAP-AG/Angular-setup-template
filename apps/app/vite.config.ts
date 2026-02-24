/// <reference types="vitest" />

import { defineConfig, loadEnv, type Plugin } from 'vite';
import analog from '@analogjs/platform';
import tailwindcss from '@tailwindcss/vite';

import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';

const REQUIRED_ENV_VARS = ['VITE_TOKEN_KEY', 'VITE_API_PATH'];

const validateEnvPlugin = (): Plugin => ({
  name: 'validate-env',
  config(_, { mode }) {
    if (mode === 'test') return;
    const env = loadEnv(mode, process.cwd(), '');

    const missing = REQUIRED_ENV_VARS.filter((key) => env[key] === undefined);
    if (missing.length === 0) return;
    const message = `Missing required environment variables:\n${missing.map((k) => `  - ${k}`).join('\n')}`;
    if (mode === 'production') throw new Error(message);
    else console.warn(`\n⚠️  ${message}\n`);
  },
});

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
      validateEnvPlugin(),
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
