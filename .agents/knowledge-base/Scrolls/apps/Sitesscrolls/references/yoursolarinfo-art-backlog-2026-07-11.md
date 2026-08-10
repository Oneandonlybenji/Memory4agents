# yoursolarinfo Art Backlog — 2026-07-11

Lane C worklist for the [Page Asset Hygiene Checklist](../../../checklists/page-assets-checklist-2026-07-11.md) (audit finding F1). Enumerates the **deliberately gated** placeholder media in `sites/yoursolarinfo/public/assets/`, grouped by page so real art can be produced (or the stencils removed) page-by-page.

## Why these don't render
`sites/yoursolarinfo/src/lib/site.mjs` → `isRealAsset()` renders **only** `/assets/sourced/*` plus `solar-rooftop-hero`, `social-preview`, `yoursolarinfo-logo`. Everything under `/assets/diagrams/`, `/assets/lottie/`, and the placeholder `/assets/video/*.webm` is auto-generated stencil/stub art and is skipped ("NOT final art, so we skip them rather than ship wireframes"). Producing a real asset **at the same slot key** (dropped in `/assets/sourced/…` and marked real) makes it render automatically via `primarySlotFor()` — **do NOT relax `isRealAsset()` to ship the stencils.**

## Already real (rendering today) — 15 photos
`public/assets/sourced/` holds 15 licensed/real images (aerial-house-roof, cfpb-hidden-fee, doe-rooftop, nrel-* ×3, family-new-home, happy-homeowner, modern-home, roofing-crew, scam-checklist, smart-thermostat, solar-panels-house, solar-roofs). These carry the current visual load alongside CSS components. **Not part of the backlog.**

## The backlog — 139 gated placeholder assets across ~30 pages

| # | Group | Pages | Placeholder assets | Type | Route to |
|---|---|---|---:|---|---|
| P1 | **Home page** | 1 | 19 | diagram SVG (+ hero poster) | `sites-graphics` |
| P2 | **Hub pages** | 3 (solar / debt / partner) | 6 | diagram SVG | `sites-graphics` |
| P3 | **Evergreen articles** | 9 | 36 | 4 per article: hero, primary-diagram, side-panel, table-support | `sites-graphics` (diagrams) + `sites-images` (heroes) |
| P4 | **Conversion / CTA / contact / legal** | ~5 | 7 | diagram SVG | `sites-graphics` |
| P5 | **State pages** | 10 | 40 | 4 per state: page, competitor-context, conversion-flow, county-map, utility-map | `sites-graphics` (maps/flows) |
| P6 | **Debt audience funnel** | ~5 | 7 | diagram SVG (+ complaint/payment fallbacks) | `sites-graphics` |
| P7 | **Partner audience funnel** | ~7 | 14 | diagram SVG (workflows, routing) | `sites-graphics` |
| P8 | **Lottie animation stubs** | — | 6 | `.json` lottie | `sites-animation` |
| P9 | **Explainer videos** | 4 | 4 `.webm` (+ posters/captions/transcripts staged) | video | video production track |

Totals: 129 diagram SVG + 6 lottie + 4 webm = **139 placeholders**.

### P3 — the 9 evergreen articles (each needs 4 assets)
`compare-solar-quotes`, `homeowner-solar-project-tracker`, `is-solar-worth-it-2026`, `net-metering-utility-bill-credits`, `roof-solar-readiness-checklist`, `solar-financing-options`, `solar-panel-cost-cash-loan-lease-ppa`, `solar-savings-estimator`, `solar-scam-checklist`.

### P5 — the 10 state pages (each needs ~4)
arizona, california, florida, massachusetts, nevada, new-jersey, new-york, texas (+ 2 more in the set). County-map / utility-map assets are data-viz — good candidates for token-driven SVG via `sites-graphics`.

## Recommended production order (by value; refine with real analytics)
1. **P1 Home + P2 Hubs** — entry points, highest impressions (25 assets).
2. **P3 Evergreen articles** — SEO traffic; lead with `is-solar-worth-it-2026`, `solar-panel-cost-…`, `net-metering-…`, `solar-financing-options` (36 assets).
3. **P4 Conversion/CTA/contact** — small but conversion-critical (7 assets).
4. **P5 State pages** — long-tail SEO volume; county/utility maps scale well as generated SVG (40 assets).
5. **P6 Debt + P7 Partner funnels** — narrower audiences (21 assets).
6. **P8 Lottie + P9 Video** — motion/video; defer, needs a media track (10 assets).

## Per-page verdict (fill as produced)
For each page group above, the decision is **produce real art** (drop in `/assets/sourced/…` at the slot key, mark real) **OR delete that group's stencils**. Keeping a stencil is fine short-term (it simply doesn't render) but should not linger unresolved. This is a content-production track for the `sites-graphics` / `sites-images` / `sites-animation` skills — it is **not** code cleanup and cannot be finished by a code agent.
