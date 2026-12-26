# Self-hosted webfonts

IBM Plex Sans, IBM Plex Serif, Roboto Slab and Roboto Condensed, used by every app in this repo.

**Why:** `next/font/google` downloads fonts during each build. Google sometimes answers with a URL
(`fonts.gstatic.com/l/font?kit=…`) that Next.js 14 cannot parse and the whole build fails with
`TypeError: Cannot read properties of null (reading '1')` in `next/font` (December 2026).
Never import from `next/font/google`.

- `fonts.css` – `@font-face` rules: the same files, weights and unicode ranges Google Fonts serves, plus metric-matched fallbacks.
- `index.ts` – font objects with the same shape as `next/font`; apps re-export them from `app/fonts.ts`.
- `FontPreload.tsx` – preload links for the root layout.

A new weight or script: download the woff2 file here and add its `@font-face` rule.
Italics are not included (the browser slants the upright font, as before).

Licences: IBM Plex and Roboto Condensed – SIL Open Font License 1.1; Roboto Slab – Apache License 2.0.
