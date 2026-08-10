# Design — Your Solar Info

A locked design system for this site. Every page redesign reads this file before
emitting code. The site is **template-driven**: all routes render from
`src/lib/site.mjs` and the styling lives in `public/styles.css` +
`public/design-system-project-sheet.css` (tokens) + `public/tokens.css` (primitives).
Do not regenerate per page — extend or amend this file when the system needs to grow.

## Genre
editorial — the site's product is trustworthy, source-backed education. Long-form
guides, citations, and disclosure-first conversion. Clean, warm, calm; not hype-y.

## Macrostructure family
- **Marketing / hub pages** (`/`, `/solar/`, `/solar-debt-relief/`, `/partners/solar-installers/`):
  Stat-Led bands — hero, then alternating section bands (plain → tinted → dark)
  carrying card grids, with a high-contrast dark CTA band near the end.
- **Article / content pages** (homeowner, state, debt, partner articles):
  Long Document — typographic hero, sticky related-links aside, structured body
  using callouts, tables, and check lists instead of walls of prose.
- **Policy pages** (`/disclosure/`, `/privacy/`, `/terms/`, `/contact/`):
  Typography-only. No decorative media. Clean type carries trust.

## Theme (kept from existing brand, sun promoted)
Light scheme. Primary is teal; the amber **sun** is promoted from a badge-only
token to a real secondary accent (eyebrow rules, callout edges, stat values, CTA).

- `--page`    cool sky→emerald wash (existing)
- `--surface` white
- `--surface-soft` emerald-tinted (tinted bands)
- `--ink`     teal-950
- `--accent`  teal-700 / `--accent-strong` teal-800 (primary CTA, links)
- `--sun` amber-400 / `--ysi-color-sun-strong` amber-700 (secondary accent, on light)
- `--ysi-color-band-ink` teal-950 (dark bands + CTA), text emerald-50

## Typography
- Display: warm serif, weight 600, style normal (roman — never italic headers).
  Applied to h1/h2/h3. Self-contained system stack — `--ysi-font-display:
  Fraunces, "Iowan Old Style", Georgia, ui-serif, serif`. These vendored sites
  must stay self-contained (no external font CDN — see `sites-design-system`
  skill), so the stack degrades to system serifs. To brand the display face,
  self-host Fraunces via `@font-face` in styles.css (mirroring how leadcarvan
  self-hosts Space Grotesk) — do NOT add a fonts.googleapis.com `<link>`.
- Body: **Inter**, named-with-system-fallback (`--font-sans`), no external load.
- Display tracking: -0.01em on hero (h1); 0 elsewhere.
- Type scale anchor: hero `--ysi-type-hero-title` = display-md (4rem desktop).

## Spacing
Existing 4-pt `--space-*` scale in `tokens.css`. Use named tokens, never raw values.

## Motion
- Easing: `--ysi-ease-out: cubic-bezier(0.16, 1, 0.3, 1)` for hover lifts.
- Reveal pattern: none (no scroll choreography). Hover only.
- Card hover: `translateY(-2px)` + raised shadow, `--ysi-motion-hover` 200ms.
- Reduced-motion: all transforms collapse to none (already wired).

## Microinteractions stance
- Silent success; no celebratory toasts.
- Card/CTA hover lift only. Focus rings instant, never animated, ≥3:1 contrast.

## CTA voice
- Primary: solid `--accent` fill, white text, `--ysi-radius`, weight extrabold.
- Secondary: white fill, `--line` border, `--accent-strong` text.
- The page-level CTA band is **dark** (`--ysi-color-band-ink`) so conversion
  moments read as landmarks, with the primary button as the brightest element.

## What pages MUST share
- The wordmark, the teal accent + its placement, the sun secondary accent.
- Fraunces (display) + Inter (body).
- CTA voice (button shape, radius, padding).
- Section rhythm: eyebrow (uppercase, sun or accent) → display heading.

## What pages MAY differ on
- Macrostructure within the family above.
- Which band treatments alternate down a given page.
- Whether a real sourced photo is present (only the 5 `/assets/sourced/` photos
  and the root hero are real; auto-generated `/assets/diagrams|lottie|video`
  placeholders are NOT rendered — see below).

## Imagery rule (critical)
Only **real, attributed assets** render: the 5 `/assets/sourced/` photos
(NREL/DOE/CFPB, public-domain) and the root hero/logo. The ~120 auto-generated
stencil SVGs under `/assets/diagrams/`, the lottie stubs, and the placeholder
explainer videos are **not rendered** — `mediaSlot()` skips them. Real structured
CSS components (callouts, stat presentation, checklists, tables) carry the visual
load instead of placeholder art. Never ship a stencil as final art.
