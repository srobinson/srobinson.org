# srobinson.org system map
<!-- lilo-page kind=index schema=1 -->
<!-- lilo-covers package.json package-lock.json astro.config.mjs tailwind.config.mjs tsconfig.json vercel.json src/content.config.ts src/pages/** src/layouts/Base.astro src/components/Head.astro src/components/Nav.astro src/components/Footer.astro src/styles/global.css src/content/blog/** -->
<!-- lilo-verified digest=f48963241ae20294 commit=348a8d0325b1 date=2026-12-08 -->

> Stuart Robinson's personal site, a home page and an about page plus one unlinked blog post: a static Astro site with Tailwind, built to `dist/` and configured for Vercel; live deployment is unverified.

## Purpose and scope

The site at `https://srobinson.org` (`code:astro.config.mjs#site`) introduces Stuart Robinson and his work building Lilo at Little Organs (`code:src/pages/index.astro#Lilo`). It also hosts one blog post, titled as day one of a series, claimed by S1, unverified; no page links to it.

Everything is prerendered: `output: "static"` in `code:astro.config.mjs#output`. There is no server code, API or database; Vercel builds with `npm run build` and serves `dist/` (`code:vercel.json#buildCommand`).

## Responsibilities

- Content: blog posts are Markdown files under `src/content/blog/`, loaded by the `blog` collection's glob loader and validated against its schema (`code:src/content.config.ts#blog`).
- Routes: file based under `src/pages/`. `/` is the home page, a name, a statement and one line (`code:src/pages/index.astro#description`), `/about` is static prose (`code:src/pages/about.astro#Lilo`), and `/blog/<id>/` renders one post (`code:src/pages/blog/[...slug].astro#getStaticPaths`).
- Shell: every page renders through `code:src/layouts/Base.astro#slot`, which places `Head`, `Nav`, the page slot and `Footer`; its `centered` prop centres a short page's content vertically (home uses it). `Nav` links Home and About only (`code:src/components/Nav.astro#navLinks`); `Footer` carries the name and the littleorgans.com and LinkedIn links (`code:src/components/Footer.astro#links`).
- Metadata: `code:src/components/Head.astro#canonicalUrl` builds the canonical and Open Graph URL from the configured `site`; pages pass optional JSON-LD (`Person` on home, `BlogPosting` on posts) as the `jsonLd` prop. No page carries a social image: `Head` emits no `og:image` or `twitter:image`, and `twitter:card` is `summary`.
- Styling: Tailwind through `@astrojs/tailwind`, with the theme colours `paper`, `ink`, `rule` and `accent` and the serif family (Source Serif 4 from Google Fonts, loaded in `Head`) in `code:tailwind.config.mjs#colors`; post bodies use `prose prose-page`, a `@tailwindcss/typography` variant defined there; base styles and the shared `link`, `quiet-link` and `page-title` classes live in `code:src/styles/global.css#body`.
- Sitemap: `@astrojs/sitemap` writes `sitemap-index.xml` into `dist/` on build (`code:astro.config.mjs#sitemap`).

## Reading path

Start here, then [verification-gates.md](verification-gates.md) for the build gate. For code, read `code:astro.config.mjs#defineConfig`, then `code:src/content.config.ts#blog`, then the page files under `src/pages/`.

## Vocabulary

- Post: one Markdown file in the `blog` collection; the glob loader generates its id (a frontmatter `slug` when supplied, otherwise the slugified path relative to `src/content/blog/`), and the route passes that id through as its slug under `/blog/` (`code:src/pages/blog/[...slug].astro#slug`).
- Draft: a post with `draft: true` in frontmatter; the field defaults to false (`code:src/content.config.ts#draft`).
- Lilo: the agent system Stuart is building at Little Organs; home and About name it, and the statement links Little Organs to `https://littleorgans.com` (`code:src/pages/about.astro#Lilo`).

## Rules

- Post frontmatter needs `title`, `description` and `date`; `tags` defaults to an empty list and `draft` to false (`code:src/content.config.ts#schema`).
- Drafts are hidden only from the home page query (`code:src/pages/index.astro#draft`); `getStaticPaths` builds every post, drafts included, so a draft is published at its URL and listed in the sitemap (`code:src/pages/blog/[...slug].astro#getStaticPaths`).
- The home page lists no posts and nav has no post link, so posts are reachable only by direct URL and the sitemap (`code:src/pages/index.astro#description`).
- Images are not optimised: the image service is the no-op entrypoint (`code:astro.config.mjs#noop`); files in `public/` are referenced by absolute path.
- The site carries no photo or avatar: pages, meta and JSON-LD reference no image of him (`code:src/components/Head.astro#summary`). A change of domain must also change `site` in `code:astro.config.mjs#site`, which sets canonical URLs and the sitemap.
- Theme colours are named in `code:tailwind.config.mjs#colors`; use those names (`text-ink-soft`, `bg-paper`, `text-accent`) over raw hex values in markup.
- Node and npm versions are unpinned: `package.json` has no `engines` field and the repo has no version file (`code:package.json#scripts`).

## Components

none yet

## Interactions

none yet

## Operations

none yet

## Decisions

none yet

## Gaps

- Component pages for content, layout and styling are unwritten; the quick look tier maps them only in Responsibilities.
- No tests, linter, formatter or type check exist; see [verification-gates.md](verification-gates.md#gates).
- The intent that the series runs one post per day is claimed by S1, unverified; the collection holds only day one so far.

## Sources

| id | path | fingerprint | consulted | disposition | claims | watched |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | src/content/blog/day-01-your-agent-starts-every-session-stupid.md | 8763b415cb64 | 2026-12-08 | used | index.md#purpose-and-scope, index.md#vocabulary, index.md#gaps | |
