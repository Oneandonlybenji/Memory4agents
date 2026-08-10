# Page Asset Index — sites / apps / tool

_Generated 2026-07-11 · branch `leadcaravan/sites-animation-improvements`_

A cross-reference of static/media assets (images, video, fonts, icons, lottie) that live in the standalone marketing **sites/**, the in-app product surfaces **apps/**, and the containerized microtools **tool/** — mapped to the page/layout/component/CSS files that reference them.

## How this was built & how to read it

- **Scanned file types (assets):** `png jpg jpeg svg webp avif gif mp4 webm woff woff2 ttf otf ico lottie`.

- **Scanned for references (pages):** `.astro .tsx .jsx .html .vue .svelte .mdx .md .ts .mjs .js` **and stylesheets** `.css .scss .sass .less` (fonts, `background-image`, `mask` SVGs are referenced only from CSS).

- Excluded from the walk: `node_modules`, `.next`, `dist`, `.turbo`, `build`, `out`, `.astro` (generated/vendored build output); `browser-proof/` and `scrolls/` (QA screenshots & checklist artifacts, not page assets); and template scaffolds (`_starter-template`, `micro-app-template`) whose assets are boilerplate copies, not real pages.

- **"No literal reference"** ≠ definitively unused. The matcher only catches literal string references by **basename**. Assets pulled in via template strings, `import.meta.glob`, Astro `<Image>` imports, or config-driven paths won't match, and duplicate basenames within one surface are treated as one. Treat this column as *a lead to investigate*, **not** a delete-list.

- **Vendored / imported-prototype assets** — hash-named files (`a1b2…f9.png`) and everything inside imported Figma-community prototype folders (`… (Community)/…`) — are collapsed to a per-source count instead of listed individually. These are bundler-imported, not first-party page art.


## Summary

_"No literal ref" counts **intentional** (non-bundle) assets only; hash-named bundle dumps are counted separately since they're imported by the bundler, not by string reference._

| Area | Surfaces | Intentional assets | Referenced | No literal ref | Bundle dumps | Pages scanned |
|---|--:|--:|--:|--:|--:|--:|
| **sites/** | 6 | 178 | 52 | 126 | 0 | 37 |
| **apps/** | 3 | 14 | 14 | 0 | 3 | 359 |
| **tool/** | 3 | 0 | 0 | 0 | 230 | 222 |
| **Total** | **12** | **192** | **66** | **126** | **233** | **618** |

## sites/ — standalone marketing sites

Astro sites served as static `dist/`; assets live in each site's `public/` (served at web root, e.g. `/assets/logo.svg`).


### `sites/bookwithbenji`

**4 intentional assets** (2×svg · 1×png · 1×woff2) · 4 referenced · 0 no literal ref · 3 page/style files scanned


| Asset | Type | Referenced by |
|---|---|---|
| `public/assets/booking-hero-v2.png` | png | `public/site-config.js`, `public/styles.css`, `src/layouts/BaseLayout.astro` |
| `public/assets/favicon.svg` | svg | `src/layouts/BaseLayout.astro` |
| `public/assets/fonts/space-grotesk-latin.woff2` | woff2 | `public/styles.css`, `src/layouts/BaseLayout.astro` |
| `public/assets/hero-pattern.svg` | svg | `public/styles.css` |

### `sites/keystroke-lock`

**6 intentional assets** (5×png · 1×svg) · 6 referenced · 0 no literal ref · 6 page/style files scanned


| Asset | Type | Referenced by |
|---|---|---|
| `public/assets/favicon.svg` | svg | `README.md` |
| `public/assets/sourced/app-icon.png` | png | `src/layouts/BaseLayout.astro` |
| `public/assets/sourced/hero-phone.png` | png | `src/data/site.ts` |
| `public/assets/sourced/keystroke-lock-logo.png` | png | `src/data/site.ts` |
| `public/assets/sourced/keystroke-lock-wordmark.png` | png | `src/data/site.ts` |
| `public/assets/sourced/shield-icon.png` | png | `src/components/CTA.astro`, `src/pages/download.astro` |

### `sites/leadcarvan`

**5 intentional assets** (3×svg · 1×woff2 · 1×jpg) · 5 referenced · 0 no literal ref · 9 page/style files scanned


| Asset | Type | Referenced by |
|---|---|---|
| `public/assets/favicon.svg` | svg | `src/layouts/BaseLayout.astro` |
| `public/assets/fonts/space-grotesk-latin.woff2` | woff2 | `public/styles.css`, `src/layouts/BaseLayout.astro` |
| `public/assets/hero-pattern.svg` | svg | `public/styles.css` |
| `public/assets/logo.svg` | svg | `src/components/SiteFooter.astro`, `src/components/SiteHeader.astro`, `src/layouts/BaseLayout.astro`, `src/pages/forgot-password.astro`, `src/pages/login.astro`, `src/payment-footer.test.ts` |
| `public/assets/social-preview.jpg` | jpg | `public/site-config.js`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro` |

### `sites/oneandonlybenji`

**5 intentional assets** (2×woff2 · 1×png · 1×jpg · 1×svg) · 5 referenced · 0 no literal ref · 7 page/style files scanned


| Asset | Type | Referenced by |
|---|---|---|
| `public/assets/brand-hero-v2.png` | png | `public/styles.css`, `site-config.js`, `src/layouts/BaseLayout.astro` |
| `public/assets/brand-hero.jpg` | jpg | `PERSONAL_BRAND_BUILDOUT_PLAN.md` |
| `public/assets/favicon.svg` | svg | `src/layouts/BaseLayout.astro` |
| `public/assets/fonts/fraunces-latin.woff2` | woff2 | `public/styles.css`, `src/layouts/BaseLayout.astro` |
| `public/assets/fonts/space-grotesk-latin.woff2` | woff2 | `public/styles.css`, `src/layouts/BaseLayout.astro` |

### `sites/yourhvacinfo`

**2 intentional assets** (1×jpg · 1×svg) · 2 referenced · 0 no literal ref · 1 page/style files scanned


| Asset | Type | Referenced by |
|---|---|---|
| `public/assets/social-preview.jpg` | jpg | `site-config.mjs` |
| `public/assets/yourhvacinfo-logo.svg` | svg | `site-config.mjs` |

### `sites/yoursolarinfo`

**156 intentional assets** (134×svg · 15×jpg · 4×webm · 3×png) · 30 referenced · 126 no literal ref · 11 page/style files scanned


⚠️ **Most of the 126 "no literal ref" here are intentional, not dead.** `src/lib/site.mjs` → `isRealAsset()` deliberately **skips** everything under `/assets/diagrams/`, the lottie stubs, and the placeholder explainer videos ("auto-generated stencil SVGs … NOT final art, so we skip them rather than ship wireframes"). Only `/assets/sourced/*` plus `solar-rooftop-hero`, `social-preview`, `yoursolarinfo-logo` actually render. So this surface's assets are mostly staged placeholders awaiting real art — treat the list as an **art-backlog**, not a cleanup target.


| Asset | Type | Referenced by |
|---|---|---|
| `public/assets/diagrams/article-compare-solar-quotes-hero.svg` | svg | `scripts/check-paid-campaign-brief.mjs` |
| `public/assets/diagrams/article-compare-solar-quotes-primary-diagram-fallback.svg` | svg | `scripts/check-paid-campaign-brief.mjs` |
| `public/assets/diagrams/article-compare-solar-quotes-side-panel-visual.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-compare-solar-quotes-table-support.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-homeowner-solar-project-tracker-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-homeowner-solar-project-tracker-primary-diagram.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-homeowner-solar-project-tracker-side-panel-visual.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-homeowner-solar-project-tracker-table-support.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-is-solar-worth-it-2026-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-is-solar-worth-it-2026-primary-diagram.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-is-solar-worth-it-2026-side-panel-visual.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-is-solar-worth-it-2026-table-support.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-net-metering-utility-bill-credits-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-net-metering-utility-bill-credits-primary-diagram-fallback.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-net-metering-utility-bill-credits-side-panel-visual.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-net-metering-utility-bill-credits-table-support.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-roof-solar-readiness-checklist-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-roof-solar-readiness-checklist-primary-diagram.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-roof-solar-readiness-checklist-side-panel-visual.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-roof-solar-readiness-checklist-table-support.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-solar-financing-options-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-solar-financing-options-primary-diagram.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-solar-financing-options-side-panel-visual.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-solar-financing-options-table-support.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-solar-panel-cost-cash-loan-lease-ppa-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-solar-panel-cost-cash-loan-lease-ppa-primary-diagram.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-solar-panel-cost-cash-loan-lease-ppa-side-panel-visual.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-solar-panel-cost-cash-loan-lease-ppa-table-support.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-solar-savings-estimator-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-solar-savings-estimator-primary-diagram.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-solar-savings-estimator-side-panel-visual.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-solar-savings-estimator-table-support.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-solar-scam-checklist-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-solar-scam-checklist-primary-diagram.svg` | svg | `scripts/check-paid-campaign-brief.mjs` |
| `public/assets/diagrams/article-solar-scam-checklist-side-panel-visual.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/article-solar-scam-checklist-table-support.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/contact-consent-flow.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/contact-intent-selector.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/cta-debt-supporting-visual.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/cta-homeowner-supporting-visual.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/cta-partner-supporting-visual.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/debt-file-solar-complaints-complaint-routing-fallback.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/debt-hidden-dealer-fees-solar-loans-payment-change-fallback.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/debt-installer-went-out-of-business-warranty-split.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/debt-misled-about-solar-loan-document-flow.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/debt-pace-solar-liens-property-tax-payments-pace-lien.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/debt-solar-contract-document-checklist-required-documents.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/debt-solar-loan-payment-jump-after-tax-credit-payment-change-fallback.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/disclosure-referral-model.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/home-documents-review-flow.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/home-finance-cash.svg` | svg | `scripts/check-paid-campaign-brief.mjs` |
| `public/assets/diagrams/home-finance-lease-ppa.svg` | svg | `scripts/check-paid-campaign-brief.mjs` |
| `public/assets/diagrams/home-finance-loan.svg` | svg | `scripts/check-paid-campaign-brief.mjs` |
| `public/assets/diagrams/home-finance-pace.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/home-fit-roof-utility.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/home-hero-poster.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/home-path-debt-review.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/home-path-homeowner.svg` | svg | `check-website-finish.mjs` |
| `public/assets/diagrams/home-path-installer-partner.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/home-red-flags-document-warning.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/home-source-cfpb.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/home-source-doe.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/home-source-ftc.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/home-source-irs.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/home-trust-financing-clarity.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/home-trust-no-hype.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/home-trust-quote-comparison.svg` | svg | `scripts/check-paid-campaign-brief.mjs` |
| `public/assets/diagrams/home-trust-source-backed.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/hub-debt-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/hub-partner-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/hub-solar-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/hub-solar-savings-factors.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/hub-solar-start-card-homeowner.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/hub-solar-state-grid.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/legal-brand-trust.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/partner-application-preflight.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/partner-application-required-fields.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/partner-application-verification.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/partner-compliance-requirements-review-flow.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/partner-lead-qualification-standards-scorecard.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/partner-partner-fit-review-scorecard.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/partner-partner-fit-review-workflow.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/partner-program-workflow.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/partner-sample-consumer-journey-lead-handoff-workflow-fallback.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/partner-territory-routing-response-sla-routing-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/partner-workflow-compliance-review.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/partner-workflow-lead-handoff.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/partner-workflow-qa-scorecard.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/partner-workflow-territory-routing.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-arizona-competitor-context.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-arizona-conversion-flow.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-arizona-county-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-arizona-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-arizona-utility-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-california-competitor-context.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-california-conversion-flow.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-california-county-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-california-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-california-utility-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-florida-competitor-context.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-florida-conversion-flow.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-florida-county-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-florida-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-florida-utility-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-massachusetts-competitor-context.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-massachusetts-conversion-flow.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-massachusetts-county-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-massachusetts-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-massachusetts-utility-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-nevada-competitor-context.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-nevada-conversion-flow.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-nevada-county-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-nevada-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-nevada-utility-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-new-jersey-competitor-context.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-new-jersey-conversion-flow.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-new-jersey-county-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-new-jersey-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-new-jersey-utility-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-new-york-competitor-context.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-new-york-conversion-flow.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-new-york-county-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-new-york-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-new-york-utility-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-texas-competitor-context.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-texas-conversion-flow.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-texas-county-map.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-texas-hero.svg` | svg | — _no literal ref_ |
| `public/assets/diagrams/state-texas-utility-map.svg` | svg | — _no literal ref_ |
| `public/assets/social-preview.jpg` | jpg | `design-system-project-sheet.css`, `public/design-system-project-sheet.css`, `site-config.mjs`, `site-config.ts` |
| `public/assets/solar-rooftop-hero.jpg` | jpg | `check-browser-render.mjs`, `check-website-finish.mjs`, `design-system-project-sheet.css`, `public/design-system-project-sheet.css`, `site-config.mjs`, `site-config.ts` |
| `public/assets/solar-rooftop-hero.png` | png | — _no literal ref_ |
| `public/assets/sourced/aerial-house-roof-suitability.jpg` | jpg | `site-config.mjs`, `site-config.ts` |
| `public/assets/sourced/cfpb-solar-financing-hidden-fee.png` | png | `check-website-finish.mjs`, `site-config.mjs`, `site-config.ts` |
| `public/assets/sourced/debt-consultation-review.jpg` | jpg | `site-config.mjs`, `site-config.ts` |
| `public/assets/sourced/doe-rooftop-solar-sunset.jpg` | jpg | `check-website-finish.mjs`, `site-config.mjs`, `site-config.ts` |
| `public/assets/sourced/family-new-home-keys.jpg` | jpg | `site-config.mjs`, `site-config.ts` |
| `public/assets/sourced/happy-homeowner-living-room.jpg` | jpg | `site-config.mjs`, `site-config.ts` |
| `public/assets/sourced/modern-home-exterior.jpg` | jpg | `site-config.mjs`, `site-config.ts` |
| `public/assets/sourced/nrel-residential-solar-anchorage.jpg` | jpg | `check-website-finish.mjs`, `site-config.mjs`, `site-config.ts` |
| `public/assets/sourced/nrel-rsf-solar-installation.jpg` | jpg | `check-website-finish.mjs`, `site-config.mjs`, `site-config.ts` |
| `public/assets/sourced/nrel-solar-sunflowers.png` | png | — _no literal ref_ |
| `public/assets/sourced/roofing-crew-safety.jpg` | jpg | `site-config.mjs`, `site-config.ts` |
| `public/assets/sourced/scam-checklist-tablet.jpg` | jpg | `site-config.mjs`, `site-config.ts` |
| `public/assets/sourced/smart-thermostat-home-wall.jpg` | jpg | `site-config.mjs`, `site-config.ts` |
| `public/assets/sourced/solar-panels-house-roof.jpg` | jpg | `site-config.mjs`, `site-config.ts` |
| `public/assets/sourced/solar-roofs-blue-sky.jpg` | jpg | `site-config.mjs`, `site-config.ts` |
| `public/assets/video/contact-path-explainer-video-poster.svg` | svg | — _no literal ref_ |
| `public/assets/video/contact-path-explainer-video.webm` | webm | `scripts/create-video-assets.mjs` |
| `public/assets/video/debt-document-review-video-poster.svg` | svg | `check-website-finish.mjs` |
| `public/assets/video/debt-document-review-video.webm` | webm | `check-website-finish.mjs`, `scripts/create-video-assets.mjs` |
| `public/assets/video/home-hero-video-poster.svg` | svg | — _no literal ref_ |
| `public/assets/video/home-hero-video.webm` | webm | `scripts/create-video-assets.mjs` |
| `public/assets/video/partner-program-video-poster.svg` | svg | — _no literal ref_ |
| `public/assets/video/partner-program-video.webm` | webm | `scripts/create-video-assets.mjs` |
| `public/assets/yoursolarinfo-logo.svg` | svg | `README.md`, `check-website-finish.mjs`, `design-system-project-sheet.css`, `public/design-system-project-sheet.css`, `site-config.mjs`, `site-config.ts` |

## apps/ — in-app product surfaces

Next.js / React app surfaces. Assets in each app's `public/` are served at the app route root.


### `apps/app-shell-app`

**14 intentional assets** (9×svg · 2×jpeg · 1×ico · 1×woff2 · 1×jpg) · 14 referenced · 0 no literal ref · 1 bundle dumps · 321 page/style files scanned


> ⤷ plus **1 vendored / imported-prototype assets** collapsed from: `src/sandbox/src/assets/` (1)


| Asset | Type | Referenced by |
|---|---|---|
| `platform/public-ui/src/assets/lander-backdrop.jpeg` | jpeg | `platform/public-ui/src/HeroBackdrop.tsx`, `src/app/components/HeroBackdrop.tsx` |
| `src/app/components/assets/lander-backdrop.jpeg` | jpeg | `platform/public-ui/src/HeroBackdrop.tsx`, `src/app/components/HeroBackdrop.tsx` |
| `src/app/favicon.ico` | ico | `shell_pages/DesignSystemPage.tsx`, `shell_pages/IDEPage.tsx`, `src/app/api/claude/chat-plugin/manifest/route.ts`, `src/app/api/gemini/chat-plugin/manifest/route.ts`, `src/app/api/openai/chat-plugin/manifest/route.ts`, `src/app/proxy.ts` …(+2) |
| `src/sandbox/public/avatars/alex.svg` | svg | `src/sandbox/src/pages/core/BlogPostPage.tsx` |
| `src/sandbox/public/avatars/david.svg` | svg | `src/sandbox/src/pages/core/BlogPostPage.tsx`, `src/sandbox/src/pages/traffic/ProductsPage.tsx` |
| `src/sandbox/public/avatars/emily.svg` | svg | `src/sandbox/src/pages/core/BlogPostPage.tsx`, `src/sandbox/src/pages/traffic/ProductsPage.tsx` |
| `src/sandbox/public/avatars/michael.svg` | svg | `src/sandbox/src/pages/core/BlogPostPage.tsx` |
| `src/sandbox/public/avatars/press.svg` | svg | `src/sandbox/src/pages/core/BlogPostPage.tsx` |
| `src/sandbox/public/avatars/sarah.svg` | svg | `src/sandbox/src/pages/core/BlogPostPage.tsx`, `src/sandbox/src/pages/traffic/ProductsPage.tsx` |
| `src/sandbox/public/leadcarvan-assets/favicon.svg` | svg | `src/sandbox/src/pages/core/LeadCaravanStylePage.tsx` |
| `src/sandbox/public/leadcarvan-assets/fonts/space-grotesk-latin.woff2` | woff2 | `src/sandbox/src/pages/core/LeadCaravanStylePage.tsx` |
| `src/sandbox/public/leadcarvan-assets/hero-pattern.svg` | svg | `src/sandbox/src/pages/core/LeadCaravanStylePage.tsx` |
| `src/sandbox/public/leadcarvan-assets/logo.svg` | svg | `src/sandbox/src/pages/core/LeadCaravanStylePage.tsx` |
| `src/sandbox/public/leadcarvan-assets/social-preview.jpg` | jpg | `src/sandbox/src/pages/core/LeadCaravanStylePage.tsx` |

### `apps/chat-app`

**0 intentional assets** (—) · 0 referenced · 0 no literal ref · 1 bundle dumps · 29 page/style files scanned


> ⤷ plus **1 vendored / imported-prototype assets** collapsed from: `public/figma-assets/` (1)


_No intentional (non-bundle) asset files._


### `apps/tech-app`

**0 intentional assets** (—) · 0 referenced · 0 no literal ref · 1 bundle dumps · 9 page/style files scanned


> ⤷ plus **1 vendored / imported-prototype assets** collapsed from: `src/assets/` (1)


_No intentional (non-bundle) asset files._


## tool/ — containerized microtools

Each `tool/<name>` maps 1:1 to a Docker container. Many carry imported-prototype bundle assets (collapsed below).


### `tool/game`

**0 intentional assets** (—) · 0 referenced · 0 no literal ref · 127 bundle dumps · 94 page/style files scanned


> ⤷ plus **127 vendored / imported-prototype assets** collapsed from: `game-interactive/Tarot Reading Web App (Community)/` (80), `Genshin Impact TCG (Community)/` (22), `game-interactive/FrankenFigs (Community)/` (19), `game-interactive/Card Stack (Community)/` (5), `game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/` (1)


_No intentional (non-bundle) asset files._


### `tool/roadmap`

**0 intentional assets** (—) · 0 referenced · 0 no literal ref · 19 bundle dumps · 70 page/style files scanned


> ⤷ plus **19 vendored / imported-prototype assets** collapsed from: `editor-workbench/FigPals Filters (Community)/` (13), `editor-workbench/180-Degree Product Rotation Viewer (Community)/` (3), `editor-workbench/ASCII GEN 0.1 (Community)/` (3)


_No intentional (non-bundle) asset files._


### `tool/shell-apps`

**0 intentional assets** (—) · 0 referenced · 0 no literal ref · 84 bundle dumps · 58 page/style files scanned


> ⤷ plus **84 vendored / imported-prototype assets** collapsed from: `public-frontend/Digital magazine generator (Community)/` (74), `public-frontend/Instagram Profile Mockup (Community)/` (4), `public-frontend/تطبيق جديد (Community)/` (3), `public-frontend/Glassy Blue Crystal Search Bar (Community)/` (2), `public-frontend/Tooltip Onboarding Flow (Community)/` (1)


_No intentional (non-bundle) asset files._


---

**Regenerate** (from repo root; scripts live next to this report under `scripts-and-tools/`):

```bash
D=.agents/reports/frontend-and-design
# 1. extract all asset references from source + stylesheets
grep -rHoiE --include='*.astro' --include='*.tsx' --include='*.jsx' --include='*.html' \
  --include='*.vue' --include='*.svelte' --include='*.mdx' --include='*.md' --include='*.ts' \
  --include='*.mjs' --include='*.js' --include='*.css' --include='*.scss' --include='*.sass' --include='*.less' \
  --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=.next --exclude-dir=build \
  --exclude-dir=out --exclude-dir=.astro --exclude-dir=.turbo --exclude-dir=.git \
  -E "[^\"'\`()[:space:]]*\.(png|jpe?g|svg|webp|avif|gif|mp4|webm|woff2?|ttf|otf|ico|lottie)" \
  sites apps tool > /tmp/refs.txt
# 2. correlate assets<->refs  3. render this markdown
python3 $D/scripts-and-tools/scan_assets.py /tmp/refs.txt /tmp/assets.json
python3 $D/scripts-and-tools/gen_report.py /tmp/assets.json $D/PAGE_ASSET_INDEX_2026-07-11.md
```

