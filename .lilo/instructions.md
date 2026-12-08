# Repo instructions: srobinson.org

Gates (from `verification-gates.md`; run `npm ci` first):
- Scoped: none
- Structural: none
- Full: `npm run build`
- CI parity: none (no CI; Vercel runs `npm run build` on deploy and serves `dist/`)

Hazards:
- Drafts are filtered only on the home page; `blog/[...slug].astro` builds every post, so a `draft: true` post is still published and in the sitemap.
- The home page computes `posts` but renders static "Coming soon" text; posts are reachable only by URL.
- Post frontmatter is validated at build against the `blog` schema in `src/content.config.ts`: title, description and date are required.
- `site` in `astro.config.mjs` drives canonical URLs and the sitemap; images are served unoptimised from `public/`.
- After a build, remove `node_modules/`, `dist/` and `.astro/`.

Docs: `.lilo/docs/`, start at `index.md`.
- `index.md`: purpose, responsibilities, vocabulary, rules, sources.
- `verification-gates.md`: build gate, hooks and CI (none), possible build notices.

<!-- lilo-onboarding status=complete-quick date=2026-12-08 schema=1 -->
<!-- lilo-digest sha256:3c39e9d941442d27 .lilo/docs/verification-gates.md -->
<!-- lilo-digest sha256:2a031bc62a8bd553 .lilo/docs/index.md -->
