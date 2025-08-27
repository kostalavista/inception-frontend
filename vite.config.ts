import path from 'path';

import GlobalPolyFill from '@esbuild-plugins/node-globals-polyfill';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { ViteEjsPlugin } from 'vite-plugin-ejs';
import eslint from 'vite-plugin-eslint';
import nodePolyfills from 'vite-plugin-node-stdlib-browser';
import svgr from 'vite-plugin-svgr';
import tsconfigPaths from 'vite-tsconfig-paths';

import packageJson from './package.json';

export default defineConfig(({ command }) => ({
  base: packageJson.homepage,
  plugins: [
    tsconfigPaths(),
    react(),
    !process.env.DISABLE_ESLINT &&
      eslint({
        include: ['src/**/*.ts', 'src/**/*.tsx'],
        fix: true,
      }),
    svgr(),
    ViteEjsPlugin(viteConfig => ({
      // viteConfig is the current Vite resolved config
      env: viteConfig.env,
      VERSION: packageJson.version,
      NAME: packageJson.name,
    })),
    command === 'build' && nodePolyfills(),
  ],
  build: {
    outDir: packageJson.buildFolderName,
    commonjsOptions: {
      transformMixedEsModules: true,
    },
    rollupOptions: {
      external: [...Object.keys(packageJson.devDependencies)],
    },
  },
  server: {
    open: true,
    host: true,
    port: 3000,
  },
  optimizeDeps: {
    esbuildOptions: {
      define: {
        global: 'globalThis',
      },
      plugins: [
        GlobalPolyFill({
          process: true,
          buffer: true,
        }),
      ],
    },
  },
  resolve: {
    alias: {
      '@binance-chain/bsc-connector': path.resolve(
        __dirname,
        './node_modules/@binance-chain/bsc-connector/dist/bsc-connector.esm.js',
      ),
      process: 'process/browser',
      util: 'util/',
      stream: 'stream-browserify',
      zlib: 'browserify-zlib',
      buffer: 'buffer',
      crypto: 'crypto-browserify',
      assert: 'assert',
      http: 'stream-http',
      https: 'https-browserify',
      os: 'os-browserify',
      url: 'url',
    },
  },
}));
