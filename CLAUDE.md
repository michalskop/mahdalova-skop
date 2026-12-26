# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# From repo root – run both apps + packages in parallel
npm run dev

# Run a single app only
npm run dev --workspace=apps/web           # → http://localhost:3001
npm run dev --workspace=apps/datajournalism.studio  # → http://localhost:3002

# Build all
npm run build

# Lint all
npm run lint

# Format all TS/TSX/MD files
npm run format

# Upload media to CDN (media.datatimes.org)
python scripts/upload_media.py --file <local-path> --target <target-path>
# or:
npm run upload:media -- --file <local-path> --target <target-path>
```

There are no automated tests. No test runner is configured.

## Media Storage & CDN Policy (`media.datatimes.org`)

**Binary media files (PNG, JPEG, WebP, SVG, MP4) must NEVER be committed to Git.**
A pre-commit hook (`.githooks/pre-commit`) blocks newly staged binary assets; `scripts/git-hooks/pre-commit` calls it, so it runs with either `core.hooksPath` (recommended: `scripts/git-hooks`; exception without skipping article checks: `ALLOW_MEDIA_COMMIT=1 git commit`).

- **Workflow:**
  1. Generate/save files locally (in `work/` or temporary folder).
  2. Upload via `python scripts/upload_media.py --file <path> --target <target-path>`.
     - Articles: `datatimes-cz/articles/YYYY/MM/<slug>/<filename>`
     - Shared: `shared/branding/<filename>` or `shared/authors/<filename>`
  3. Reference the returned CDN URL (`https://media.datatimes.org/...`) in Markdown or TSX.
  4. Ensure local binary files are untracked / deleted before committing.
- **Strict Immutability:** Overwrites are refused by the uploader. Use versioned names (e.g. `cover-v2.webp`).
- Full specification: `docs/technicke/media-cdn.md`.

The `dev` script runs `node scripts/copyImages.js` before starting Next.js. This copies article images from `app/clanek/_articles/*/images/` (and JSON data files) into `public/` for static serving – it runs automatically on `dev` and `build`.

## Architecture

This is a Turborepo monorepo with **npm workspaces** (not pnpm, despite the presence of `pnpm-workspace.yaml`).

```
apps/
  web/                    – Czech journalism site (mahdalova-skop.cz), port 3001
  datajournalism.studio/  – English data journalism site, port 3002
packages/
  ui/                     – Shared React components and utilities (@repo/ui)
  eslint-config/
  typescript-config/
stripe-api-worker/        – Standalone Cloudflare Worker (not part of Turbo pipeline)
```

Both apps use **Next.js 14 with `output: 'export'`** (static HTML export). There is no server runtime – everything is statically generated at build time. Dynamic routes use `generateStaticParams`.

### Shared UI Package (`packages/ui`)

Components live in `packages/ui/src/components/` and utilities in `packages/ui/src/lib/`. Both apps import them as `@repo/ui/components/Name` and `@repo/ui/lib/name`. Both `next.config.mjs` files include `transpilePackages: ['@repo/ui']`.

**App-local wrappers** in `apps/*/components/common/` are thin re-export stubs that call the shared implementation with app-specific config (e.g. `getArticles.ts` passes the local `articlesDir` path and `coverImageBase`).

The design system is documented in `packages/ui/DESIGN.md` – consult it for colour tokens, spacing, and component usage rules.

### Article Pipeline

Articles are Markdown files (not MDX files – they use `next-mdx-remote` serialisation):

```
apps/web/app/clanek/_articles/
  <slug>/
    index.md          # frontmatter + markdown body
    images/           # images copied to public/ at build time
    scrollytelling.yaml   # optional – enables <ScrollyTelling />
    <timeline>.yaml       # optional – referenced by <Timeline yamlFile="..." />
    <data>.json           # optional – referenced by <MotionsStancesTable dataFile="..." />
    <embed>.html          # optional – referenced by frontmatter `htmlInclude`
```

DJS uses the same structure at `apps/datajournalism.studio/app/a/_articles/`.

**HARD RULE – read the writing manual before writing:** before drafting or substantially editing any article text, READ `docs/redakcni-styl/REDAKCNI_MANUAL.md` in full (at minimum Parts II, III, VI and the Part VII checklist) and, for data articles, `docs/redakcni-styl/STYL_DATOVA_ZURNALISTIKA.md`. Applies to everyone's sessions (Kateřina, Michal) and every tool. In practice: recompute every number from primary data with a script in the article's `_data_pipeline/` (never copy numbers from screenshots, working tools or AI summaries); verify every named person's current party/function in the official registry; the headline rests on the strongest hypothesis, not the most attractive one; always consider "the values are real"; explain the method in plain Czech; give affected parties a chance to respond. `npm run check:articles --workspace=apps/web` must pass – it also runs in the pre-commit hook and in `prebuild`, so a failing article blocks the deploy. Never weaken or bypass the checker to get an article through; fix the article or ask Kateřina.

**HARD RULE – ask before creating an article:** before creating (or renaming) any article folder, ASK the user for (1) the URL slug and (2) the rubric (`filter` + special). Never choose them yourself. Slug = `<rubrika>-<YYYY-MM-DD>-<popis>` (prefixes: `kontext`, `analyza`, `explainer`, `komentar`, `cislo-dne`, `podcast`, `europarlament`, `volby-<země>`, `mandaty`); date = frontmatter `date`. Changing a published URL requires a 301 in `apps/web/public/_redirects` (plain, trailing `/`, and `/clanek/_articles/<slug>/*`), fixing internal links/`RelatedArticles`, and regenerating sitemap + llms.txt; never delete a shared old URL. Canonical: `docs/redakcni-styl/REDAKCNI_MANUAL.md` → *Před založením článku: URL a rubrika*.

**Frontmatter fields:** `title`, `date`, `time` (optional hidden `"HH:MM"` Prague time – sort-only, auto-filled by the `scripts/git-hooks/pre-commit` hook, never render or emit it anywhere; orders same-day articles in the homepage top block, which shows the newest articles across rubrics – REDAKCNI_MANUAL → *Nejnovější články na homepage*; a today-dated article with a later `time` is live on its URL but left out of listings/RSS/related until the first build after that Prague time – `getArticles.ts`), `author`, `translator` (optional), `excerpt`, `coverImage`, `tags` (array), `filter` (string or array – used by `getArticles` to categorise), `promoted` (number – controls ordering), `htmlInclude` (filename of raw HTML embed), `linkColor` (optional hex colour of links in the article body, e.g. gold `'#a47d03'` in the Christmas article).

**Remark plugins** run in `lib/articles.ts` during serialisation:
- `remarkBoxPlugin` – converts ` ```box `, ` ```mediabox [float]`, and ` ```infobox [type] [float]` fences into `<MediaBox>` / `<InfoBox>` MDX elements
- `remarkFlourishPlugin` – converts `<div class="flourish-embed ...">` blocks into `<FlourishEmbed>` elements

**MDX components** available in article markdown (registered in `ArticleRenderer`): `MediaBox`, `InfoBox`, `FlourishEmbed`, `ScrollyTelling`, `Timeline`, `RouteTimeline` (wavy alternative, same YAML – see `packages/ui/DESIGN.md` → *RouteTimeline*), `RelatedArticles`, `PartyFace`, `MotionsStancesTable`, `Figure`, `SupportBanner`, `PredPo` (before/after slider for two aligned images), `Video` (short clip from `apps/web/lib/videa.ts`; also feeds the homepage block „Data v pohybu“ and `/videa` – see `docs/technicke/video-na-webu.md`).

**Article conventions** (see `packages/ui/DESIGN.md` → *Bleed / vyčuhující prvky*, *RelatedArticles*, *New-article checklist*): every real article MUST contain, without being asked: (1) an inline related box `<RelatedArticles preset="sidebar" position="right" heading="🔻🔻🔻" … />` in the **first quarter**, (2) an inline `<SupportBanner float="left" />` in the **upper half** (lower than and in a different stretch than the related box), (3) the read-more block `<RelatedArticles heading="🔻🔻🔻" />` as the last markdown element (the full-width SupportBanner under it is added automatically – never add it by hand); it always shows full rows of three, at least 6 cards and never a gap – `ArticleRenderer` pads any `slugs` list to a multiple of three (min. 6) with the most related articles by shared tags (pool ranked in `lib/articles.ts`), so put the closest ones first and never "fix" a lonely 4th card by hand. Both floats go only where ≥3–4 plain paragraphs (no heading/box/chart/table) wrap them fully; if a short or graphics-heavy text has no such spot, drop the inline related and use a non-float SupportBanner. The heading of related-article boxes is always `🔻🔻🔻`, never the old "Doporučujeme" / "Napsali jsme" text. Canonical rule: `docs/redakcni-styl/REDAKCNI_MANUAL.md` → *Povinné vložené prvky v každém článku*. The Google button „Chci víc DataTimes.cz ve zprávách Googlu" (`PreferredSource`) is rendered automatically in every article byline – never add it by hand. Side asides that "bleed" past the 800px reading column — `<Figure>`, ```` ```infobox … right ````, `RelatedArticles position="right"` ("Napsali jsme"), `SupportBanner float` — all share the `--dt-bleed-*` tokens in `apps/web/app/globals.css` (48% width / -12% outer bleed). **Side convention:** SupportBanner → **left**; side InfoBox / "Napsali jsme" → **right**; photos (`<Figure>`) **alternate** by text flow; big boxes → full-width; mobile (≤768px) → everything full-width. Don't put a left and a right float in the same short paragraph cluster. Text and headings flow-wrap around them until they end (H2/H3 carry no `clear`).

**Cover rule:** every new article gets, without being asked, the full cover set (homepage 1500×1200, OG 1200×630 JPEG ≤ 300 kB (composed across the full width since 2026-12-11: text left from x 70, title on 2–3 lines, motif right; the central-square rule for WhatsApp/Signal was dropped because it made the wide preview on Facebook, X and Bluesky look worse; the „square with ears“ only on explicit `og: 'ucha'`), square, Instagram 4:5, story 9:16) – fonts: IBM Plex Serif Bold only for the headline and the DataTimes.cz logo, everything else IBM Plex Sans; cover tag `ČERVENÁ ČÁST • ZBYTEK` in caps; top-right x ≥ 950, y ≤ 280 empty (rubric badge); the motif fills the cover (maps scaled up), each format is its own layout of the same message, chosen by the motif (no uniform template): text blocks sit in the calm parts around the motif, text may overlap the motif where it stays readable and hides no data; homepage text left from x 180, motif right (canonical: `tools/COVER-EDITOR.md` → *Kompozice podle formátu*, incl. legend rules and the visual check with the OG square crop); logo in the calmer bottom corner (Czech map: bottom-left). Data/graphic covers via `tools/cover-generator.cjs` + `_cover_pipeline/cover.config.cjs`; photo covers via `npm run covers`. The cover must be eye-catching and playful, a sibling of our existing covers (elections: dot map of Czechia with city/district points, series icons) – a bare bar chart or a lone number on an empty background is never the motif; mandatory: DataTimes.cz logo, cover tag (eyebrow), Plex Serif headline, Plex Sans subtitle/legend. If the branch lacks `tools/cover-generator.cjs`, merge `origin/main` first – never improvise covers with PIL/matplotlib/default fonts. Canonical: `tools/COVER-EDITOR.md`, brief `tools/PROMPT-COVER.md`, how to find the motif and keep our visual identity (no photo / photo / sensitive topics, e.g. the dot "sunflower") `tools/COVER-VIZUALNI-IDENTITA.md`; always send the crop contact sheet + homepage + OG to the user as files before publishing. **Cover safeguards (since 2026-10-28):** put the approved cover headline in the article frontmatter as `coverTitulek` (optional `coverPodtitulek`) and leave it out of `cover.config.cjs` – the generator takes it from there and refuses a config with different text. The generator also lays out and checks every format itself (text may overlap the motif when readable; on bright motif parts it adds a soft backing to small text and a glyph shadow to the headline, never a dark block behind the headline; narrower wrapping; logo to the other corner) and writes `<config>.razitko.json` (commit it); `checkArticles.js` (pre-commit and build) then blocks covers that are stale (article title / `coverTitulek` / config changed since rendering), replaced outside the generator, or failed the check. Never bypass it by editing images by hand; canonical: `tools/COVER-EDITOR.md` → *Automatické pojistky*. **Output package:** everything published on the web or social media gets, without being asked, the five covers + an Instagram carousel built from the article's own charts/findings (1080×1350, 5–10 slides) + an animation (MP4 master, GIF derived) when the article shows change over time or between places; canonical: `tools/COVER-VIZUALNI-IDENTITA.md` → *Balík výstupů*. Carousel via `tools/carousel-generator.cjs` + `_cover_pipeline/carousel.config.cjs` (slides drawn by the cover generator, output `social/carousel/` + `caption.txt`). Animations via `tools/animation-generator.cjs` + `_cover_pipeline/animace.config.cjs` (reuses the cover's background/texts/logo, outputs MP4 story/instagram/square + GIF to `social/animace/`). Web animations (`*.gif`, `*.mp4`, `*-animace.webp` in article `images/`) are stored in **Git LFS** (`.gitattributes`); the `scripts/git-hooks/pre-push` hook uploads them, so every machine needs `git-lfs` installed and `core.hooksPath scripts/git-hooks`; never put static covers in LFS (each Cloudflare build re-downloads LFS files and counts against GitHub's monthly LFS bandwidth). Video encoding uses ffmpeg from `tools/media/` (pinned `ffmpeg-static`, SHA256-verified on install, deliberately outside npm workspaces so the Cloudflare deploy never installs it): run `npm install` in `tools/media` once per checkout/worktree; never add ffmpeg to a workspace `package.json` and never install a system ffmpeg without Kateřina's approval. **Cover must match the text (added 28 Oct 2026):** a cover is a claim about the article – generate it only from the final, revised article and check every number, unit, year and group on it against the article text and its `_data_pipeline/` before showing it; whoever changes an article headline or number regenerates the cover first (canonical: `tools/COVER-VIZUALNI-IDENTITA.md` → *2.1*).

**Photos rule:** every photograph in article text is a `<Figure src side alt caption />` (floated, click-to-enlarge lightbox that repeats the caption on a translucent ink-blue strip) – never a bare `![](…)` + italic caption line. The `caption` string supports inline `[link](url)`, `**bold**`, `_italic_`; no straight `"` inside it. Place it at the start of the text-heavy paragraph it belongs to (not before a box/table/chart). Exceptions that stay full-width `![](…)`: charts, maps, tables, document/social-media screenshots, text graphic cards, header banners; a cohesive photo set is a ```` ```fotogalerie ```` block. Canonical: `docs/redakcni-styl/REDAKCNI_MANUAL.md` → *Fotografie a obraz*.

Data for `ScrollyTelling`, `Timeline`, `MotionsStancesTable`, and `RelatedArticles` is loaded server-side in `lib/articles.ts` and injected via `mdxSource.scope`.

**Lessons learned go into the manuals:** whenever a bug or a repeated correction is fixed (covers, cards, typography, articles), write the lesson into the canonical manual for that area (`tools/COVER-EDITOR.md` → *Ponaučení z oprav*, `packages/ui/DESIGN.md`, `docs/redakcni-styl/REDAKCNI_MANUAL.md`) in the same commit, so it is not solved twice. Before fixing a reported visual bug, check those notes first.

### Component Pattern

- `apps/*/components/clanek/ArticleRenderer.tsx` (or `a/` in DJS) – client component that renders the serialised MDX, defines all MDX component mappings and custom renderers for standard HTML elements
- `apps/*/app/clanek/[slug]/page.tsx` – server component that calls `getArticleBySlug()`, generates metadata, and renders `<ArticleRenderer>`
- `apps/*/app/providers/ThemeProvider.tsx` – sets up `MantineProvider` with the app-specific fonts (web: IBM Plex Serif body + IBM Plex Sans headings; DJS: Work Sans) and the full colour token palette

### Key app differences

| | `apps/web` | `apps/datajournalism.studio` |
|-|------------|------------------------------|
| Article path | `/clanek/[slug]` | `/a/[slug]` |
| Articles dir | `app/clanek/_articles/` | `app/a/_articles/` |
| Font | IBM Plex Serif (body) + IBM Plex Sans (headings) | Work Sans (sans-serif) |
| Date locale | `cs-CZ` | `en-US` |
| Matomo siteId | `4` | `5` |
| Base URL env | `NEXT_PUBLIC_BASE_URL` defaults to `https://www.mahdalova-skop.cz` | defaults to `https://www.datajournalism.studio` |

### Publishing (git)

**HARD RULE – push to `main` = publication.** The repo is public and the site has no draft state: every article folder that reaches `main` goes live after the Cloudflare Pages deploy. Commit freely in a working branch/worktree, but push `main` only on an explicit instruction in the current chat („publikuj", „pushni", „nasaď"); before pushing, list the outgoing commits and affected articles/URLs, and make sure `npm run build` passes. Never force-push, reset or rebase published `main` history – fix with a new commit. Unfinished articles stay unpushed in their working branch. "Ukliď po sobě" never means archiving/deleting chats. Canonical: `docs/redakcni-styl/REDAKCNI_MANUAL.md` → *Od úpravy po publikaci: bezpečný postup (git)*.

### `gh` CLI

Run `gh` commands with `GIT_CONFIG_NOSYSTEM=1` prefix (installed via snap):
```bash
GIT_CONFIG_NOSYSTEM=1 gh pr create ...
```
