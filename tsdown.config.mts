import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  target: 'node18',
  platform: 'node',
  // Keep the file names the exports map points at: index.js, index.mjs, index.d.ts, index.d.mts.
  fixedExtension: false,
  // require() keeps returning { default: superjsonMiddleware } instead of the bare function.
  cjsDefault: false,
  // The source is an ES module, so the CommonJS build runs in strict mode like tsup's did.
  outputOptions: { strict: true },
  dts: true,
  // express is only a type import; keep it external so the .d.ts files import it instead of inlining @types/express.
  deps: { neverBundle: ['express'] }
});
