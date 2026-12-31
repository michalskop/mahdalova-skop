# Design System Reference

Shared design system for **mahdalova-skop** (apps/web) and **datajournalism.studio** (apps/datajournalism.studio).
All shared components live in `packages/ui/src/`. Both apps consume them via `@repo/ui`.

---

## Typography

| App | Body font | Heading font | Weights |
|-----|-----------|--------------|---------|
| `apps/web` | **IBM Plex Serif** | **IBM Plex Sans** | 400, 500, 600, 700 |
| `apps/datajournalism.studio` | Work Sans (sans-serif) | Work Sans | 400, 500, 600, 700 |

Fonts are set globally via `ThemeProvider` in each app (`theme.fontFamily` = body,
`theme.headings.fontFamily` = headings). The webfonts are declared once in
`packages/ui/src/fonts` (self-hosted files, shared by all apps, re-exported from each
`app/fonts.ts`). **Never use `next/font/google`**: Google occasionally returns a URL Next.js
cannot parse and the whole build and deploy fails (December 2026, see the README there). **Do not set `fontFamily` on individual components** – it
inherits automatically. On `apps/web`, body copy is serif and every Mantine
`Title` (all heading levels) is sans-serif.

### DataTimes.org shares the look of DataTimes.cz

`apps/datatimes-org` has English copies of the homepage and article header: `TopVox` → `frontpage/top/TopStories`,
`SectionArt` → `frontpage/section/Section`, `ListaDne` → `frontpage/DayLine`, `SlunecniceKarta` → `frontpage/top/SunflowerCard`,
`ArticleHeroArt` → `article/ArticleHero`. Change the look in both. With fewer than six non-election stories the top block
drops the row of three and the beige column is topped up with election headlines, so a small archive leaves no holes.

### Czech typography (`apps/web`)

Article text is run through `remarkCzechTypography` (a remark plugin, wired in
`lib/articles.ts`) at build time, and the hero title through `fixCzechTypography`
in `ArticleRenderer`. Both live in `packages/ui/src/lib/remark-czech-typography.js`
and insert non-breaking spaces so that **one-letter prepositions/conjunctions**
(`k s v z o u a i` + capitals) never end a line, and **brackets** are never
orphaned at a line edge (`( ` → `(&nbsp;`, ` )` → `&nbsp;)`). Only mdast `text`
nodes are touched — code, raw HTML and URLs are left alone. These are hard
rules: never ship copy with a dangling one-letter word or a lone bracket.
Since 2026-11-14 the plugin also binds a **number to `%`/`‰`** („12,9 %“ wrapped
before „%“ on mobile) and **thousands groups written with plain spaces**
(„1 131 197“ never breaks inside the number; two years side by side stay apart).

**Lesson (2026-11-14, Czech flag in the 1989 × 2026 special):** draw a flag as an
exact shape (inline SVG / SVG data URI: white and red stripes, blue triangle from
the hoist to the centre), never by stacking CSS gradients – two half-height
gradients produced a wrong blue block instead of the wedge.
A tricolour stripe (white–crimson–blue) placed on the light page background needs a thin
ink edge under it, otherwise the white third disappears.

### Article layout (`apps/web`)

Applied to every article via `ArticleRenderer` (both `/clanek/*` and
`/specialy/*`); values live as named constants at the top of
`apps/web/components/clanek/ArticleRenderer.tsx`.

| Element | Value | Notes |
|---------|-------|-------|
| Reading column | `Container maw={800}` (≈736px text) | after The Nerve; blocks under the article (`page.tsx`) also use `maw="800px"` so everything aligns |
| Hero title (H1) | IBM Plex Sans, weight **600**, **responsive** | `2.625rem` (42px) ≥769px, `2rem` (32px) ≤768px — hard breakpoint at 768px, `line-height: 1.1`. Rule: `.article-hero-title` in `apps/web/app/globals.css` |
| Section headings (H2) | IBM Plex Sans, colour `brand.6` (crimson) | **responsive**: 1.625rem (26px) desktop, **1.375rem (22px) ≤768px** |
| Sub-headings (H3) | IBM Plex Sans, colour `brandNavy.9` (ink) | **responsive**: 1.375rem (22px) desktop, **1.125rem (18px) ≤768px** |
| Body copy | IBM Plex Serif, **17px** (`1.0625rem`), weight 400 | `size="lg"` line-height; colour `brandNavy.9` |

**Text colour:** body copy, sub-headings, card titles, excerpts and dates use
`brandNavy.9` (**#101432**, "ink blue") instead of Mantine's off-palette gray /
`dimmed`. Only the crimson H1/H2 keep `brand.6`.

**Article/card titles are sans-serif** (`--mantine-font-family-headings`). Card
titles (`ArticleCard`) are container-responsive (md→lg→xl by card width); H1/H2/H3
use the 768px breakpoint above.

**Oval tag/badge font — always sans-serif.** Every oval tag/badge (the rubric
pill "ANALÝZA"/"KONTEXT", the homepage tag pill, `TagList`, etc.) uses the
sans-serif headings font (`--mantine-font-family-headings`), **never** the serif
body font — on `apps/web` a serif badge looks wrong at pill size. Mantine's
`Badge` defaults to the body font, so this must be set explicitly (e.g.
`.rating` in `ArticleCard.module.css`, `.relatedBadge` in `box.module.css`).
This is a site-wide rule for any new badge.

**Oval tag/badge — vertical centering (`text-box-trim`).** Verzálky (rubriky
"MAPY", "RUSKO", "GAZA", "ŠVÉDSKO"…) nemají dolní dotažnice, takže defaultní
řádkový box je posadí opticky moc vysoko (empiricky −4 px u čistých verzálek,
až −8 px u slov s diakritikou). Řešeno **jedním plošným pravidlem pro celý web**
na `.mantine-Badge-label` (v `apps/web/app/globals.css`, stejné v DJS) — ne
per-komponentu, ať je zdroj pravdy jediný a centrování platí u všech badge:

```css
.mantine-Badge-label {
  text-box-trim: trim-both;          /* seřízne řádkový box… */
  text-box-edge: cap alphabetic;     /* …na výšku samotných verzálek → vycentruje */
  overflow: visible;                 /* háčky/čárky nad verzálkami se ukážou, neořežou */
}
```

Je to **standardní CSS** (CSS Inline Layout 3), ne hack. `overflow: visible` je
nutné, protože Mantine label má `overflow: hidden` a diakritiku přesahující nad
verzálky by jinak ořízl. Pozn.: `text-box-edge: text alphabetic` (plná
accentová výška) posadí slova s diakritikou naopak opticky moc nízko —
nepoužívej. Prohlížeč bez podpory `text-box-trim` spadne zpět na původní
chování.

**Hover-stabilita:** karty (`ArticleCard .card`) se na hover zvětšují
(`transform: scale`). Bez promoce na kompozitní vrstvu prohlížeč překresluje
text mezi klidem a hoverem jinak, takže tag opticky „poskočí". Proto má `.card`
`will-change: transform` (standardní hint), aby bylo vykreslení v obou stavech
konzistentní.

---

### Bleed / vyčuhující prvky (`apps/web`)

Some elements **bleed past the reading column on their outer edge** while the
running text wraps around their inner edge. There is **one shared standard** so
every bleeding element matches — the tokens live in `:root` in
`apps/web/app/globals.css`:

| Token | Value | Meaning |
|-------|-------|---------|
| `--dt-bleed-width` | `48%` | width of the floated element |
| `--dt-bleed-out` | `12%` | how far the outer edge bleeds into the page margin |
| `--dt-bleed-gap` | `1.25rem` | gap between the element and the wrapping text |

**Which elements bleed (side / floated):**
- `<Figure side="right|left">` — floated photo (`figure.module.css`)
- `InfoBox` with `right`/`left` (```` ```infobox warning right ````) — via `box.module.css` `.floatRight/.floatLeft`
- `RelatedArticles position="right|left"` — the floating **„Napsali jsme"** (same `box.module.css` floats)
- `<SupportBanner float="right|left" />` — the compact mid-article donate banner

**Which elements do NOT bleed (full-width, stay in the column):** a plain
full-width `InfoBox` (no `right`/`left`), the end-of-article `<SupportBanner />`,
and the `Doporučujeme` cards block. **Rule of thumb:** only the `right`/`left`
(or `float`) variants bleed; everything else respects the 800px column.

**Side convention (which side floats which way):**
- **SupportBanner → left** (`<SupportBanner float="left" />`). Unlike the other
  bleeding elements it reaches only **half its width** into the text; the outer
  half hangs in the margin (capped so it never crosses the viewport on narrow
  desktops). It also has fixed three-line copy and a set width — see `SupportBanner`.
- **Side InfoBox / „Napsali jsme" → right** (```` ```infobox … right ````, `position="right"`).
- **Photos (`<Figure>`) alternate** left/right as the text flows (author's choice); `center` for tall/portrait.
- **Big boxes → full-width** (no side keyword); on mobile (`≤768px`) everything is full-width.

Keeping support on the left and context boxes on the right means the two never
fight for the same margin. **Don't** put a left and a right float in the *same*
short paragraph cluster — they would pinch the text into a thin middle column;
give each its own text-heavy stretch (≥3–4 paragraphs).

**Flow-around rule:** text *and* headings keep flowing/wrapping around a
bleeding element **until it ends** — no forced gap. This is why H2/H3 must **not**
set `clear` (see `ArticleRenderer`), and `.article-content` is `display: flow-root`
so floats stay contained within the article body (byline above / `Doporučujeme` +
`SupportBanner` below never overlap them).

**Mobile:** at `≤768px` every bleeding element collapses to a normal full-width
block (each component has its own `@media (max-width: 768px)` reset).

**Changing the look:** edit the three tokens in `globals.css` once — Figure,
InfoBox floats, „Napsali jsme" and the floating SupportBanner all update together.

---

## Color Tokens

**This is the BINDING DataTimes palette (závazná paleta).** Every color used anywhere — apps, specials, editorial tools, manuals — must be an exact value from a scale below. Never derive, tint, or invent an intermediate shade; pick the nearest existing index instead. All scales are Mantine custom color scales (10 shades, index 0–9); the **main shade** is index `[6]` unless noted. Access via `theme.colors.colorName[index]` or `c="colorName.6"`. Defined in `apps/web/app/providers/ThemeProvider.tsx` and mirrored in `apps/datajournalism.studio/app/providers/ThemeProvider.tsx`.

### Full palette

**Card 1 — "White, yellow, orange and red"**

| Token | 0 | 1 | 2 | 3 | 4 | 5 | 6 (main) | 7 | 8 | 9 |
|-------|---|---|---|---|---|---|----------|---|---|---|
| `background` | `#ffffff` | `#fdfbf7` | `#f8f6f0` | `#f3f1e9` | `#eeeae2` | `#e9e9dd` | `#e8e8dc` | `#d4d4c8` | `#c8c8bc` | `#bcbcb0` |
| `brandYellow` | `#fffdf0` | `#fff7d9` | `#fff0b3` | `#ffe680` | `#ffdc33` | `#ffd519` | `#ffcf02` | `#efb704` | `#bd9103` | `#a47d03` |
| `brandOrange` | `#fff3e8` | `#ffe0c7` | `#ffc89f` | `#fda668` | `#ff934d` | `#ff7f2a` | `#f76800` | `#cc5f00` | `#994800` | `#663200` |
| `brandCoralRed` | `#fff0ed` | `#ffcec6` | `#ffa99c` | `#ff7e6e` | `#ff5c4a` | `#ff3f30` | `#e8412c` | `#c93020` | `#a32318` | `#7d1810` |
| `brand` | `#fff4f6` | `#ffb3c0` | `#ff8099` | `#ff4970` | `#ff1a4a` | `#f01745` | `#de1743` | `#c5143c` | `#a81134` | `#8b0e2b` |
| `brandDeepRed` | `#fbe8eb` | `#f5c4c9` | `#efa0af` | `#e87c91` | `#d85a74` | `#bb3a5d` | `#a03250` | `#812840` | `#621d30` | `#431320` |
| `brandAmethyst` | `#faf5fc` | `#f3eaf8` | `#e0c8ee` | `#c49ad8` | `#b57ac8` | `#b262c0` | `#9f319e` | `#6e227d` | `#522a7a` | `#351040` |

**Card 2 — "Blue, green and brown"**

| Token | 0 | 1 | 2 | 3 | 4 | 5 | 6 (main) | 7 | 8 | 9 |
|-------|---|---|---|---|---|---|----------|---|---|---|
| `brandRoyalBlue` | `#e9ebfa` | `#c9d0f5` | `#a9b5f0` | `#899aeb` | `#697fe6` | `#5e66d5` | `#4a51ab` | `#383d82` | `#272a59` | `#161730` |
| `brandNavy` | `#e9ecf4` | `#d2d8e9` | `#bcc4df` | `#a6b0d4` | `#8f9dc9` | `#7889be` | `#6267a3` | `#4c4f8e` | `#2f325c` | `#101432` |
| `brandTeal` | `#e5fdfc` | `#b8eff6` | `#8cdfef` | `#5fcce6` | `#33b9d9` | `#1a9fbd` | `#0e839e` | `#06677d` | `#044d5e` | `#023440` |
| `brandEmeraldMint` | `#e8f9f4` | `#c2f0e4` | `#9be8d4` | `#75dfc4` | `#4fd6b4` | `#12b886` | `#0e926a` | `#0b6b4e` | `#084533` | `#042319` |
| `brandForestGreen` | `#eaf7d6` | `#cbeab1` | `#acde8b` | `#8dd265` | `#6ec53f` | `#639e0a` | `#507e08` | `#3d5f06` | `#2a3f04` | `#172002` |
| `brandChocolate` | `#f5f0eb` | `#e6d5c3` | `#d4b89e` | `#c19a78` | `#a87d58` | `#8b6240` | `#6e4a2c` | `#53361e` | `#3b2414` | `#24150b` |

> The purple/**Amethyst** scale (`brandAmethyst`, main `#9f319e`, bright accent `#b262c0`) is the palette's answer whenever an "amethyst" or purple accent is requested — never introduce a new purple.

### Component usage notes

### `brand` – Primary crimson red

| Index | Hex | Use |
|-------|-----|-----|
| [0] | `#fff4f6` | InfoBox 'error' background |
| [6] | `#de1743` | **Default** – links, headings, tag badges, Arrow, section titles, InfoBox 'error' border |
| [7] | `#c5143c` | Hover state for brand links |
| [8] | `#a81134` | Active/visited state for brand links |

```tsx
// Examples
c="brand.6"
gradient={{ from: theme.colors.brand[3], to: theme.colors.brand[8] }}  // article card badge
color={theme.colors.brand[6]}  // Arrow SVG
```

### `background` – Warm off-white page scale

| Index | Hex | Use |
|-------|-----|-----|
| [0] | `#ffffff` | Text colour on dark/coloured backgrounds |
| [1] | `#fdfbf7` | Default page background, Paper/card background |
| [2] | `#f8f6f0` | Table headers, blockquote (Citation) background |

```tsx
// Examples
bg="background.2"   // table header, Citation
c="background.0"    // white text on coloured section header
```

### `brandNavy` – Navy purple

| Index | Hex | Use |
|-------|-----|-----|
| [6] | `#6267a3` | InfoBox 'info' border |

### `brandTeal` – Teal green

| Index | Hex | Use |
|-------|-----|-----|
| [0] | `#e5f9fc` | InfoBox 'success' background |
| [6] | `#0f6c78` | InfoBox 'success' border, SubscribeHH button (`color="teal"`) |

### `brandOrange` – Orange

| Index | Hex | Use |
|-------|-----|-----|
| [0] | `#fff4eb` | InfoBox 'warning' background |
| [6] | `#f76800` | InfoBox 'warning' border |

### `brandRoyalBlue` – Deep blue

| Index | Hex | Use |
|-------|-----|-----|
| [6] | `#4a51ab` | Main shade |
| [8] | `#272a59` | TestimonialCard background (`bg="brandRoyalBlue.8"`) |

### Accent colors (decorative)

| Token | Main [6] | Notes |
|-------|----------|-------|
| `brandYellow` | `#ffcf02` | Highlights |
| `brandForestGreen` | `#639e0a` | Nature/environment topics |
| `brandEmeraldMint` | `#12b886` | Available for success states |
| `brandDeepRed` | `#a03250` | Darker crimson / rose variant |
| `brandAmethyst` | `#9f319e` | Purple accent; bright `#b262c0` [5] (e.g. DPBP hub). Use for "amethyst" accents. |
| `brandCoralRed` | `#e8412c` | Warm coral red |
| `brandChocolate` | `#6e4a2c` | Brown |

### Gender colors in charts (ženy × muži)

Binding rule since 2026-09-24. **Never use pink/red + blue for women × men.** That pairing carries the
"fragile girl / strong boy" stereotype. Newsrooms also assign it inconsistently, so readers can misread a
chart, especially one about inequality (see Lisa Charlotte Muth,
[An alternative to pink & blue](https://www.datawrapper.de/blog/gendercolor), Datawrapper 2018).

| Role | Token | Hex | On dark backgrounds (labels) |
|------|-------|-----|------------------------------|
| Women / mothers | `brandOrange.6` | `#f76800` | `brandOrange.4` `#ff934d` |
| Men / fathers | `brandTeal.7` | `#06677d` | `brandTeal.4` `#33b9d9` (bars may use `.6` `#0e839e`) |

- Warm × cool, distinguishable with colour-vision deficiencies, no stereotype.
- Don't use `brand` (crimson), `brandDeepRed`, `brandCoralRed`, `brandRoyalBlue` or `brandNavy` for either gender.
  Crimson stays the **highlight accent** (Česko, key number). In a gender chart, emphasise the highlighted row
  with neutral dark `#333333` (a line, bold labels), not crimson.
- Name the colours in the chart title with pills (`{matkami|#f76800} a {otci|#06677d}`) instead of a legend.
- Non-gender comparisons (Česko × EU) are unaffected: Česko = crimson, the comparison = neutral grey `background.9` `#bcbcb0`.
- First used in `analyza-2026-09-23-sladovani-prace-a-rodiny` (matky × otcové chart and cover).

---

## Spacing & Sizing

Mantine's default spacing scale is used throughout. Common values:

| Prop value | Approx px | Use |
|------------|-----------|-----|
| `xs` | 10px | Small gaps, badge top offset |
| `sm` | 12px | – |
| `md` | 16px | Standard padding, paragraph margins |
| `lg` | 20px | Section gaps |
| `xl` | 24px | Heading top margin |

Container sizes: article content is capped at `maw={800}` (see Article layout
above); `size="lg"` for article grids.

---

## RelatedArticles („Doporučujeme" / „Napsali jsme")

**Heading is always `🔻🔻🔻`** (since 2026-09-23 – replaces the old „Doporučujeme"
and „Napsali jsme" labels, which are kept below only as role names). It is the
default Czech heading, so `heading` can be omitted; when written explicitly, use
`heading="🔻🔻🔻"`, never the old texts.

Two roles from one component:
- **Bottom cards block = „Doporučujeme"** (the `cards` preset).
  Every article ends with `<RelatedArticles slugs={[…]} heading="🔻🔻🔻" />`.
  **Always full rows, never a gap** (since 2026-10-14): the block shows at least
  6 cards and always a multiple of three (3 columns on desktop, 1 on mobile).
  The web app's `ArticleRenderer` pads any `slugs` list to that size with the
  most related articles (most shared tags, then newest – pool ranked in
  `apps/web/lib/articles.ts`); when nothing is closely related, a looser link by
  topic, rubric or region is fine – an empty slot is not.
- **Floating side box = „Napsali jsme"** (`preset="sidebar" position="right" heading="🔻🔻🔻"`).
  Placed mid-article; it **bleeds** out of the column like `<Figure>` (see
  *Bleed / vyčuhující prvky*).

The `cards` preset renders as a **framed section**: a cream `background.2`
(`#f8f6f0`) container with `p="lg"` that underlays the cards. Each card is the
lighter layer — `background.0` (white `#ffffff`) under the text/excerpt below
the cover image. The heading keeps `brand.6` (crimson) — **no underline**. The
`sidebar` preset (the side "Napsali jsme" / "Více k tématu") is frameless but its
card sits on a **slightly beige** `background.1` with rounded corners, so it
reads as one card floated beside the text. Card background is chosen by
`cardBackground` → `cardBgValue()` in `RelatedArticles.tsx`.

**Card behaviour:** the whole card is a single link to the article (stretched
link from the title) with a subtle hover zoom (`scale(1.02)`). Cover thumbnails
use the same **5:4** ratio and the **same fit logic** as the homepage
`ArticleCard` — the shared `fitFor()` in `lib/coverFit.ts` shows the whole image
with a `coverBg` colour band (`contain`) instead of a crop that would cut text
out of the cover. This holds for both the top image (`cards`) and the horizontal
side thumbnail (`sidebar`).

**Tag chip under the cover, nothing on it** (Kateřina 2026-12-31, replaces the
oval rubric pill on the cover). Between the cover and the title there is one row:
the main tag as an outlined chip (links to its tag page) and the date – the same
chip as on the homepage cards (`CardArt`). Czech cards take the first tag,
English ones the first tag other than "elections". **No author line** in these
boxes; author names render in the `list` preset only.

**Order: newest first**, in the bottom block and in the side box, on every site.
Shared tags (or the `slugs` list) only decide which articles are picked; the
order in `slugs` does not matter.

---

## Component Catalog

All imports from `@repo/ui/components/ComponentName`.

### `Arrow`
Decorative SVG arrow used in section headers next to short titles.

```tsx
import { Arrow } from '@repo/ui/components/Arrow';

<Arrow size={80} color={theme.colors.background[0]} />
```

Props: `size` (px, controls width; height = size/3), `color` (hex), any SVG prop.
**Rule:** Only show next to section titles ≤ 14 characters (`sectionTitle.length <= 14`).

---

### `Flag`
Country flag rendered as an SVG image. Shared by `apps/web` and `apps/datajournalism.studio`.

**Why an image, not an emoji:** Windows (and Chrome on Windows) does **not** render
emoji flags – the "regional indicator" characters fall back to the bare country code
(e.g. `🇩🇪` shows as `DE`). Any flag shown to readers must therefore use this component,
never an emoji. (This is also stated as an editorial standard in the redakční manuál,
section *Fotografie a obraz*.)

**Automatic conversion in articles:** you do **not** need to write `<Flag>` by hand in
article Markdown. Authors may type the plain emoji (`🇩🇪`, `🇪🇺`, …) anywhere in the body –
headings, tables, lists, running text – and the `remarkFlagPlugin`
(`apps/*/lib/remark-flag-plugin.js`) rewrites it to `<Flag>` at build time. The same happens
for scrollytelling HTML via `replaceFlagEmojiInHtml` (`@repo/ui/lib/flag-emoji`). Use the
component directly only when you need a non-default `size` or `shape`.

```tsx
import { Flag } from '@repo/ui/components/Flag';

<Flag code="de" />                           // clean rectangle (4:3), height 20 px
<Flag code="cz" size={16} />                 // rectangle, height 16 px
<Flag code="cz" shape="circle" size={18} />  // circle – EXCEPTIONAL, ad-hoc only
```

Props: `code` (ISO 3166-1 alpha-2, case-insensitive), `size` (px height, width follows 4:3;
for `circle` width = height; default `20`), `shape` (`'rectangle' | 'circle'`, default
`'rectangle'`), `basePath` (default `'/flags'`), any `<img>` prop.

**Look:** a clean rectangle at the flag's natural 4:3 proportions – **no** border, shadow,
background or rounding. The circular crop (`shape="circle"`) is reserved for exceptional,
case-by-case use, not a default.

**Flag galleries (SVG):** rectangles served from `public/flags/rectangle/` (source:
[flag-icons](https://github.com/lipis/flag-icons) `4x3`, MIT, file name = ISO code); circles
from `public/flags/circle/`. Canonical copy lives in `apps/web/public/flags/`; the same folder
is mirrored into `apps/datajournalism.studio/public/flags/` so `<Flag>` never 404s. Keep both
apps in sync. (The older square set in `public/flags/square/` is deprecated and no longer used.)

---

### `ArticleCard`
Card linking to an article. Used inside `ArticlesGrid`.

```tsx
import { ArticleCard } from '@repo/ui/components/ArticleCard';

<ArticleCard
  title="..."
  excerpt="..."
  date="2025-01-01"
  author="..."
  slug="my-article-slug"
  coverImage="/path/to/image.jpg"  // or null
  tags={['tag1', 'tag2']}
  articleBasePath="/clanek"   // default; use "/a" for DJS
  locale="cs-CZ"              // default; use "en-US" for DJS
/>
```

**Cards in a row share one bottom edge (rule since 2026-10-26, reader feedback).**
In a grid row (homepage trios, listings) cards with a shorter title/excerpt used to
end higher, so the bottom borders and the date/author footers zig-zagged. `.card`
has `height: 100%` (fills its grid cell) and the excerpt (`.excerpt`) has
`flex-grow: 1`, so the spare space sits under the excerpt and the footer stays on
the bottom edge. Don't remove either, and don't wrap `ArticleCard` in an extra
element whose height is not stretched by the grid (the `height: 100%` then resolves
to auto). Mobile tiles (`flow-root`) and hero side cards (CSS grid) ignore
`flex-grow`, so they are unaffected.

**No social links in the card (2026-10-25).** The card shows only the cover, rubric badge,
title, excerpt, date and author. Frontmatter `instagramImage` / `squareImage` are part of the
cover set (record of the 5 formats), never rendered in the card – an „Instagram ↗“ link that
appeared once every article got the full cover set was removed on Kateřina's request. The
first removal sat unmerged in a side branch for a day while readers still saw the link –
a fix is done only once it is in `main` and deployed.

**Homepage hero lead – no empty gaps (`apps/web`, rule since 2026-10-05).** The big
left card in `FeaturedHero` (Volby / Výběr bands) must never show white space
between the excerpt and the date/author footer. Its text = frontmatter `excerpt`
**+ continuation from the article body** (`leadText`, built server-side by
`withLeadText()` in `apps/web/components/common/getArticles.ts`: the first plain
paragraphs of `index.md`, skipping headings, components, boxes, tables, lists and
code fences, ~1600 chars). `useEqualColumns` in `FeaturedHero.tsx` then clamps that
text to as many whole lines (max 40) as fit the height of the right column, ending
with "…". Only the lead gets `leadText` (payload). Editorial consequence: the first
paragraphs after the excerpt are visible on the homepage, so they must read well as
a continuation of the excerpt.

**Hero side cards never crop a 5:4 cover (rule since 2026-10-14).** The three
compact cards right of the lead keep the thumbnail at 5:4, but a long title (4–5
lines) stretches the card and the thumbnail used to be center-cropped – the cover
headline got cut ("…lo zůstal doma"). `useSideCoverLetterbox` in `FeaturedHero.tsx`
marks native 5:4 covers (`data-letterbox`) and the CSS shows the whole image
(`object-fit: contain`) on a blurred copy of itself. Don't "fix" such a case by
redrawing the cover or shortening the title; images of other ratios still follow
`coverFit` in `ArticleCard`.

---

### `ArticlesGrid`
Responsive 3-column grid of `ArticleCard`s.

```tsx
import { ArticlesGrid } from '@repo/ui/components/ArticlesGrid';

<ArticlesGrid
  articles={articles}
  articleBasePath="/clanek"   // passed down to ArticleCard
  locale="cs-CZ"
/>
```

---

### `ArticlesSection`
Full-width coloured section with a title on the left and an `ArticlesGrid` on the right.

```tsx
import { ArticlesSection } from '@repo/ui/components/ArticlesSection';

<ArticlesSection
  sectionTitle="Analýzy"
  sectionLink="/analyzy"
  articles={articles}
  themeColor="brand.6"        // any Mantine color string or hex
  articleBasePath="/clanek"
  locale="cs-CZ"
/>
```

Arrow appears automatically next to titles ≤ 14 chars.

---

### `KeyNumbers`
Displays key statistics in a responsive grid with large numeric values and descriptions. Supports inline data or JSON file loading.

```tsx
import { KeyNumbers } from '@repo/ui/components/KeyNumbers';
import type { KeyNumberItem } from '@repo/ui/components/KeyNumbers';

// Inline data
const stats: KeyNumberItem[] = [
  {
    value: '1,28',
    title: 'Česká plodnost 2025',
    description: 'Odhad zazněl 27. 4. 2026 na kulatém stole.',
  },
  {
    value: '+0,8',
    title: 'Babišův cíl',
    description: 'Nárůst z 1,28 na 2,10 dítěte na ženu.',
    color: '#f76800',  // Custom hex color
  },
  {
    value: '+0,47',
    title: 'Historický rekord',
    description: 'Největší nárůst zaznamenaný za 10 let.',
    color: 'brandTeal',  // Palette color
  },
];

<KeyNumbers label="Klíčová čísla" numbers={stats} />

// Or load from YAML file (server-side, like Timeline)
<KeyNumbers yamlFile="stats.yaml" />
```

Props: `label` (section title, default: "Klíčová čísla"), `numbers` (array of `KeyNumberItem`), `yamlFile` (filename relative to article directory, loaded server-side like Timeline), `align` (alignment for single items: 'left', 'center', 'right', default: 'left', desktop only).

Each `KeyNumberItem` has: `value` (string), `title` (string), `description` (string), `color?` (palette name, hex, or rgba), `link?` (`{ href, text }` – a link under the description, e.g. `text: "Psali jsme: …"` to the article where we analysed the number).

**When to use it (Kateřina, 29. 10. 2026 – box review of all articles):** a card belongs in the box only when the number says something on its own – it is compared (share, multiple, vs. another country/year/group) or explains the story. A bare total the reader can't judge („81,9 mld. Kč“, „190 174 kandidátů“, „16. řádné volby“) is not a key number: give it a comparison (e.g. „1,9× dražší je správa nejmenších obcí“) or move the facts into an ```` ```infobox info ```` „**Ve zkratce**“ with 2–3 bullet sentences. Election/prediction boxes with just the result numbers (Brazil, Israel, Serbia, Sweden) were removed – the prediction is told by charts. Card rules:
- the title continues the number as one phrase, so it starts **lowercase** („6 254 / obcí v Česku“, „161 / pachatelů šlo do vězení“); capital only when it doesn't read as a phrase („52,9 % / Objasněnost znásilnění“) or for proper nouns („Čechů“);
- the description says why the number is what it is (one short sentence of explanation, e.g. why clearance is only half), not just its source;
- a rough own estimate is allowed when the article explains it, labelled „hrubý odhad / přepočet, ne statistika“;
- YAML: put any description containing „: “ in quotes (an unquoted colon broke the page; `checkArticles.js` now parses every `yamlFile`);
- titles and descriptions get Czech typography in the component (one-letter prepositions, NBSP in thousands).

**Colors:** Use theme names (`brand`, `brandTeal`, `brandOrange`, `brandNavy`, `brandYellow`, `brandForestGreen`, `brandEmeraldMint`, `brandDeepRed`, `brandRoyalBlue`, `background`), shade notation (`brand[9]`, `brandTeal[3]`), or custom codes (`#ff6b35`, `rgba(26,111,168,0.8)`).

Responsive: 3 columns on desktop, 1 column on mobile (≤768px).

---

### `InfoBox`
Informational box with a left border accent and a light background. All fence names (`box`, `mediabox`, `infobox`) map to this component; `box` is a legacy alias.

```tsx
import { InfoBox } from '@repo/ui/components/InfoBox';

<InfoBox type="warning" float="right">
  Content here...
</InfoBox>
```

| `type` | Border | Background | Use for |
|--------|--------|------------|---------|
| `default` *(default)* | `background[6]` #e8e8dc | `background[2]` #f8f6f0 | General callouts, key facts |
| `info` | `brandNavy[6]` #6267a3 | #f0f1f8 | Context, notes |
| `warning` | `brandOrange[6]` #f76800 | #fff4eb | Caveats, limitations |
| `success` | `brandTeal[6]` #0f6c78 | #e5f9fc | Positive findings |
| `error` | `brand[6]` #de1743 | #fff4f6 | Corrections, important warnings |

**In markdown articles** – use code fences:
````md
```box
Key fact using the default neutral style.
```

```infobox warning right
This is a floated warning box.
```

```infobox success
This is a full-width success box.
```
````

**Full-width vs. side (bleeding):** add `right` or `left` to make the box a
**floated side box that bleeds** out of the reading column (like `<Figure>`; see
*Bleed / vyčuhující prvky*) with the text wrapping around it. **Without** `right`/
`left` the box is **full-width** and respects the column. Same distinction, one
keyword.

**"Read more" – fold content with `<!-- more -->`:**
````md
```infobox
This paragraph is always visible.

<!-- more -->

This paragraph is hidden until the reader taps "Číst více".
```
````

**Padding, spacing & titles are central — never tweak a single box.** The look is
set once for every InfoBox: compact padding (`py`/`my` on the `Paper` in
`InfoBox.tsx`) plus the `.dt-infobox` rules in `apps/web/app/globals.css`, which
give a **uniform internal rhythm** and make the box **hug its content** (no extra
space at the top or bottom, at any nesting depth — even a `<div>` MDX wraps inside
the last list item). **Titles are unified** regardless of the markdown level used
(`###` vs `####`): one modest size, **bold**, dark `#242424`, and a title that is a
link is **not** crimson. So authors just write ` ```infobox … ` and the sizing is
consistent — don't add per-box padding/margins.

Props: `type`, `float`, `readMoreAt` (set by the remark plugin – do not set manually), `readMoreLabel`, `readLessLabel`.

---

### `FlourishEmbed`
Embeds a Flourish data visualisation.

```tsx
import { FlourishEmbed } from '@repo/ui/components/FlourishEmbed';

<FlourishEmbed dataSrc="visualisation/1234567" />
```

**In markdown articles** – paste the Flourish embed div directly; `remarkFlourishPlugin` converts it automatically:
```html
<div class="flourish-embed flourish-chart" data-src="visualisation/1234567"></div>
```

---

### `ScrollyTelling`
Scroll-driven storytelling: sticky visual (image or iframe) on the right, scrolling text steps on the left.

```tsx
import ScrollyTelling from '@repo/ui/components/ScrollyTelling';

<ScrollyTelling
  steps={scrollyContent.steps}
  defaultContent={scrollyContent.defaultContent}
  textAlignment="left"         // 'left' | 'right'
  slug="article-slug"
  articleBasePath="/clanek/_articles"  // default; use "/a/_articles" for DJS
/>
```

Data comes from a `scrollytelling.yaml` file next to the article's `index.md`. Loaded automatically by `articles.ts`.

**Mapa přes celou šířku (desktop):** `layout="overlay" width="full"` roztáhne grafiku přes celé okno a textové karty jedou přes její levou část. Krok pak dostane vedle `src` (čtverec pro mobil) i `srcDesktop` se širokou verzí obrázku (cca 2400×1400, motiv vpravo, vlevo klidná plocha pod karty). Vzor: `kontext-2026-12-24-jak-se-slavi-vanoce` (`_data_pipeline/mapa/render.cjs`, `SIROKA=1`).

**Animace, která se spustí při každém zobrazení kroku:** krok může mít `overlay` (a `overlayDesktop`) = průhledné SVG stejné velikosti nad obrázkem s CSS animací (např. ručičky hodin). Komponenta ho při každé aktivaci kroku načte s novým `?a=N`, takže animace běží znovu; CSS animace uvnitř obyčejného obrázku by doběhla už při přednačtení. Galerie: ```` ```fotogalerie 6 "Nadpis" ```` dá vlastní nadpis místo „Galerie · N fotek“.

---

### `PredPo` – posuvník před a po (`apps/web`)

Dva snímky téhož místa přes sebe, čtenář posouvá svislou čáru zprava doleva a zpět. **Na srovnávací dvojice (satelitní snímky, před a po) vždy `PredPo`, ne `ScrollyTelling`** (Kateřina 20. 12. 2026: scroll srovnávání nepomáhá). Vzor: článek `analyza-2026-09-29-mapy-ukazuji-jak-se-promenila-gaza`.

```mdx
<PredPo kicker="1 / 9" title="Místo" predDatum="květen 2024" poDatum="únor 2026" pomer="757/1049" pred="images/a.webp" po="images/b.webp" predAlt="…" poAlt="…">

**Květen 2024.** Popisek staršího snímku.

**Únor 2026.** Popisek novějšího snímku.

</PredPo>
```

- Snímky musí být zarovnané a stejně velké, `pomer` = jejich šířka/výška v pixelech.
- Starší snímek (`pred`) nesmí mít datum vypálené ve fotce, ukazuje ho jen štítek vlevo nahoře (Kateřina 20. 12. 2026). U novějšího vynechat `poDatum`, když je datum ve fotce vpravo nahoře.
- Popisky: první odstavec vlevo, ostatní vpravo; na mobilu pod sebou.

### PulnocGlobus (nový rok po planetě)

`<PulnocGlobus />` – tečkovaný glóbus (`apps/web/components/charts/PulnocGlobus.tsx`), který se rozsvěcuje podle úředního času a čárkovaným poledníkem ukazuje sluneční půlnoc. Od první do poslední půlnoci běží živě, jinak začíná českou půlnocí. Přes tečky vedou hranice států ze `svet.json` (stejné jako u GlobusScrolly; bez nich se v glóbu nedalo vyznat, Kateřina 31. 12. 2026), tlačítky + a − jde přiblížit. Nahoře v panelu jsou vysvětlené pojmy úřední a sluneční půlnoc. Pozor: ve vloženém `<style>` nepoužívat selektor `>`, server ho zapíše jako `&gt;` a styl při načtení neplatí. Data `tecky.json`, `lide.json` a `svet.json` leží přímo ve složce článku (podsložku `data/` web veřejně nekopíruje). Vzor: `kontext-2026-12-31-novy-rok-obiha-zemi`; pro další rok přepočítat pásma z aktuální databáze IANA a změnit datum v komponentě.

### GlobusScrolly (rolovací glóbus)

`<GlobusScrolly dataFile="svet.json" />` – karty s textem jedou přes živě kreslený glóbus (`apps/web/components/charts/GlobusScrolly.tsx`). Otáčení a přiblížení je navázané na posun stránky, takže čtenář vidí, odkud kam se mapa přesouvá, a při rolování zpět se vrací. Glóbus jde chytit a pootočit, na mobilu vodorovným tahem; další rolování ho samo vrátí. Texty a země jsou v `scrollytelling.yaml` (`zeme`, `steps[].ted`), hranice v topojsonu ve složce článku. Vzor: `analyza-2026-12-28-trump-a-jeho-agrese`. Použít, když příběh putuje mezi zeměmi; pro sérii hotových obrázků zůstává `ScrollyTelling`.

### `RouteTimeline` – vlnovka (`apps/web`)
The wavy alternative to `Timeline` and the base for its modernisation. Cards alternate left / right; a thin scroll-drawn line (`ScrollRoute`) winds freely between them through a donut-logo stop beside each card's title. Live on `/o-nas`, `/podporte-nas`, `/specialy/kviff` (historie) and in articles and profiles.

Files: `apps/web/components/common/RouteTimeline/` – `RouteTimeline.tsx` (layout + line + stops), `SpinningLogo.tsx` (donut stop), `RouteTimelineFromYaml.tsx` (article adapter); the line itself is `components/common/ScrollRoute/` (`windingRoute.ts` = its shape).

```md
<!-- In an article – same YAML as <Timeline> (date, title, summary/description, thumb, link/linkText) -->
<RouteTimeline yamlFile="timeline.yaml" />
<!-- Optional colour theme in the YAML root: `theme: trikolora` – Czech tricolour from the palette
     (brandRoyalBlue.7 line, brand.6 frame, white cards); for statesman / state-history topics.
     Optional shape of the line in the YAML root: `winding: { seed: 3, amplitude: 1.4, wavelength: 0.8 }` -->
```

```tsx
// In a page – any card content (put the title in an <h3>: the stop sits level with it)
import RouteTimeline from '@/components/common/RouteTimeline/RouteTimeline';

<RouteTimeline
  items={[{ id: '1994', side: 'left', content: <><h3>…</h3><p>…</p></> }, …]}
  className={styles.timeline}   // theme via custom properties, see below
  endSelector="[data-route-end]" // optional: run into a logo elsewhere on the page (/o-nas)
  tail="node"                    // own end donut (default) | "fade"
  winding={{ seed: 3 }}          // optional: shape of the line, see below
/>
```

**The line (approved by Kateřina 2026-12-17, replaces the thick regular wave):** 2 px, no track under it, a few soft waves, no two alike. Thickness and tempo are fixed defaults; only the winding is tuned per topic – it may be part of the story. `seed` = another line of the same character, `amplitude` = width of the waves, `wavelength` = their spacing (1 = default). Lessons from the drafts: tight zigzags and loops are too much, and the line must not move „like mercury" – its tempo equals the hover turn of the donut (1.6 s, soft start, soft stop, no overshoot).

Behaviour (keep it when extending):
- **Every stop turns 360° once when the line arrives and on every mouse hover** (turns add up, never spin back); so does the end donut. Use `SpinningLogo` (`lit`, `spinSignal`) for any other spinning donut.
- **Cards lighting up is a choice per use, off by default** (`lightUpCards`, YAML `lightUpCards: true`): unreached card content waits dimmed and grey and lights up with its logo. Kateřina 2026-12-18: suits the KVIFF special, not /o-nas – ask each time.
- **What is lit stays lit for the visit** (logos and cards, also when scrolling back up); a reload starts again from grey.
- **Line as a bookmark is a choice per use, off by default** (`holdLine`, YAML `holdLine: true`; on for KVIFF): until the reader reaches the end once, the line never draws back – it marks where they got to. After the end it follows the scroll again; logos and cards stay lit.
- Stops are grey until the line reaches their rim; a reached card gets the gold frame.
- The line is built in real px from measured cards (never a stretched SVG / `preserveAspectRatio="none"` – that desynchronises the drawn length), every segment enters a stop vertically. Beside a card the line stays in the free half and changes sides through the gap between cards, so it does not disappear behind them – keep `gap` ≥ 72 px.
- Stop x defaults: left card → 0.7, right card → 0.3 of the width (mobile: to the card's edge); override per item with `x` / `xMobile` when the cards are narrower.
- Theming (set on `className`, read with fallbacks): `--route-timeline-bg` (must equal the background under the timeline – the stop discs hide the line), `--route-timeline-frame`, `--route-timeline-title`, `--route-timeline-accent`, `--route-timeline-card-width`, `--scroll-route-ink`, `--scroll-route-width`. Card typography uses `:where()` so consumer classes always win.

When to use: narrative timelines up to ~12 stops with a paragraph each. Dense, filterable overviews (calendars, dozens of events) stay on the classic `Timeline` until it is modernised on top of this component.

---

### `TagList`
Renders article tags as clickable badge links to `/tag/[normalizedTag]`.

```tsx
import { TagList } from '@repo/ui/components/TagList';

<TagList tags={['Data', 'Volby']} size="sm" />
```

**Centred in the 800px article column (2026-10-31).** The list sits in
`Container maw={800}` and the badges are centred (`justify="center"`). The old
default `Container` (960 px) was wider than the reading column, so under an
article the tags started left of the text and of the „Sledujte DataTimes" bar
below them (at the page edge on narrower windows). Keep it in the same column
as the elements around it.

---

### `MatomoAnalytics`
Drop into app layout. `siteId` is app-specific (set in each app's wrapper).

```tsx
// In apps/web – already wrapped, just use:
import { MatomoAnalytics } from '@/components/common/MatomoAnalytics';
<MatomoAnalytics />

// If using the shared package directly:
import { MatomoAnalytics } from '@repo/ui/components/MatomoAnalytics';
<MatomoAnalytics siteId="4" />   // web=4, DJS=5
```

---

### `ThemeSwitcher`
Light/dark mode toggle button. Place in app header.

```tsx
import { ThemeSwitcher } from '@repo/ui/components/ThemeSwitcher';
<ThemeSwitcher />
```

---

### `RawHtmlEmbed`
Renders a raw HTML string (from `htmlInclude` frontmatter field) with scripts re-executed.

```tsx
import RawHtmlEmbed from '@repo/ui/components/RawHtmlEmbed';
<RawHtmlEmbed html={htmlContent} assetBasePath={`/clanek/_articles/${slug}`} />
```

**Velká samostatná interaktivní mapa v článku (iframe přes `<HtmlEmbed>`).** Hotovou stránku s vlastními styly
a daty (např. mapa obcí, 1,5 MB) nevkládej inline – přepsala by styly webu a nafoukla HTML článku. Dej ji do
`images/<název>.html` (copyImages ji zkopíruje do `public/`) a v článku `<HtmlEmbed file="mapa-embed.html" />`
s malým obalem: `<iframe>` + posluchač `message`, který nastaví výšku. Vzor:
`apps/web/app/clanek/_articles/volby-cr-2026-10-16-ucast-2022-2026/` (`mapa-embed.html`, `_data_pipeline/sablona.html`).
*Ponaučení (16. 10. 2026):* (1) bez `loading="lazy"` – iframe vložený přes RawHtmlEmbed se líně nenačetl;
(2) výšku měř z obalu obsahu (`.wrap.getBoundingClientRect().height`), ne z `documentElement.scrollHeight`
(ten je vždy aspoň tak vysoký jako iframe, takže se nikdy nezmenší) a posílej ji i při `load`/`resize`/`toggle`,
ne jen z ResizeObserveru; (3) web je jen světlý – v embedu žádný `prefers-color-scheme: dark`, pozadí průhledné;
(4) zoom mapy jen Ctrl + kolečko / dva prsty (`d3.zoom().filter`, `touch-action: pan-y`), jinak mapa „ukradne“
rolování stránky.

---

### `PhotoGallery`
Fotogalerie ve stylu super.cz: náhledová mřížka stejně velkých dlaždic vložená přímo do textu,
která se po kliknutí na kteroukoli fotku **rozbalí na místě** do svislého sloupce velkých fotek.
Náhledy se ořezávají do čtverce (`object-fit: cover`); zvětšené fotky jsou vidět celé, s červeným
popiskem (`brand.6`) pod fotkou a počítadlem `n / N` v rohu. Responzivní (mobil 3 sloupce, desktop 4).

**V markdown článcích** – použij code fence `fotogalerie`, jeden obrázek na řádek
(`- soubor | popisek | zdroj`; popisek a zdroj jsou nepovinné):

````md
```fotogalerie
- gallery-01.jpg | Popisek první fotky | Foto: ČTK
- gallery-02.jpg | Popisek druhé fotky
- gallery-03.jpg
```
````

Přidáním čísla za fence (` ```fotogalerie 4 `) ukážeš jen část náhledů; zbytek se schová pod
dlaždici „+N". Externí fotku lze zadat i plnou `https://` URL. Renderer doplní cestu
`/clanek/_articles/<slug>/images/` k holým názvům souborů automaticky.

Fotky se do článku připraví skillem **`fotogalerie`** (`.claude/skills/fotogalerie/`): zmenší,
zkomprimuje a nakopíruje je do `images/` a vygeneruje tenhle blok.

Props: `images` (`GalleryImage[]` – `{ src, caption?, credit?, alt? }`), `previewCount`
(kolik náhledů ukázat před „+N", default 6). V článku se `images` předává jako JSON string
přes remark plugin `remark-gallery-plugin`.

---

### `Citation`
Branded blockquote with the editorial philosophy quote. Used on the about/frontpage.

```tsx
import Citation from '@repo/ui/components/Citation';
<Citation />
```

---

### `SubscribeHH`
HeroHero subscription CTA button. Used on frontpage.

```tsx
import SubscribeHH from '@repo/ui/components/SubscribeHH';
<SubscribeHH />
```

---

### `TestimonialCard`
Dark blue card for reader testimonials.

```tsx
import { TestimonialCard } from '@repo/ui/components/TestimonialCard';
<TestimonialCard author="Name" position="Title" date="2024" text="Quote..." />
```

---

### `SupportBanner` (`apps/web`)

Donate strip linking to Stripe. Two forms:

- **Full-width, end of article** — added **automatically** to every article by
  `ArticleRenderer` (below „Doporučujeme"). Controlled by the `withSupportBanner`
  prop (default `true`). Also used on `/specialy/*` landing pages.
- **Bleeding, mid-article** — `<SupportBanner float="left" />` placed **manually**
  by the author inside a text-heavy paragraph (**left by convention** — context
  boxes go right). Compact vertical card that bleeds
  out of the column (shared `--dt-bleed-*` tokens) with the text wrapping around
  it. **Every article should get one** (see the new-article checklist below).

```md
<SupportBanner float="left" />
```

Place it in a stretch with **several paragraphs of running text** (not next to an
infographic, chart, table or another float), so the text has room to wrap.

---

### `PreferredSource` (`apps/web`)

Navy button **„☆ Chci víc [logo] DataTimes.cz ve zprávách Googlu"** linking to
Google's „preferované zdroje" setting
(`https://www.google.com/preferences/source?q=mahdalova-skop.cz`).
File: `apps/web/components/clanek/PreferredSource.tsx` (+ `.module.css`).

- **Placement: automatic, in every article** — rendered by `ArticleByline`
  (right under author/date + share icons, right-aligned) and by the date-only
  fallback in `ArticleRenderer`. Covers `/clanek/*`, `/specialy/[slug]` and the
  DPBP chapters/articles. **Never add it to article markdown by hand.**
- **Wording is fixed:** „Chci víc DataTimes.cz ve zprávách Googlu" (chosen
  2026-09-23 as short + reader-voiced; longer variants like „Přidejte si …
  jako oblíbený zdroj informací na Googlu" were rejected as too long).
- **Look:** `brandNavy.9` (`#101432`) background, white IBM Plex text 15px,
  centred (`text-align: center` + `text-wrap: balance`), radius 6px.
- **Star:** outline only, stroke = logo yellow `brandYellow.4` (`#ffdc33`,
  same as `datatimes-donut.svg`).
- **Icons are centred on cap height, not sitting on the baseline:** star and
  logo (18px) use `vertical-align: calc(0.349em − 9px)` (IBM Plex cap height
  = 0.698em). Keep this if you change icon size or font.
- **Spacing:** star → text 8px; „víc" → logo = word space + 3px; logo → „DataTimes.cz" 5px.
- **No orphaned icons:** star + „Chci víc" and logo + „DataTimes.cz" are each
  `white-space: nowrap`, so an icon never wraps away from its word on mobile.
- Hover: subtle `scale(1.015)`; disabled under `prefers-reduced-motion`.
  Marked `data-pagefind-ignore` so it doesn't pollute search.

### Interaktivní prvky speciálu 1989 × 2026 (`apps/web`)

Reader-interactive pieces for the special „Jací jsme byli, jací jsme – 1989 × 2026“,
usable in any chapter (and any article). Files: `apps/web/components/specialy/jaciJsme/`
(`Tipovacka.tsx`, `PosuvnikTehdyDnes.tsx`, `OdNarozeni.tsx`, shared `spolecne.tsx`).
Registered in `ArticleRenderer`; the JSON is read at build time by `lib/articleData.ts`
(`scope.jaciJsmeData`, keyed by `dataFile`) exactly like `ObceHodnotaMap`.

```md
<Tipovacka dataFile="data/tip-trestne-ciny.json" />
<PosuvnikTehdyDnes dataFile="data/posuvnik-podily.json" />
<OdNarozeni dataFile="data/od-narozeni.json" />
```

- **Look:** all three sit in `ChartCard` (title/subtitle from JSON, DataTimes.cz logo, footer
  „autoři“ + „data“ from `zdroj`, which takes `[text](url)` links). Colours: tehdy `#6267a3`,
  dnes `#de1743`, ink `#101432`, card `#f8f6f0`. Fonts via CSS variables only: Roboto Condensed
  `var(--font-roboto-condensed)` for numbers/labels, IBM Plex Sans for questions and sentences
  via `var(--mantine-font-family-headings)` (`--font-ibm-plex-sans` is **not** set on `<body>`,
  a `var()` on it silently falls back to Roboto Condensed). Czech numbers through `num()` in
  `spolecne.tsx` (nbsp thousands, decimal comma, nbsp before units); JSON texts go through
  `fixCzechTypography`. Values > 55 % of the track are labelled inside the bar, otherwise
  after it on a cream backing (a marker line never runs through the number).
- **Data:** generate every JSON with a script in the article's `_data_pipeline/` from its
  computed outputs, never type numbers by hand. Reference:
  `analyza-2026-11-17-jaci-jsme-byli-jaci-jsme-1989-a-dnes/_data_pipeline/05_interaktivni.py`.
- **Tipovacka** – „Tipněte si, než to ukážeme“: question, range slider + text field for the
  guess, button **Ukázat** reveals three bars (tehdy / váš tip as a hatched outline / dnes), a
  verdict (within 5 % = „Trefa!“, otherwise by how much and %) and the explanation. The tip
  stays visible, slider locks, **Zkusit znovu** resets. Nothing is stored. JSON:
  `{ title, subtitle?, otazka, jednotka, min, max, krok?, vychozi?, desetinna?,
  tehdy: {rok, hodnota, popisek?}, dnes: {rok, hodnota, popisek?}, vysvetleni?, zdroj }`.
  Put it **before** the paragraph that gives the answer; give the 1989 value in the question
  as an anchor (nobody can guess an absolute count cold).
- **PosuvnikTehdyDnes** – bars that pour from the 1989 values to today's while dragging; the
  bar colour blends tehdy → dnes, the big year crossfades, buttons `1989` / `2025` play the
  transition (instant under `prefers-reduced-motion`), a thin tehdy-coloured tick keeps the 1989
  value visible. Screen readers get a hidden table with both states. JSON:
  `{ title, subtitle, jednotka, max?, desetinna?, popisek_tehdy, popisek_dnes,
  polozky: [{nazev, tehdy, dnes, rok_tehdy?, rok_dnes?, pozn?}], zdroj }` – row years that
  differ from the labels (census 1991/2021) are printed after the name. Use `max: 100` for
  shares so the scale doesn't change meaning.
- **OdNarozeni** – „Česko od vašeho narození“: year input (number field + slider,
  `rok_min`–`rok_max`, default `vychozi`), then one tile per indicator: value in the birth year
  × the latest year, change, a mini line of the whole series with both years marked. Before a
  series starts it uses the first year and says so („nejstarší údaj“ + one sentence above the
  tiles); after it ends, the latest. JSON:
  `{ title, subtitle, rok_min, rok_max, vychozi, ukazatele: [{nazev, jednotka, desetinna,
  porovnani: "rozdil"|"pomer", jednotka_rozdil?, rada: {"1989": 68.139, …}, zdroj, pozn?}], zdroj }`.
  `rozdil` prints „+9,4 roku“ (for `%` in „p. b.“), `pomer` „1,9krát víc“ / „o 40 % méně“.
  Unit `"Kčs/Kč"` switches to Kčs up to 1992. Keep full precision in `rada` (rounding the series
  first made 77,5 − 68,1 show as 9,3 instead of 9,4). Nominal money series need a `pozn`
  pointing to the real-wage tile. Optional `podle_veku` adds the section „Lidé ve vašem věku
  tehdy × dnes“ under the tiles: from the reader's age this year it picks the age group and shows
  the same age at two censuses (two bars per indicator + change in p. b.):
  `podle_veku: { title?, rok_tehdy: 1991, rok_dnes: 2021, skupiny: [{od, do, nazev,
  ukazatele: [{nazev, tehdy, dnes, pozn?}]}], pozn?, zdroj? }` (shares in %). Outside the groups'
  range it says which ages are covered. Generated by `06_stejne_stari.py` (run after
  `05_interaktivni.py`, it adds the key to `od-narozeni.json`).
- **OkresyMalemapy** – small multiples of districts (Zeit „A Nation Divided“ / Le Monde „9
  cartes“): per indicator a pair of maps 1991 | 2021 (side by side, stacked under 520 px card
  width), one **shared** stepped scale per indicator from the sequential brand ramp
  (`#fff4f6 … #8b0e2b`, 7 classes; never red × green), legend under the pair, a one-line
  finding (`zjisteni`) above and the comparability caveat (`proc`) below. Hover/tap an okres →
  it is outlined in **all** maps and the tooltip (§10: colour strip with the okres name, ink
  rows) shows both years and the change in p. b.; it is clamped inside the map. Hidden table per
  indicator for screen readers. Geometry = today's 77 okresy (RÚIAN `OKRESY_P`, S-JTSK,
  simplified to ~250 kB GeoJSON, id = LAU1 code) stored as `okresy-geo.json` at the article
  root (copied to `public/` by `copyImages.js`; after adding it while `next dev` runs, copy it
  by hand) and fetched from the URL in `geo`. `<OkresyMalemapy dataFile="data/okresy-1991-2021.json" />`;
  JSON: `{ title, subtitle, zdroj, poznamka?, geo, roky: ["1991","2021"], okresy: {LAU1: název},
  pozn_okres?: {LAU1: text}, ukazatele: [{id, nazev, popis?, zjisteni?, proc?, jednotka,
  desetinna?, cr: [t, d], skala: {hranice: [...], barvy: [...]}, hodnoty: {LAU1: [t, d]}}] }`.
  Rule (Le Monde): an indicator goes in only if ČSÚ published it for okresy in both censuses
  with a comparable question – say why in `proc`. Jeseník (since 1996) gets the 1991 value of
  old Šumperk; spread measures run on 76 okresy. Generated by `07_okresy.py`.
- **Demonstrace1989Map** – animated bubble map of demonstrations 9. 11. – 26. 12. 1989 on
  today's territory, day by day (`Demonstrace1989Map.tsx`; chapter Svoboda). Big date
  (IBM Plex Sans 34/26 px) + weekday on top, one status line („Tento den: N obcí, z toho s počtem
  účastníků M · od 9. listopadu celkem K obcí“), map, then controls **under** the map on every
  width: ink button **Přehrát / Pauza** (44 px) + range slider of days (`accent-color` brand,
  ticks 9. 11. / 17. 11. / 1. 12. / 26. 12.). Marks: event with a number = `#de1743` bubble,
  fill-opacity 0.55, stroke brand.8 `#a81134`, **area ∝ participants** (sqrt scale, `rMax` =
  7,5 % of map width for the largest value in the data, min. radius 2,5 px); a range uses its
  upper bound. Event without a number = uniform `#6267a3` dot with a white ring. Earlier days
  stay as a faint trace – per municipality only the **largest** event so far (fill 0.1, stroke
  0.4; dashed when the town also has an event today), number-less towns as a 35 % blue dot – so
  the spread is visible without piling up Prague's daily circles. Today's 4 largest events (2 on
  mobile) are labelled „Praha 800 000“ on a cream halo, colliding labels are skipped. Tooltip
  (§10 look; strip = mark colour, beige `#d4d4c8` with ink text for a trace): date · type,
  „Účastníků“ (or „počet pramen neuvádí“), the source wording „v prameni: „…““, **who
  estimated** („podle odhadu: policie (StB a VB) – denní situační zpráva FMV / opozice –
  Informační servis NTS / historik Jiří Suk / ÚSTR“), other numeric estimates of the same event
  from other sources („jiný odhad“), short source. Placed above the cursor, below it when there
  is no room, clamped to the map (checked by script on 12 days × all marks at 311 and 704 px: 0
  marks covered). Hit area ≥ 10 px radius; tap outside closes. Autoplay once when the map is
  50 % in view (650 ms/day, 1,8 s hold on 17. 11. and on the day of the largest event); any
  click/drag stops autoplay for good. `prefers-reduced-motion`: no autoplay, no pop-in
  animation, the map opens on the **last day** with the full trace. Mobile (< 560 px): the map
  bleeds over the card's 16 px padding to the full card width. Land `#e9e9dd`, white kraj
  lines, outline `#bcbcb0`; no OSM basemap (country-wide view without zoom). Note under the map
  from `poznamka` (`[text](url)` links allowed), hidden table of all events for screen readers.
  `<Demonstrace1989Map dataFile="data/demonstrace-1989.json" />`; JSON (geometry included, ~115 kB):
  `{ title, subtitle, zdroj, poznamka, dny: ["1989-11-09", …], kdo: {FMV|IS|USD|USTR: label},
  obce: {kód obce: {n, x, y, kraj}}` (S-JTSK EPSG:5514) `, akce: [{d: index dne, o: kód obce,
  min, max, v (size value or null), text, kdo, typ, zdroj, jine?: [{kdo, min, max, text,
  zdroj}]}], kraje: FeatureCollection (S-JTSK), obrys: MultiLineString }`. Generated by
  `analyza-2026-11-17-jaci-jsme-svoboda/_data_pipeline/demonstrace.py` from the archive CSV
  `historie/demonstrace-1989/20261114/demonstrace_1989.csv` (rows `pro_mapu = 1`, one per day ×
  municipality; numbers never filled in) and the kraj borders of the shared `obce-geo.json`
  (Douglas–Peucker 600 m). Rule: never sum estimates from different sides, always say who
  estimated, and say in the note that the town list is incomplete.

---

## Utility: `getArticles`

Server-side function (Node.js only – use in `page.tsx`, never in client components).

```ts
// apps/web wrapper (already configured):
import { getArticles } from '@/components/common/getArticles';
const articles = await getArticles(9, 'analyzy');

// Parameters:
getArticles(
  limit = 9,
  filter?,              // string | string[] – matches article frontmatter 'filter' field
  useExplicitPromotion = false,
  tag?                  // string – matches article frontmatter 'tags' array
)
```

---

## Utility: `normalizeTag`

Converts any tag string to a URL-safe slug (lowercase, no diacritics, hyphens).

```ts
import { normalizeTag } from '@repo/ui/lib/tagNormalizer';
normalizeTag('Volby & Politika') // → 'volby-politika'
```

---

## Remark Plugins

Used in `articles.ts` MDX pipeline – do not import in client components.

```ts
import { remarkBoxPlugin } from '@repo/ui/lib/remark-box-plugin';
import { remarkFlourishPlugin } from '@repo/ui/lib/remark-flourish-plugin';
```

- **`remarkBoxPlugin`** – transforms ` ```box `, ` ```mediabox `, ` ```infobox ` fences into `<MediaBox>` / `<InfoBox>` MDX elements
- **`remarkFlourishPlugin`** – transforms Flourish `<div>` embeds into `<FlourishEmbed>` MDX elements

---

## Design Conventions

### Do
- Use `brand.6` (`#de1743`) as the primary action/highlight colour
- Use `background.1` for card/paper backgrounds
- Use `background.0` for text that sits on a coloured (`brand`, `brandNavy`, etc.) background
- Use `InfoBox` type semantically: `warning` for caveats, `success` for positive findings, `error` for corrections
- Float / bleed boxes (`right`/`left`, `float="right"`) only when there is enough surrounding text – at least 3–4 paragraphs (they flow-wrap until the element ends)
- Keep `ArticlesSection` titles short (≤ 14 chars) if you want the Arrow decoration

### New-article checklist (`/clanek`)
**0. Before creating the folder: ASK for the URL slug and the rubric.** Never pick them yourself. The slug is `<rubrika>-<YYYY-MM-DD>-<popis>` (e.g. `kontext-2026-08-02-novinar-nema-vyvazovat-ale-overovat`), the rubric is the `filter` value (+ special, e.g. `svobodná-média`). Renaming a published article = 301 in `apps/web/public/_redirects` + fix internal links + regenerate sitemap/llms. Canonical rule: `docs/redakcni-styl/REDAKCNI_MANUAL.md` → *Před založením článku: URL a rubrika*.

Every real article (not a special landing page) should have:
1. **Related-articles block („Doporučujeme") at the end** — `<RelatedArticles slugs={[…]} heading="🔻🔻🔻" />` with 2–4 thematically related articles (group by tags/topic).
2. **A mid-article `<SupportBanner float="left" />`** placed in a text-heavy paragraph (not next to an infographic/chart/table). The full-width end banner is automatic — don't add it by hand.
3. Any side asides (`infobox … right`, „Napsali jsme" `position="right"`, `<Figure side="right">`) use the shared bleed — nothing else to set.
4. The Google „Chci víc DataTimes.cz ve zprávách Googlu" button (`PreferredSource`) is automatic in the byline — nothing to add.
5. **The full cover set, always all five files** — `cover-homepage` 1500×1200 (`coverImage` + `homepageImage`), `cover-og.jpg` 1200×630 ≤ 300 kB composed across the full width – text left from x 70, motif right; the central-square rule was dropped on 2026-12-11 (`ogImage`), `cover-square` 1080×1080 (`squareImage`), `cover-instagram` 1080×1350, `cover-story` 1080×1920; plus a crop contact sheet shown before publishing. Safe zones and the model generator: `tools/COVER-EDITOR.md` → *Sada pro web a sociální sítě*.

### Don't
- Don't hardcode hex colours in new components – always use theme tokens
- Don't use `brandYellow` / `brandForestGreen` / `brandEmeraldMint` / `brandDeepRed` in new components without design sign-off – they are reserved for future use
- Don't set `fontFamily` manually – it comes from `ThemeProvider`
- Don't use `MediaBox` for semantic content (warnings, corrections) – use `InfoBox` instead
- Don't put `getArticles` or file-system logic in client components (`'use client'`)

---

## Specials – Management and Extension

Specials are themed projects displayed in three places:

| Location | File |
|---|---|
| Homepage carousel | `apps/web/components/frontpage/SpecialsHero.tsx` |
| Landing page `/special` | `apps/web/app/special/page.tsx` |
| Section-specific landing page | `apps/web/app/special/[rubrika]/page.tsx` |

---

### Tile images

Stored in `apps/web/public/images/specials/`. Each special has its own file:

```
apps/web/public/images/specials/
  klima.svg
  investigace.svg
  svobodna-media.svg
  snemovna.svg
  mandaty.svg
  data-pro-budouci-premierku.svg
```

**Rules:**
- SVG or JPG format, ideally a square 1:1 ratio
- The filename must match the `coverImage` value in the tile definition in `SpecialsHero.tsx`
- Files > 256 KB can't be inlined – they must live in `public/` and be referenced via `<img src>`
- The image renders as the tile's full-bleed background, with a dark gradient over the bottom for title legibility

---

### Adding an article to a special (filter)

In the article frontmatter `app/clanek/_articles/[slug]/index.md`, add a value to the `filter` field:

```yaml
filter: ["kontext", "klima"]
```

`filter` is an array – an article can belong to more than one section at once.

**Available filter values and their target** (values stay in Czech – they're literal data, matched against page code):

| Filter value | Landing page |
|---|---|
| `"analýza"` | `/analyzy` |
| `"kontext"` | `/kontext` |
| `"explainer"` | – |
| `"investigace"` | `/special/investigace` |
| `"svobodná-média"` | `/specialy/svobodna-media` (core tags: `média`, `svobodná média`, `nezávislá média`, `nezávislost médií`) |
| `"klima"` | `/special/klima` |

The value must exactly match what the page passes to `getArticles(100, 'klima')`.

---

### Adding a new special – checklist

**1.** Copy the image to `apps/web/public/images/specials/novy-special.svg`

**2.** Add a tile to `SpecialsHero.tsx` (the `TILES` array):
```ts
{
  href: '/special/novy-special',
  title: 'Special title',
  bg: '#color',
  external: false,
  logoType: 'klima',        // fallback icon (used if coverImage is missing)
  coverImage: '/images/specials/novy-special.svg',
},
```

**3.** Add the same tile to `apps/web/app/special/page.tsx` (the `TILES` array)

**4.** Create the landing page by copying `apps/web/app/special/klima/page.tsx`:
- Change the filter: `getArticles(100, 'novy-special')`
- Update `themeColor`, metadata, canonical URL, and OG image

**5.** Tag articles by adding the filter to the frontmatter:
```yaml
filter: ["kontext", "novy-special"]
```

---

### Overview of specials and their technical parameters

| Special | URL | Filter | Color |
|---|---|---|---|
| Data pro budoucí premiérku | `/special/data-pro-budouci-premierku` | own landing page, no filter | `#ff3f30` |
| Svobodná média | `/special/svobodna-media` | `svobodná-média` | `#812840` |
| M & Š investigace | `/special/investigace` | `investigace` | `#351040` |
| Data o klimatu | `/special/klima` | `klima` | `linear-gradient(135deg, #2a3f04, #639e0a)` |
| Sněmovna DataTimes | ext. link | – | `#2f325c` |
| Mandáty.cz | ext. link | – | `linear-gradient(90deg, #f71b4b, #101432)` |

---

### Carousel – technical parameters

Implemented in `SpecialsHero.tsx`, plain CSS scroll-snap + a custom RAF animation (no external library).

| Constant | Value | Description |
|---|---|---|
| `VISIBLE` | `3` | Number of visible tiles |
| `AUTOPLAY_MS` | `6000` | Switch interval (ms) |
| `SCROLL_DURATION` | `700` | Transition animation length (ms) |
| `GAP` | `16` | Gap between tiles (px) |
| `POSITIONS` | `TILES.length - VISIBLE + 1` | Number of dot indicators |

The animation uses `easeInOut` via `requestAnimationFrame` – scroll-snap is temporarily disabled during the animation so it doesn't interrupt the transition.

---

## App-specific differences

| | `apps/web` | `apps/datajournalism.studio` |
|-|------------|------------------------------|
| Font | IBM Plex Serif (body) + IBM Plex Sans (headings) | same (since 30 Oct 2026; was Work Sans) |
| Article path | `/clanek/[slug]` | `/a/[slug]` |
| Articles dir | `app/clanek/_articles/` | `app/a/_articles/` |
| Matomo siteId | `4` | `5` |
| Date locale | `cs-CZ` | `en-GB` |
| ScrollyTelling base | `/clanek/_articles` | `/a/_articles` |

Since 30 Oct 2026 DJS reuses the DataTimes.cz shell in English (header, footer,
FeaturedHero homepage bands, ArticleByline with portraits + share icons, 800px
reading column, bleed tokens and SupportBanner in `app/globals.css`). Shared-UI
rules for English sites, so the Czech look never leaks into English text:
- **Dates:** `ArticleCard` and `RelatedArticles` format via `lib/formatCardDate.ts`
  – `cs-*` keeps „30. 10. 2026", any other locale gets "30 October 2026"
  (numeric en-GB "30/10/2026" is ambiguous). Always pass `locale` on English sites.
- **Typography:** `RelatedArticles` applies `fixCzechTypography` only for `cs-*`
  locales (Czech nbsp rules after single-letter words must not touch English).
  `KeyNumbers` still applies it unconditionally (number nbsp rules are useful in
  English too; the single-letter rule is a known minor leftover).
- **FollowBar:** `label` (default „Sledujte DataTimes:") and `exclude` props; DJS
  passes `label="Follow DataTimes:" exclude={["Google"]}` (the Google News link
  searches the Czech domain). No `PreferredSource` button on English sites.

---

## Mapy volebních obvodů (Senát, kraje, obce)

- **Barva je dominantní, hranice musí být vidět.** Obvody plnou barvou (opacity ~0,9) s bílou hranicí ~2 px, aby sousední obvody stejné barvy (Děčín × Česká Lípa, Hradec Králové × Rychnov) nevypadaly jako jeden. Vzor: výřez Prahy v `SenatVitezoveMapa`.
- **Tečkový motiv jen jako podkres** (bílé tečky, opacity ~0,2) – nikdy ne tečky v barvě strany místo ploch. Tečková mapa je styl coverů, ne čitelné mapy obvodů.
- **Barva podle senátorského klubu se musí dát doložit:** obhájce = jeho klub podle senat.cz (ověřit skriptem, např. `_data_pipeline/kluby_kontrola.py`), nový senátor = „klub zatím neznámý“ a barva podle kandidátky. V tooltipu klub a kandidátku vždy odděleně, koaliční zkratky ČSÚ („KDUODSSTANPiTOP“) nikdy, jen vypsané strany.
- Jedno logo na graf (ChartCard), žádné druhé logo uvnitř mapy.
- **Podkladová mapa pod každou d3 mapou obcí či okrsků** – sdílená vrstva `apps/web/components/charts/OsmPodklad.tsx` (`<OsmPodklad>` dovnitř přibližované `<g transform>`, `<OsmAttribution>` pod mapu; použito v `OkrskyKvMapa`, `BrazilMunicipalMap`). Mapa celé země potřebuje přibližování (a skok na vyhledanou obec), jinak podklad nemá co ukázat. Technika: rastrové dlaždice OpenStreetMap složené do stejné d3 Mercatorovy projekce (svět = 2π·scale, roh dlaždice 0/0/0 = translate − π·scale), podklad SVG filtrem do tlumené šedi (saturace 0,3), okrsky `mix-blend-mode: multiply` s `fillOpacity` ~0,8, takže silnice, lesy, voda a názvy prosvítají a barva kandidátky zůstane. Pod mapou vždy „Podkladová mapa © přispěvatelé OpenStreetMap“ s odkazem.

- **Barvy kandidátů = barvy jejich stran, ne státní vlajky** (Kateřina 30. 10. 2026, Brazílie: Lula PT → brandCoralRed, Flávio Bolsonaro PL → brandRoyalBlue místo dřívější žluté × zelené z vlajky). Má-li strana víc barev, vybrat tu, která s barvou soupeře projde testem barvosleposti (ne červená × zelená). **Posun nebo změna mezi koly je jiná veličina** a dostane vlastní divergentní škálu mimo barvy kandidátů (Brazílie: fialová brandAmethyst = získal, oranžová brandOrange = ztratil), jinak čtenář splete „ztratil“ s „vyhrál soupeř“.

*Ponaučení (5. 12. 2026, hydratace v SVG a inline stylech):* hodnoty počítané přes `Math.pow`/`Math.sin` se na serveru (Node) a v prohlížeči mohou lišit v poslední číslici (`0.5947889682251433` × `…434`) a React pak hlásí chybu hydratace; čísla, která jdou do atributů SVG (`opacity`, `d`, souřadnice), před vykreslením zaokrouhlit (např. na tisíciny). Podobně znak `>` v `<style>{`…`}</style>` React escapuje – CSS vkládat přes `dangerouslySetInnerHTML` (ProfilHero, archiv profilů).

*Ponaučení (30. 10. 2026, podkladová mapa okrsků):* dlaždice CARTO (Positron, Voyager) od roku 2026 bez API klíče vracejí jen obrázek „API KEY REQUIRED“; ZTM ČÚZK (`ZTM_WM`) je pro podklad přeplněná kódy obcí a katastrálními hranicemi.

*Ponaučení (6. 11. 2026, USA mapy okresů a obvodů):* tooltip ručně psaných map (`HtmlEmbed`) se dával nad kurzor a při nedostatku místa jen „přilepil“ na horní okraj (`Math.max(0, y - h - 10)`), takže na mobilu zakryl obvod, na který čtenář ukazuje (243 ze 435 obvodů). Pravidlo: tooltip nad kurzor, a když nahoře není místo, **pod** kurzor (`top < 0 ? y + 18 : top`), nikdy přes ukazovaný prvek; na dotyku se zavírá klepnutím mimo mapu (`document` click mimo `svg`). Ověřit skriptem: projet všechny prvky mapy na šířce 375 i 1280 px a spočítat, kolikrát střed prvku leží uvnitř tooltipu (má být 0).

*Ponaučení (17. 10. 2026, Senát 2. kolo):* první verze mapy vítězů měla dominantní tečky a obvody se slévaly; tooltip míchal klub s kandidátkou, takže nebylo poznat, proč má obhájce (Grulich, kandidátka KDU-ČSL, ODS, STAN, Piráti, TOP 09 a LES) barvu klubu ODS a TOP 09.

---

*Ponaučení (27. 12. 2026, VanocniMapa – znovu `<style>`):* chyba hydratace se vrátila u nové one-off komponenty, tentokrát kvůli apostrofům (`'IBM Plex Sans'` → `&#x27;`). Platí bez výjimky: CSS v komponentách **nikdy** jako `<style>{`…`}</style>`, vždy `<style dangerouslySetInnerHTML={{ __html: CSS }} />` (vzor `apps/web/components/clanek/VanocniMapa.tsx`).

*Ponaučení (26. 12. 2026, kartogram Evropy, ženy ve vědě):* škála z jedné barvy (světlá → sytá oranžová) Kateřina odmítla: na mapě „nefunguje a neříká informaci“, rozdíly mezi zeměmi se slijí. U kartogramu s podílem nebo průměrem proto **vícebarevná škála v duchu plasma/magma/inferno ze tokenů palety** se středem na srovnávací hodnotě (průměr EU): `#522a7a → #9f319e → #de1743 (průměr) → #f76800 → #ffcf02`, v legendě popsaný střed („EU 34,3 %“). Zvýrazněnou zemi obtáhnout barvou, která na její výplni vynikne (na tmavě fialovém Česku bílý obrys, ne tmavý). Vzor: `analyza-2026-12-27-zeny-ve-vede-granty/_data_pipeline/grafy.py`. A v titulku grafu (Vega `title.text`) dát za jednopísmenné předložky a spojky nezlomitelnou mezeru (`\u00a0`), automatická oprava typografie do SVG grafů nedosáhne.

*Ponaučení (27. 12. 2026, vánoční články):* zarovnání popisků (`align`, `dx`) patří ve Vega-Lite do `mark`, ne do `encoding`, tam ho Vega-Lite tiše ignoruje. Různě zarovnané popisky = samostatné vrstvy textu s vlastním filtrem (vzor `popisky()` ve skriptu grafů článku `analyza-2026-12-20-stedrovecerni-vecere-minuty-prace`). Osa hodnot musí mít rezervu na popisky, jinak se na mobilu uříznou; kontrolovat na šířce 390 px. Hodnoty do JSON grafu ukládat na tři desetinná místa a zaokrouhlit až při zobrazení, dvojí zaokrouhlení dalo v grafu 70 místo 69 minut. V Markdownu článku psát `slugs={[…]}` se složenými závorkami; bez nich stránka vrací chybu 500.

## Standard pro mapu světa: `WorldMapViewport`

Sdílený SVG viewport pro mapy světa. Výchozí profil je závazný pro nové celosvětové mapy v obou aplikacích, pokud konkrétní datový příběh nevyžaduje jiný geografický důraz.

```tsx
import {
  WORLD_MAP_DEFAULT_VIEW,
  WORLD_MAP_VIEWPORT,
  WorldMapViewport,
} from '@repo/ui/components/WorldMapViewport';

const [zoom, setZoom] = useState(WORLD_MAP_DEFAULT_VIEW.zoom);
const [offset, setOffset] = useState({ ...WORLD_MAP_DEFAULT_VIEW.offset });
const profile = WORLD_MAP_DEFAULT_VIEW.projection;

const projection = geoNaturalEarth1()
  .rotate([...profile.rotate])
  .scale(profile.scale * zoom)
  .translate([profile.translate.x + offset.x, profile.translate.y + offset.y]);

<WorldMapViewport aria-label="Popis mapy">
  {/* země, datové značky a popisky */}
</WorldMapViewport>;
```

### Výchozí profil

| Parametr | Hodnota | Důvod |
|---|---:|---|
| Projekce | Natural Earth 1 | čitelná celosvětová mapa bez extrémního zkreslení pólů |
| SVG šířka | `960` | společný souřadnicový systém |
| Výřez | `y = 85`, výška `520` | obydlené kontinenty vyplní široký obdélník |
| Základní scale | `190` | referenční měřítko projekce |
| Výchozí zoom | `1.15×` | odstraní nevyužitou plochu |
| Výchozí offset | `x = -69`, `y = -29` | zoom je ukotvený na jihovýchodě a roste na sever a západ |
| Rotace | `[-12, 0]` | vyvážené rozložení Ameriky, Evropy, Asie a Oceánie |

### Pravidla použití

- První pohled musí zachovat Nový Zéland, Austrálii, jih Afriky a jižní okraj Ameriky.
- Antarktida není v prvním pohledu, protože pro běžné socioekonomické a kulturní mapy nepřináší data; zůstává však v geometrii a lze ji odkrýt posunem.
- Volné místo se při výchozím přiblížení využívá směrem na sever a západ. Nezoomovat kolem středu, protože by se ořízl jih a východ.
- Vnější kontejner musí mít `overflow: hidden`; skrytá geografie se nemaže ani neořezává z dat.
- Mapa musí podporovat tažení myší i jedním prstem (`Pointer Events`, `touchAction: 'none'`) a mít omezený posun, aby ji uživatel nemohl zcela ztratit.
- Převod souřadnic ukazatele počítá s `WORLD_MAP_VIEWPORT.top` a `WORLD_MAP_VIEWPORT.height`; nepoužívat rozměry celého původního SVG.
- Projektové barvy, bubliny, popisky, tooltipy a datové vrstvy zůstávají odpovědností konkrétní vizualizace.

## Homepage – poučení z faceliftu (prosinec 2026)

- **Tlačítko v banneru podpory** (Kateřina 12. 12. 2026): obrysové `.cta` má podklad v barvě karty (`var(--bg)`) a
  `z-index: 2`, ne průhledný – ve formátu se slunečnicí leží přes tečky a nápis by se ztratil, dokud na něj nenajede myš.
- **Blok Výběr nahoře** (Kateřina 19. 12. 2026, verze „Sloupek na míru“): **boční sloupek nikdy neurčuje výšku bloku.**
  Na desktopu má `.side` `contain: size`, výšku dávají jen články vlevo. Newsletter a Slunečnice mají svou výšku,
  Další články vyplní zbytek a titulek, který se nevejde celý, se neukáže (`.sideList`: `flex-flow: column wrap`
  + `overflow: clip`). Tablet (768–991 px): sloupek jde pod články, titulky vedle newsletteru a Slunečnice.
  Mobil: 5 titulků pod články. Nadpis je vsazený do linky jako u Speciálů.
  Poučení: dřívější skript `DoplneniDalsich` měřil od linky nad trojicí karet, jenže tu sloupek sám odsouval,
  takže přidával další titulky a vznikaly velké mezery. Výšku sloupků neřešit měřením v JS, když to zvládne CSS.
- **Obrázky karet**: web bere `homepageImage` (cover-web bez titulku, s logem), sítě `ogImage` – nikdy naopak.
- **Nadpisy rubrik** (`.verzalky` v `apps/web/components/frontpage/art/art.module.css`): text, tenký rámeček
  i vodorovná linka v barvě rubriky (`--rubrika`; u Speciálů linka přes `--rubrika-linka`), bez kostičky;
  po najetí plný podklad v barvě rubriky a béžový text (Kateřina 11. 12. 2026).
- **Další články**: nejdřív titulek, pod ním štítek, autoři, datum; délka čtení jen v širokém boxu (tablet).
  Titulky `text-wrap: pretty`, ne `balance` – řádek má doběhnout do plné šířky.
- **Zakotvená Slunečnice** (výzva k podpoře, `KampanPodpora` + `.kotva` v `SupportPopup.module.css`): od šířky
  karty 480 px naležato (text vlevo do 58 %, slunečnice vpravo, výška podle textu), užší karta 4 : 5. Popisek
  „Zde bude další díl“ nesmí nikdy zasahovat do textu; do teček slunečnice smí, jen když zůstane čitelný.
  Mediální dotaz v `vox.module.css` (512 px) musí sedět s kontejnerovým dotazem karty (480 px + okraje),
  jinak se v mezeře potká krátká karta s rozvržením na výšku a popisek vleze do textu.
  Šipka k prázdné tečce je dlouhá a plochá (nemá se „krčit“, místa je dost); v úzké kartě (pod 320 px) jsou
  odsazení popisku i velikost šipky v `cqw`, aby popisek lícoval vlevo s textem karty v každé šířce.
- **Pevné mezery v textech komponent:** za jednopísmennými předložkami a spojkami (v, k, s, z, o, u, a, i)
  vždy U+00A0 i v napevno psaných textech v TSX – fixCzechTypography na ně nedosáhne.
