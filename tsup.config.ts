import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  target: 'node18',
  platform: 'node',
  splitting: false,
  outDir: 'dist',
  bundle: false,
  clean: true,
  dts: true
});
