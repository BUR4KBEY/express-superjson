# Changelog

## 2.1.0

### Changed

- Releases publish through npm trusted publishing only; the `NPM_TOKEN` fallback is gone.

## 2.0.0

### Fixed

- `import superjsonMiddleware from 'express-superjson'` now returns the middleware factory under native Node.js ESM. The package ships an ES module build (`dist/index.mjs`) and an `exports` map; `require()` returns the same object as before.
- Mounting the middleware more than once on the same request (for example on the app and on a router) no longer serializes the response twice.

### Changed

- Declares `engines.node` `>=18`. Loading the package with `require()` needs Node.js 20.19+ or 22.12+, because `superjson` is ESM-only.
- Development now requires Node.js 22.18+ and pnpm 12 (the only supported package manager); tooling upgraded to TypeScript 7 and Vitest 5, tsdown replaces tsup, and Biome replaces ESLint and Prettier.
- CI tests Node.js 22, 24 and 26. Releases run `npm publish` through npm trusted publishing (OIDC) with provenance when it is configured, and fall back to the `NPM_TOKEN` secret otherwise.

## 1.0.0

- Initial release.
