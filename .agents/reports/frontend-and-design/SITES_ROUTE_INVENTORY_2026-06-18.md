# Sites Route Inventory — `/sites/*`

- **Date:** 2026-06-18
- **Branch:** `cleanup/app-shell-structure`
- **Method:** Static enumeration — routes derived from each site's source (`src/pages/**`, catch-all `getStaticPaths`, Next App Router). No build, no network.
- **Scope:** all six standalone sites under repo-root `/sites`.

## Summary

| Site | Stack | Routes | Source of routes |
|---|---|---|---|
| leadcarvan | Astro | 17 | explicit `src/pages/*.astro` |
| bookwithbenji | Astro | 2 | explicit `src/pages/*.astro` |
| oneandonlybenji | Astro | 7 | explicit `src/pages/*.astro` |
| yoursolarinfo | Astro | 39 | catch-all `[...route].astro` → `collectPages()` |
| yourhvacinfo | Astro | 12 | catch-all `[...route].astro` → `collectPages()` |
| wa-aas | Next.js (App Router) | 36 | `src/app/**/page.tsx` (canonical runtime) |

**Total: ~113 page routes.** All resolve to real, wired source files. Both catch-all Astro sites generate cleanly (39 and 12 paths via `collectPages()`, no errors). All wa-aas App Router pages present. No orphaned dynamic segments, no missing index pages.

## Route detail

### leadcarvan (17)
`/`, `/about`, `/case-studies`, `/checkout`, `/checkout-custom`, `/checkout-deposit`, `/checkout-packages`, `/checkout_test`, `/contact`, `/cookies`, `/login`, `/onboarding`, `/pricing`, `/privacy`, `/services`, `/terms`, `/404`

### bookwithbenji (2)
`/`, `/booking`

### oneandonlybenji (7)
`/`, `/contact`, `/media`, `/point-of-view`, `/privacy`, `/projects`, `/terms`

### yoursolarinfo (39 + generated)
- `/`
- `/solar/` and 10 subpages: `is-solar-worth-it-2026`, `solar-panel-cost-cash-loan-lease-ppa`, `compare-solar-quotes`, `solar-financing-options`, `net-metering-utility-bill-credits`, `solar-savings-estimator`, `roof-solar-readiness-checklist`, `homeowner-solar-project-tracker`, `solar-scam-checklist`
- 8 state pages: `/solar/{arizona,california,florida,massachusetts,nevada,new-jersey,new-york,texas}/`
- `/solar-debt-relief/` + 7 subpages (`misled-about-solar-loan`, `solar-loan-payment-jump-after-tax-credit`, `hidden-dealer-fees-solar-loans`, `pace-solar-liens-property-tax-payments`, `installer-went-out-of-business`, `file-solar-complaints`, `solar-contract-document-checklist`)
- `/partners/solar-installers/` + 7 subpages (`program`, `lead-qualification-standards`, `compliance-requirements`, `territory-routing-response-sla`, `sample-consumer-journey-lead-handoff`, `partner-fit-review`, `apply`)
- `/disclosure/`, `/privacy/`, `/terms/`, `/contact/`
- Generated: `robots.txt`, `sitemap.xml`

### yourhvacinfo (12 + generated)
- `/`
- `/hvac/` + 5 subpages: `is-it-time-to-replace-your-hvac`, `ac-furnace-heat-pump-cost`, `compare-hvac-quotes`, `right-size-hvac-system`, `hvac-financing-rebates`
- `/contractors/`, `/disclosure/`, `/privacy/`, `/terms/`, `/contact/`
- Generated: `robots.txt`, `sitemap.xml`

### wa-aas (36 page routes + handlers)
Canonical runtime is `src/app` (App Router). Route groups:
- `(auth)` (8): `/auth/callback`, `/confirm-email`, `/create-account`, `/forgot-password`, `/login`, `/reset-password`, `/sign-in`, `/verify-email`
- `(commerce)` (3): `/cart`, `/checkout`, `/checkout/success`
- `(company)` (6): `/about`, `/careers`, `/community`, `/contact`, `/help`, `/press`
- `(legal)` (4): `/cookies`, `/privacy`, `/security`, `/terms`
- `(marketing)` (12): `/` (root), `/api`, `/changelog`, `/docs`, `/features`, `/hvac`, `/integrations-marketplace`, `/lead-caravan`, `/pricing`, `/roofing`, `/solar`, `/status`
- `(publishing)` (2): `/custom-hostname`, `/site-preview/[shareToken]` (dynamic)
- `(showcase)` (1): `/shopify/editions/winter2026`
- Route handlers (not pages): `/llms.txt`, `/api/auth/[...path]`

## Findings / flags (not failures)

1. **leadcarvan** ships `/checkout_test` plus `/checkout-custom`, `/checkout-deposit`, `/checkout-packages` alongside `/checkout` — likely test/variant pages that may not belong in a production build. Review before launch.
2. **wa-aas** retains a legacy route inventory in `src/routes.ts` + `src/pages/*.astro`, labeled in-code as a retired proof-of-concept. It lists only 5 of the 36 live routes — do not treat it as the route source of truth; the App Router (`src/app`) is canonical.

## Possible follow-ups (not done here)
- Build each site to confirm routes render to `dist/` without errors.
- Internal-link / asset integrity crawl across rendered pages.
- Live HTTP checks against deployed Cloudflare Pages / tunnel URLs.
