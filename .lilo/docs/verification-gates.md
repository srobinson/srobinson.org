# Verification gates
<!-- lilo-page kind=gates schema=1 -->
<!-- lilo-covers package.json package-lock.json vercel.json astro.config.mjs .gitignore -->
<!-- lilo-verified digest=d4d9daab03dfda86 commit=348a8d0325b1 date=2026-12-08 -->

Up: [srobinson.org system map](index.md)

## Gates

| Gate | Command | Executed |
| --- | --- | --- |
| Scoped | none | n/a |
| Structural | none | n/a |
| Full | `npm run build` | exit 0, 2026-12-08 02:36 UTC, after npm ci (exit 0) |
| CI parity | none | n/a |

The only npm scripts are `dev`, `build` and `preview` (`code:package.json#scripts`). `npm run build` runs `astro build`, which syncs the content collection, validates post frontmatter against the schema in `code:src/content.config.ts#schema`, generates types and prerenders every route into `dist/`.

## Conditional

- Run `npm ci` first in a fresh checkout; the lockfile is `package-lock.json`.
- After a build, remove `node_modules/`, `dist/` and `.astro/` when done; all three are ignored by `code:.gitignore#dist`.
- No type check is wired: `tsconfig.json` extends `astro/tsconfigs/strict`, but `@astrojs/check` is not a dependency, so `astro check` would prompt to install it (`code:tsconfig.json#strict`).

## Hooks

none: no hook config is tracked and the clone's git hooks folder holds only samples.

## CI

none: no CI workflow is tracked. Vercel builds on deploy with `npm run build` and serves `dist/`, framework preset `astro` (`code:vercel.json#outputDirectory`).

## Expected failures

none. Notices seen in the recorded run (2026-12-08, npm 11), which may or may not recur: the build printed a Browserslist "caniuse-lite is old" notice, which appears only when its data is old enough; `npm ci` listed install scripts it did not run for `esbuild`, `sharp` and `fsevents` (`sharp` and `fsevents` are optional, `fsevents` macOS only). Neither stopped the build.
