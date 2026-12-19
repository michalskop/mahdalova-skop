# Design System – DataTimes / Mahdalová & Skop

## 1. Visual Theme & Atmosphere

DataTimes is investigative data journalism designed to be read, not scanned. The interface channels the feel of a serious newspaper – authoritative, warm, and unhurried – while remaining entirely at home on a screen. The entire experience is built on a cream-tinted canvas (`#fdfbf7`) that deliberately suggests high-quality newsprint rather than a digital surface. Where most news sites default to stark white-and-black, DataTimes wraps every article in warmth, as if the editors care as much about the reading environment as the reporting itself.

The signature typographic pairing is **IBM Plex Sans** for headings and **IBM Plex Serif** for body text. Together they give headlines a clear editorial voice while body text breathes at relaxed line-heights, creating a reading cadence closer to a magazine essay than a social-media feed. This pairing is the default for both journalistic and technical/data-analysis outputs.

The brand accent is a bold, urgent crimson (`#de1743`) – the red of editorial importance, correction notices, and category badges. It is not the aggressive red of warnings or the cheerful red of consumer brands; it is the red of a newspaper's masthead. All neutral tones carry a warm, creamy undertone – there are no cold blue-grays anywhere in the system. Even the darkest text feels closer to ink on paper than pixels on glass.

**Key Characteristics:**
- Warm cream canvas (`#fdfbf7`) – newsprint feel, not digital white
- IBM Plex Sans for headings and IBM Plex Serif for body text across journalistic and technical/data-analysis outputs
- Crimson brand accent (`#de1743`) – the red of editorial authority, not urgency
- Exclusively warm-toned neutrals throughout – cream borders, warm grays, ink-dark text
- Semantic InfoBox system for journalistic callouts (key facts, caveats, corrections, findings)
- Decorative Arrow SVG beside section titles ≤ 14 characters – a masthead-style editorial flourish
- Currently light-mode only – a dark variant is planned but not yet designed or implemented

## 2. Color Palette & Roles

### Primary

- **Crimson Brand** (`#de1743`): The editorial heartbeat of the design – used for links, article headings, tag badges, primary buttons, section titles, and InfoBox error borders. Every high-signal element that demands attention uses this color. It is the red of the masthead.
- **Crimson Hover** (`#c5143c`): The hover state for brand-colored links and interactive elements – slightly deeper, confirming intent.
- **Crimson Active** (`#a81134`): The active/visited state – a darker, more saturated shift that acknowledges the reader has already been there.
- **Crimson Tint** (`#fff4f6`): The lightest wash of the brand color, used as the background for InfoBox error/correction callouts.

### Backgrounds & Surfaces

- **Newsprint** (`#fdfbf7`): The primary page background and card surface – a warm, barely-yellow cream that is the emotional foundation of the entire design. Never substitute pure white here.
- **Ink Wash** (`#f8f6f0`): A slightly cooler cream step – used for table headers, blockquote backgrounds, and Citation components. Creates subtle layering against the Newsprint base without introducing visual noise.
- **Border Cream** (`#e8e8dc`): The standard light border and the border for InfoBox default/neutral callouts. Barely visible; the gentlest possible containment.
- **Pure White** (`#ffffff`): Text colour when placed on coloured (brand, navy, teal) backgrounds. Also the floor of the background scale.

### Semantic Accents

- **Navy Purple** (`#6267a3`): InfoBox 'info' border – conveys context and annotation without alarm. A muted, journalistic purple.
- **Teal** (`#0e839e`): InfoBox 'success' border and the subscribe/CTA button color. Signals positive findings and reader actions.
- **Teal Tint** (`#e5fdfc`): InfoBox 'success' background – the pale wash behind positive findings.
- **Orange** (`#f76800`): InfoBox 'warning' border – for caveats, methodological limitations, and data-quality notes.
- **Orange Tint** (`#fff3e8`): InfoBox 'warning' background.

### Deep Accents

- **Royal Blue** (`#4a51ab`): Primary shade of the deep blue scale – available for structural accents.
- **Midnight** (`#272a59`): Testimonial card and dark-surface backgrounds – a deep blue-navy that reads as near-black while remaining distinctly warm.

### Decorative Palette *(reserve for future use – no new components without design sign-off)*

| Name | Main Hex | Note |
|------|----------|------|
| `brandYellow` | `#ffcf02` | Highlights, decorative accents |
| `brandForestGreen` | `#639e0a` | Nature/environment topics |
| `brandEmeraldMint` | `#12b886` | Alternative success states |
| `brandDeepRed` | `#a03250` | Darker crimson variant |
| `brandCoralRed` | `#e8412c` | Warmer, lighter red variant |
| `brandChocolate` | `#6e4a2c` | Editorial brown |

### Full Scale Reference (10 shades, index 0–9; bold = primary/main shade)

**`brand` (crimson):** `#fff4f6` · `#ffb3c0` · `#ff8099` · `#ff4d70` · `#ff1a4a` · `#f01745` · **`#de1743`** · `#c5143c` · `#a81134` · `#8b0e2b`

**`background` (warm cream):** `#ffffff` · `#fdfbf7` · `#f8f6f0` · `#f3f1e9` · `#eeeae2` · `#e9e9dd` · `#e8e8dc` · `#d4d4c8` · `#c8c8bc` · `#bcbcb0`

**`brandNavy`:** `#e9ecf4` · `#d2d8e9` · `#bcc4df` · `#a6b0d4` · `#8f9dc9` · `#7889be` · **`#6267a3`** · `#4c4f8e` · `#2f325c` · `#101432`

**`brandTeal`:** `#e5fdfc` · `#b8eff6` · `#8cdfef` · `#5fcce6` · `#33b9d9` · `#1a9fbd` · **`#0e839e`** · `#06677d` · `#044d5e` · `#023440`

**`brandOrange`:** `#fff3e8` · `#ffe0c7` · `#ffc89f` · `#fda668` · `#ff934d` · `#ff7f2a` · **`#f76800`** · `#cc5f00` · `#994800` · `#663200`

**`brandRoyalBlue`:** `#e9ebfa` · `#c9d0f5` · `#a9b5f0` · `#899aeb` · `#697fe6` · `#5e66d5` · **`#4a51ab`** · `#383d82` · **`#272a59`** · `#161730`

## 3. Typography Rules

### Font Family

| Role | Font | Style | Weights | Source |
|------|------|-------|---------|--------|
| **Headings** – all outputs | **IBM Plex Sans** | Sans-serif | 400 · 500 · 600 · 700 | Google Fonts |
| **Body text** – all outputs | **IBM Plex Serif** | Serif | 400 · 500 · 600 · 700 | Google Fonts |

```css
/* Headings */
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
font-family: 'IBM Plex Sans', system-ui, sans-serif;

/* Body text */
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:wght@400;500;600;700&display=swap');
font-family: 'IBM Plex Serif', Georgia, serif;
```

*Font should be set globally (body/root level) – avoid overriding it on individual components.*

### Hierarchy

| Role | Size | Weight | Line Height | Notes |
|------|------|--------|-------------|-------|
| Article title (h1) | 2rem+ | 700 | 1.2 | IBM Plex Sans heading |
| Section heading (h2) | 1.5rem | 600–700 | 1.25 | Category anchors, section breaks |
| Sub-heading (h3) | 1.25rem | 600 | 1.30 | Card titles, feature names |
| Body editorial | 1rem (16px) | 400 | 1.6–1.7 | Article body – generous, readable |
| Body UI | 0.875–1rem | 400–500 | 1.4 | Labels, captions, UI text |
| Tag / Badge | 0.75rem | 500 | 1.0 | Uppercase-optional, letter-spaced |
| Code | 0.875rem | 400 | 1.6 | Monospace; inline and block |

### Principles

- **Paired editorial typography**: IBM Plex Sans is used for headings and IBM Plex Serif for body text across articles, reports, editorial pages, and technical/data-analysis outputs.
- **Relaxed article line-height**: Article body text uses 1.6–1.7 line-height – significantly more open than typical web text. The goal is reading comfort over scan-ability.
- **Crimson for structural emphasis**: Crimson Brand (`#de1743`) is the typographic accent – applied to links, active headings, and category labels. Avoid bold + crimson simultaneously; the color alone carries weight.
- **Set font globally**: Font should be declared at the root/body level and inherited everywhere. Per-component font overrides break typographic consistency.

### DPBP Chart Typography

Data Pro Budoucí Premiérku charts use **Roboto Condensed** as the working data font. Chart frames use a shared header/body/footer system: title `22px` bold, subtitle `17px`, footer metadata `16px`, value labels around `12px`, and secondary axes around `10.5–11px`. Dense helper labels may go smaller only when needed. Footer metadata is always split into two hard lines: authors on the first line, data sources on the second, both left aligned.

The DataTimes signature belongs to the chart header and is included in the chart area, not pushed into the card margin. Use the inline signature when title/subtitle copy is short; use the stacked two-line signature when a title wraps or the header needs visual balance. The signature text defaults to regular weight; return to bold only when a specific composition needs the extra weight.

## 4. Component Stylings

### InfoBox – Journalistic Callout System

The InfoBox is the most distinctive editorial component. It provides five semantic variants for journalistic context: neutral facts, informational context, warnings/caveats, positive findings, and corrections/errors.

**Default (Key Fact)**
- Left border: Border Cream (`#e8e8dc`)
- Background: Ink Wash (`#f8f6f0`)
- Use for: key facts, supporting data, neutral background information

**Info (Context/Annotation)**
- Left border: Navy Purple (`#6267a3`)
- Background: `#f0f1f8` (light navy tint)
- Use for: methodology notes, definitions, contextual annotations

**Warning (Caveat)**
- Left border: Orange (`#f76800`)
- Background: Orange Tint (`#fff3e8`)
- Use for: data limitations, methodological caveats, important qualifications

**Success (Positive Finding)**
- Left border: Teal (`#0e839e`)
- Background: Teal Tint (`#e5fdfc`)
- Use for: confirmed findings, positive outcomes, verified facts

**Error (Correction)**
- Left border: Crimson Brand (`#de1743`)
- Background: Crimson Tint (`#fff4f6`)
- Use for: corrections, critical warnings, significant errors

InfoBox can be floated right (`float="right"`) – only when there are ≥ 3–4 paragraphs of surrounding text. Content after `<!-- more -->` is collapsed behind a "Číst více" / "Read more" toggle.

**Typography (unified across the whole site)**

InfoBoxes follow the same type split as articles: the **title is sans-serif, the rest of the text is serif**.

- **Title** – a leading bold (`**Titulek.**` at the start of the box) or a Markdown heading (`### Titulek`) – renders in the headings font (`apps/web`: IBM Plex Sans), exactly like article headings.
- **Body** – everything else – renders in the body font (`apps/web`: IBM Plex Serif).
- Implemented once on the shared component, so it applies to **every InfoBox on the site** with no per-article markup: `packages/ui/src/components/InfoBox.tsx` puts a `styles.infoBox` class on the box, and `box.module.css` switches headings and the box's leading `<strong>` to `var(--mantine-font-family-headings)` while the box body keeps `var(--mantine-font-family)`. It uses Mantine's font variables so the shared component follows each app's IBM Plex Sans heading and IBM Plex Serif body defaults.
- **Authoring convention:** start the box with a bold title sentence (`**Rozhovor z roku 2013.** …`) or a heading; the sans-serif switch is automatic. Don't wrap the whole box in bold.

### Buttons

**Primary Brand**
- Background: Crimson Brand (`#de1743`)
- Text: Pure White (`#ffffff`)
- Use for: primary editorial CTAs, subscribe actions

**Teal Subscribe**
- Background: Teal (`#0e839e`)
- Text: Pure White (`#ffffff`)
- Use for: newsletter/subscription actions

**Default / Neutral**
- Background: light gray (framework default)
- Text: standard dark
- Use for: secondary actions, filters, navigation controls

### Article Cards
- Background: Newsprint (`#fdfbf7`)
- Border/shadow: subtle lift – the card should feel like a paper clipping, not a floating UI panel
- Cover image: full-bleed top, proportional crop
- Tag badges: Crimson Brand (`#de1743`) background, white text
- Date: muted gray, locale-formatted (`cs-CZ` or `en-US`)
- Title: slab serif, links in Crimson Brand
- Hover: title link deepens to Crimson Hover (`#c5143c`)

### ArticlesSection – Colored Section Headers
- Full-width coloured band (typically Crimson Brand `#de1743`, but any brand color works)
- Section title: left-aligned, large serif, Pure White (`#ffffff`) text on coloured background
- Arrow decoration: appears automatically for titles ≤ 14 characters – a narrow SVG arrow in Pure White (`#ffffff`)
- Articles grid: 3-column responsive on the right

### Navigation
- Background: Newsprint (`#fdfbf7`) or white
- Logo / wordmark: Crimson Brand
- Links: standard dark text, Crimson Brand on hover/active
- No sticky nav by default – editorial page rhythm prioritized

### TestimonialCard
- Background: Midnight (`#272a59`) – deep navy that reads as editorial gravitas
- Text: Pure White or warm silver
- Radius: ~8px – consistent with card components

### Citation / Blockquote
- Background: Ink Wash (`#f8f6f0`)
- Left or top accent possible
- Serif font, slightly indented – the voice-of-the-editor moment

## 5. Layout Principles

### Spacing System
- Base unit: 4px – scale in multiples: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 48 · 64 · 80
- Article body padding: ~16px standard
- Section vertical rhythm: generous – sections breathe like newspaper spreads (~48–80px between major sections)
- Container widths: ~720px for article content (reading width), ~1100px for article grids

### Grid
- Article grid: 3 columns on desktop, 2 on tablet, 1 on mobile
- Article content: single column, max ~720px centered – optimized for long-form reading
- Section headers: full-width coloured band + constrained content inside

### Whitespace Philosophy
- **Reading rhythm over density**: DataTimes pages are not dashboards. Each article section breathes with generous vertical margins – readers should feel they have space to think.
- **Serif-driven pacing**: The slab serif headlines establish a slower, more deliberate cadence than sans-serif sites. More whitespace is required to balance the visual weight.
- **Editorial hierarchy**: Clear visual breaks between sections, not continuous scrolling soup. Each section announces itself.

### Border Radius
- Tags / badges: pill-shaped (9999px)
- Cards: ~8px
- Buttons: ~4–8px
- InfoBox: no radius – the flat left border is the defining shape
- **Sněmovna.DataTimes and Mandáty.cz – distinct card corner:** unlike standard cards (all 4 corners rounded ~8px), cards in these two projects have one sharp corner (0px) and the remaining three rounded as elsewhere. This is a deliberate visual distinction for these two projects that we preserve – it is not an inconsistency to fix.

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat (0) | No shadow, no border | Page background, inline text |
| Contained (1) | `1px solid #e8e8dc` (Border Cream) | InfoBox borders, card separators |
| Lifted (2) | Subtle box-shadow (e.g. `0 2px 8px rgba(0,0,0,0.08)`) | Article cards, modal surfaces |
| Prominent (3) | Coloured left border (4px solid) | InfoBox – the primary depth signal |

**Shadow Philosophy**: Elevation in the DataTimes system comes primarily from **background color contrast** (Newsprint → Ink Wash → white) and **coloured left borders** on InfoBox components, not from drop shadows. When shadows do appear on article cards, they are subtle lifts – the card should feel like a clipping from a stack of papers, not a floating UI element.

The InfoBox left-border system is the most distinctive depth signal: a 4px solid left border communicates category and importance without any shadow at all. This is the journalistic equivalent of a sidebar rule in print layout.

## 7. Do's and Don'ts

### Do
- Use Newsprint (`#fdfbf7`) as every page and card background – the warm cream tone is the DataTimes personality
- Use Crimson Brand (`#de1743`) as the sole primary action/highlight color – links, headings, badges, and primary buttons only
- Apply InfoBox types semantically: `warning` for caveats, `success` for findings, `error` for corrections, `info` for context
- Use generous body line-height (1.6–1.7) – the reading experience is the product
- Float InfoBox components only when ≥ 3–4 paragraphs of surrounding text exist
- Keep ArticlesSection titles ≤ 14 characters if you want the Arrow decoration
- Reference CSS custom properties or design tokens – never hardcode hex values in component code
- Use Pure White (`#ffffff`) only for text on coloured backgrounds, never as a page/card background

### Don't
- Don't use pure white (`#ffffff`) as a page background – Newsprint (`#fdfbf7`) is warmer and defines the reading environment
- Don't hardcode hex values in component code – reference CSS custom properties or design tokens
- Don't override font at the component level – set it globally and let it inherit
- Don't use decorative palette colors (`brandYellow`, `brandForestGreen`, `brandEmeraldMint`, `brandDeepRed`, `brandCoralRed`, `brandChocolate`) in new components without design sign-off
- Don't float InfoBox right in short articles – it will collide with surrounding text on narrow viewports
- Don't implement a dark variant yet – it is planned but the color system for dark mode has not been designed

## 8. Responsive Behavior

### Breakpoints
| Name | Width | Key Changes |
|------|-------|-------------|
| xs | < 576px | Single column, stacked everything, compact headings |
| sm | 576–768px | Single column, slightly wider reading area |
| md | 768–992px | 2-column article grids begin |
| lg | 992–1200px | 3-column article grids, full section headers |
| xl | > 1200px | Max container width, full editorial layout |

### Collapsing Strategy
- **Article grids**: 3-column → 2-column → 1-column stacked
- **ArticlesSection**: full-width band maintained at all sizes; grid inside collapses
- **InfoBox float**: float is removed on mobile – all InfoBox become full-width block elements
- **Section titles**: scale proportionally; Arrow decoration persists if title ≤ 14 chars
- **Article body**: single-column always – already optimized for reading width

### Touch Targets
- Buttons: minimum ~16px vertical padding for thumb navigation
- Article cards: full card surface is a touch target, not just the title link
- Tag badges: adequate tap area via padding, not just text size

## 9. Agent Prompt Guide

### Quick Color Reference
- Brand / Primary: "Crimson Brand (`#de1743`)"
- Page Background: "Newsprint (`#fdfbf7`)"
- Card Background: "Newsprint (`#fdfbf7`)"
- Subtle Background: "Ink Wash (`#f8f6f0`)"
- Text on coloured bg: "Pure White (`#ffffff`)"
- Standard border: "Border Cream (`#e8e8dc`)"
- Info accent: "Navy Purple (`#6267a3`)"
- Success accent: "Teal (`#0e839e`)"
- Warning accent: "Orange (`#f76800`)"
- Dark surface: "Midnight (`#272a59`)"

### Example Component Prompts
- "Create an article card on Newsprint (`#fdfbf7`) with a full-bleed cover image, a Crimson Brand (`#de1743`) tag badge in pill shape, a slab serif headline that links in Crimson Brand, and muted gray date metadata. Hover deepens the title to `#c5143c`."
- "Design a section header as a full-width Crimson Brand (`#de1743`) band with Pure White (`#ffffff`) serif title text at large size on the left and a 3-column article grid on the right."
- "Build an InfoBox warning with a 4px solid left border in Orange (`#f76800`), background Orange Tint (`#fff3e8`), no border-radius, and standard body text inside."
- "Create a testimonial card on Midnight (`#272a59`) with Pure White serif headline and warm silver body text, ~8px border-radius."
- "Design a subscribe button using Teal (`#0e839e`) background and Pure White text, 8px border-radius."
- "Create an article body section on Newsprint (`#fdfbf7`) with a single centered column (~720px max), IBM Plex Serif body text at 16px and line-height 1.65, with IBM Plex Sans headings. Links in Crimson Brand (`#de1743`). Blockquote uses Ink Wash (`#f8f6f0`) background with a left rule."

### Iteration Guide
1. Always specify which InfoBox type – "InfoBox warning" not "a colored box"
2. Reference color names – "Crimson Brand (`#de1743`)" not "the red"
3. Background is always Newsprint unless it's a dark testimonial surface (Midnight)
4. For text on any coloured background, specify "Pure White (`#ffffff`)" explicitly
5. Use IBM Plex Sans for headings and IBM Plex Serif for body text across all outputs
6. For the Arrow decoration: "show Arrow SVG in Pure White, only if section title is ≤ 14 characters"
7. Dark mode is not yet designed – implement light-mode only for now

---

*Canonical source: color scales in `apps/web/app/providers/ThemeProvider.tsx` · component usage in `packages/ui/DESIGN.md`*

## 10. Charts and Data Visualization – Binding Standard (added 2026-07-09)

**Title highlight (`{text|#color}`) – tight fit (2026-12-10).** The colored strip behind highlighted title words overhangs the letters only slightly (`padding: 0 0.14em` in `apps/web/components/charts/chartText.tsx`); 6 px each side looked too wide (Kateřina). Keep the full font height: a lower strip cuts off white háčky above capitals (Č, Ě) and descenders (p, j). Keep a short preposition with its noun using a non-breaking space (`ve\u00a0Sněmovně`).

### Before you send a chart – mandatory check (added 2026-10-28)

Kateřina, 28. 10. 2026: charts in the UN commission article came out in a grey frame although the no-frame rule
already existed (it was buried as a bar-chart detail further below). These four points apply to **every** chart, any
mark type, and are checked on a real render on desktop **and** at 390 px mobile width before the chart is shown:

1. **No frame around the plot area, ever.** No `view.stroke`, no axis `domain` lines, no `ticks`. Lines in the plot
   are only labelled gridlines (`#d4d4c8`), and only where an axis is needed at all – with direct labels the value
   axis is hidden (`axis: null`). `VegaChartImpl.tsx` sets `config.view.stroke: null` by default since 28. 10. 2026,
   so a frame appears only if a spec asks for it explicitly – don't.
2. **Direct labels: inside the bar when they fit, otherwise right after it.** Decide on the rendered pixel width, not
   on the data value: Vega expression `datum.n / domainMax * width > labelWidthPx` (label width ≈ characters × 7.2 + 18
   px at 12.5 px bold). White text on saturated bars, ink `#101432` on light/grey bars. Several small segments of one
   stacked row share one label after the row („chlapci 237 · dívky 7“). Reference:
   `kontext-2026-10-27-komise-osn-zlociny-proti-lidskosti-na-zapadnim-brehu/_data_pipeline/grafy.py`.
3. **Nothing wraps or gets clipped badly.** Category labels short enough to leave the bars room on mobile (move exact
   periods into the subtitle); non-breaking spaces in thousands (`1 080`), dates (`7. 10. 2023`), number + unit
   (`16 let`, `60 %`) and after one-letter prepositions in title and subtitle; the footer `• data:` line fits on one
   line – link text names the document briefly („Zpráva komise OSN A/81/430“), details go to the subtitle.
4. **No empty band above the footer.** The chart canvas reserves at most the spec `height` + 20 px (component default
   since 28. 10. 2026); don't pad low charts with extra `height`.
5. **Line labels placed in data coordinates collide on mobile.** A direct label at a fixed x/y (e.g. „Likud v průběžném
   součtu“ at x = 8 %) is ~45 % of the plot wide at 375 px, so it runs into lines that are clear on desktop. Put labels
   above a series' peak or below its line where nothing else runs, keep end labels of close series on opposite sides
   (one `baseline: bottom`, the other `baseline: top`), and check where a long label ends at 375 px. Vega line charts
   draw in with an animation – wait a few seconds before judging a screenshot. Reference (29. 10. 2026):
   `volby-izrael-2026-10-27-netanjahu-bez-vetsiny-ukazuje-predikce/_data_pipeline/predikce.py`.

### Pictogram grids – icon charts (added 2026-10-29, approved by Kateřina: "naprosto nádherné")

Icon grids are the preferred form for "X out of 100" statements and for evidence/policy overviews in the DPBP special. Kateřina orders further icon charts as needed, so use this style by default where a share or a count of people is the message.

- **100 icons, 20 per row** (Tabler icons via `@tabler/icons-react`, `size="100%"`, `stroke` 1.6–2), one icon = one person/family/payment/child; max ~100 icons per chart.
- **Two states only:** highlighted = the finding (brand `#de1743`; a lighter `#ffb3c0` for a third state), rest muted (`#d4d4c8` or `#c9c9bd`). Never red against green.
- **The icon says what is counted:** woman (`IconWoman`), family home (`IconHome`), baby carriage (`IconBabyCarriage`), cash (`IconCash`). Same icon for both states, only colour and stroke change.
- **Each row has a plain-language headline** stating the finding ("z každých 100 rodin by o druhém dítěti rozhodla odměna jen u 5"), no jargon like "z 100 milionů zaplatí 5 dítě navíc". Legend below with the same icons, accessible `role="img"` + `aria-label`.
- **Card grids with icons** (`PolicyEvidenceCards`): always an even number of cards (2 × 2, 2 × 3), fixed two-column grid, one column on mobile. Evidence level as three dots. Single-letter prepositions and conjunctions get a non-breaking space (never "a" at a line end).
- **Examples:** `BirthOrderPictogram` (ze 100 žen), `MilionKamJdou` (kam míří milion za druhé dítě), `PolicyEvidenceCards` (co podporuje rodičovství); all in `apps/web/components/dpbp/`.

### Default implementation for a new chart

- Start with `apps/web/components/charts/VegaChart.tsx` / `VegaChartImpl.tsx` for every new chart, regardless of whether its marks are bars, columns, lines, dots or areas. Build a custom renderer only when the interaction or layout cannot be expressed through this shared component.
- Put the chart thesis, subtitle and source in the Vega-Lite spec; the shared component supplies the card, signature, typography, Czech number/date locale, responsive width, unified pointer tooltip and safe viewport-aware positioning.
- For a toggleable series legend, set `_toggle_legend: true` and define the categorical `encoding.color.scale.domain` and `range`. The shared `ChartLegend` hides the same field in marks and tooltips. Do not add a Vega-Lite selection with `bind: "legend"`.
- Toggling a series changes mark visibility only. Axes and scale domains MUST remain fixed unless a visualization explicitly documents a rescaling interaction.
- In selected visualizations, `_legend_inactive_style: "strikethrough"` uses the optional crossed-out inactive label. The default is the quieter `muted` treatment.
- Non-Vega charts must reuse `apps/web/components/charts/ChartLegend.tsx` rather than creating a local legend. The KVIFF charts are the reference implementation.

The Flourish template (see the charts "Presidential Pardons," "Presidents' Foreign Trips") is the model for readability and hierarchy – but it serves as **inspiration and a benchmark, not a cage**. Custom components may take liberties (labels placed directly inside bars, in-chart annotations, interactive elements) as long as they follow the typography and colors below.

### Typographic scale (Roboto Condensed unless noted otherwise; revised 2026-07-10)

| Element | Size | Weight | Color |
|-------|----------|-----|-------|
| Chart title | 20 px | bold | `#1a1a1a` |
| Subtitle (what the chart measures + units + year) | 14 px | regular | `#333333` |
| In-chart data labels (in-bar, at line ends) | 12 px | bold | per background |
| Legend | 12 px | regular | `#333333` |
| Axis labels, values | 10.5 px | regular | `#333333` |
| Small in-chart annotations | 10 px | regular | `#333333` |
| Footer (authors + data) – **two lines: 1. authors, 2. data** | 12 px | regular | `#333333` |
| Absolute minimum (only exceptionally, for small notes) | 8 px | regular | `#333333` |

- **The value axis of horizontal bars must carry headroom in the domain** (`scale.domain` ~25–30% above the max data value), so that neither the longest bar nor its label touches the card's right edge – otherwise they "pop out" on mobile and labels get clipped.
- **Highlighted words in chart titles: only the year, never „v roce“ (added 2026-11-17, Kateřina).** In `{text|#color}` title markup a year gets the color on the number alone: `v roce {1991|#6267a3}`, not `{v roce 1991|…}`. A value phrase may stay highlighted whole (`{81 hrubých měsíčních mezd|#de1743}`).
- **Tooltip look – binding everywhere (added 2026-10-02).** Cream card (`rgba(248,246,240,0.97)`, border `#e8e3d2`, radius 7), **all text ink blue `#101432`** (keys regular, values bold) – values are never colored. The item's identity goes into a **header strip** at the top: background = the item's/series' color, the item name only (no „Země:“ key) in white bold; on light colors (grey „others“, pastels) the strip text is ink blue. Multi-series rows carry a small square swatch (9 px, radius 2) in the series color before the label. Time-series pointer tooltips use an ink-blue strip with the date. Implemented in `VegaChartImpl.tsx` (the first tooltip field becomes the strip). Custom (non-Vega) charts must follow the same look.
- **Custom HTML/SVG charts: real width, real tooltip (added 2026-11-05, Sankey in the coalition article).** A chart embedded via `<HtmlEmbed>` is drawn by its script at the container's actual width (`ResizeObserver`, redraw on resize) so wider screens get longer links/bars while text stays 14 px (12 px on mobile); never just stretch a fixed `viewBox` (that only enlarges the font). Details on hover/tap go into a floating tooltip with the look above (header strip in the item's color, ink-blue rows), never into a white panel under the chart or a colored top border. Touch: show on `pointerdown`, hide on a tap outside any chart (`closest('.dt-…')`, not one stored root – embeds can re-run). Pattern: `volby-cr-2026-11-04-ano-vladne-s-opozici/_data_pipeline/vypocet.py` (Sankey section). Label space is measured from the longest label, not a fixed share of the width; tiny nodes (SOCDEM) get a click/hover area at least as tall as the font; parties are always in alphabetical order (local movements/others last). A chart that needs more room than the reading column gets `<HtmlEmbed … wide />` (`.dt-wide`: bleeds symmetrically into the page margins via `--dt-bleed-pull`, no change on mobile).
- **Tooltip follows what the chart compares (added 2026-10-02).** Decide per chart type what one hover should answer:
  - *Time-series lines/areas* → the shared pointer tooltip (all series for the nearest date) – automatic.
  - *Grouped or stacked columns/bars* → **one tooltip per category** (the whole group/stack), a mini-table with every series in it (e.g. „200–499 obyvatel: Česko 31,9 % (1 992 obcí) · Rakousko 4,6 % (96 obcí)“), never a separate tooltip per bar. Implement as an invisible full-height band layer per category placed above the bars (`fillOpacity` 0, highlighted to ~0.06 `#101432` on hover), with its own pre-formatted rows; name each row after its series – `VegaChartImpl` colors a row with its series color from the `color` scale. Reference: `analyza-2026-10-02-kolik-ma-cesko-obci/_data_pipeline/build_charts.py` → `add_category_band`.
  - *Single-series ranking bars* → per-bar tooltip with value plus context (absolute count, denominator).
  - *Pictogram grids (100 people, unit charts)* → **one tooltip per grid**, never per pictogram (it flickered while moving across the icons; Kateřina 17. 11. 2026). Implement as an invisible rect over the whole 10 × 10 grid (`opacity` 0, color = the highlighted color, so the strip takes it). Block labels stay short – who the red icon is („Starší 65 let“) plus the base („ze 100 lidí“) – never a full sentence repeating the numbers shown under it. Reference: `analyza-2026-11-17-jaci-jsme-byli-jaci-jsme-1989-a-dnes/_data_pipeline/09_sto_lidi.py`.
  - *Pictogram grid layout follows the card width:* the spec can carry `_siroky: {od: 640, spec: {height, layer}}` – on a card at least `od` px wide `VegaChartImpl` swaps those keys in (100-people chart: two 20 × 5 grids side by side instead of 10 × 10, so it is not a narrow strip on desktop; 17. 11. 2026).
  - The shared tooltip wraps a long header strip (never cuts it) and is clamped inside the viewport on every side (8 px margin) – on mobile it used to jump off-screen (`VegaChartImpl.tsx`, 17. 11. 2026).
  - Values in tooltips are pre-formatted in Czech (nbsp thousands, decimal comma, units, „z N“ denominators), not raw field names.
- **Long labels belong in a click-open panel, not a hover tooltip** (Flourish "Popups & panels" pattern): hover shows only the title line plus a "Click for detail" prompt; a click opens a panel with the full content, a close (×) button, and a `rgba(248,246,240,0.95)` background.

- **Background of the whole chart card:** Ink Wash `#f8f6f0` (never `#fdfbf7` – that's the page background).
- **Every chart MUST have:** a title (a thesis, not a description – "Roads take up three times the area solar panels would," not "Comparison of land use"), a subtitle with units and year, and a two-line footer – line 1 `• authors: Kateřina Mahdalová & Michal Škop`, line 2 `• data: [institution]`. Authors in the footer are ALWAYS linked to https://datatimes.cz (the same target as the logo). Footer links are underlined but also `#333333` (never crimson in the footer). Wikipedia is never cited as a source.
- **Series colors:** from the §2 palette. Semantics: Amethyst `#6267a3` / Midnight `#272a59` = history, context, comparison value; Crimson `#de1743` = current state, inflection point, warning. One metric = one color + one highlight.
- **Legend: above the chart, centered, toggleable.** Legend items are square buttons with rounded corners. Use the shared `ChartLegend`; in Vega specs enable it with `_toggle_legend: true`. The optional `strikethrough` inactive style is reserved for cases where a stronger indication of a disabled series improves comprehension.
- **The X-axis title belongs beside the axis** (right-aligned on the value-label row, bold), not on its own line below the chart – it saves vertical space. Watch for collisions with the last value label on narrow screens (fix by omitting the last gridline value).
- **Prefer labels placed directly at the data** (at line ends, inside bars) over a legend and an axis with long names – the chart then reads without eye-jumping.
- **Bar charts: gridlines only, no frame (added 2026-10-20).** Set `config.view.stroke: null`, axis `domain: false`, `ticks: false`, and explicit `axis.values` (e.g. `[0, 20, 40, 60, 80]`) so the only lines are labelled gridlines (`gridColor` `#d4d4c8`). No plot border above the first / below the last bar, no unlabelled line at the domain end (the headroom from the rule above stays invisible), no extra dark zero rule – the 0 gridline is enough. Reference: `volby-cr-2026-10-19-komu-patri-cesko-po-komunalnich-volbach/_data_pipeline/build.py` → `bars`.
- **Ranking bars are sorted from the data, never by a hand-typed list (added 2026-10-20).** Sort categories by the value the chart is about (here the 2026 share, descending, on unrounded values so ties like 1,0 % × 1,0 % resolve correctly). A hard-coded order goes stale as soon as numbers change and puts e.g. Piráti 2,6 % above TOP 09 2,7 %.
- **Maps in articles are React components in `ChartCard`, never a custom iframe (added 2026-10-20).** An iframe/HTML embed has no logo, no authors footer and sits in its own rounded frame. Municipality maps reuse the shared geometry (`volby-cr-2026-09-24-…/obce-geo.json`, faint white municipality borders on `#e9e9dd`, white region lines) – see `ObceStranyMap`, `ObceKandidatkyMap`, and `ObceVoliciMap` (proportional dots per party). Party switch buttons: the active state is beige `#d4d4c8` (background.7) with bold ink text and the party swatch – never an ink-blue fill, which merges with dark party colors (ANO, Piráti, TOP 09). Light party colors (KDU-ČSL `#ffcf02`, grey „místní a ostatní“, nezávislí) disappear on the beige land: give their dots and rings an outline in a darker shade of the same palette scale (KDU-ČSL `#a47d03`, místní `#6267a3`, nezávislí `#4c4f8e`) instead of white. Hover tooltips and the focus outline only where the selected party actually ran – the other municipalities are just the boundary underlay („X tu nekandidovala“ popups are noise).
- **Technical note (Next.js):** write the font as `var(--font-roboto-condensed), Arial, sans-serif` – the literal `'Roboto Condensed'` webfont string fails to load and falls back to Arial. Don't specify fonts inside Vega specs – `VegaChartImpl` supplies them centrally.

### DataTimes.cz logo / signature

Two variants, **never both at once** on a single visualization:

1. **Horizontal** – the text "DataTimes.cz" (IBM Plex Sans, bold) and a dot side by side, vertically centered. Ratio: font size ≈ 0.52× the dot's diameter (30px dot → ~15.5px type). Standard for chart headers, top right (the `ChartSignature` component).
2. **Vertical** – dot above the text, horizontally centered. For narrow/tall layouts (e.g. AttendanceSwarm).

Placement: top right of the chart card (or on the header seam), no frame, no background fill, linked to datatimes.cz.
