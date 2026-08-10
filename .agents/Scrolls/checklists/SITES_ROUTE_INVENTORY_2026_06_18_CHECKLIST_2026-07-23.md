---
status: active
source-report: .agents/reports/frontend-and-design/SITES_ROUTE_INVENTORY_2026-06-18.md
source-basename: SITES_ROUTE_INVENTORY_2026-06-18.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/SITES_ROUTE_INVENTORY_2026_06_18_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# SITES_ROUTE_INVENTORY_2026_06_18 — execution checklist

Source report: `SITES_ROUTE_INVENTORY_2026-06-18.md` (`.agents/reports/frontend-and-design/SITES_ROUTE_INVENTORY_2026-06-18.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Sites Route Inventory — `/sites/*` — sections: Summary; Route detail; Findings / flags (not failures); Possible follow-ups (not done here).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/all-apps-tools-sites-route-asset-index-audit-2026-07-15.md` — 7/7 done (100%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/SITES_ROUTE_INVENTORY_2026-06-18.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Route detail

- [ ] Assess & close: `/solar/` and 10 subpages: `is-solar-worth-it-2026`, `solar-panel-cost-cash-loan-lease-ppa`, `compare-solar-quotes`, `solar-financing-options`, `net-metering-utility-bill-credits`, `solar-savings-estimator`, `roof-solar-readiness-checklist`, `homeowner-solar-project-tracker`, `solar-scam-checklist`
- [ ] Assess & close: 8 state pages: `/solar/{arizona,california,florida,massachusetts,nevada,new-jersey,new-york,texas}/`
- [ ] Assess & close: `/solar-debt-relief/` + 7 subpages (`misled-about-solar-loan`, `solar-loan-payment-jump-after-tax-credit`, `hidden-dealer-fees-solar-loans`, `pace-solar-liens-property-tax-payments`, `installer-went-out-of-business`, `file-solar-complaints`, `solar-contract-document-checklist`)
- [ ] Assess & close: `/partners/solar-installers/` + 7 subpages (`program`, `lead-qualification-standards`, `compliance-requirements`, `territory-routing-response-sla`, `sample-consumer-journey-lead-handoff`, `partner-fit-review`, `apply`)
- [ ] Assess & close: `/disclosure/`, `/privacy/`, `/terms/`, `/contact/`
- [ ] Assess & close: Generated: `robots.txt`, `sitemap.xml`
- [ ] Assess & close: `/hvac/` + 5 subpages: `is-it-time-to-replace-your-hvac`, `ac-furnace-heat-pump-cost`, `compare-hvac-quotes`, `right-size-hvac-system`, `hvac-financing-rebates`
- [ ] Assess & close: `/contractors/`, `/disclosure/`, `/privacy/`, `/terms/`, `/contact/`

### Phase 3 — Findings / flags (not failures)

- [ ] Assess & close: **leadcarvan** ships `/checkout_test` plus `/checkout-custom`, `/checkout-deposit`, `/checkout-packages` alongside `/checkout` — likely test/variant pages that may not belong in a production build. Review before launch.
- [ ] Assess & close: **wa-aas** retains a legacy route inventory in `src/routes.ts` + `src/pages/*.astro`, labeled in-code as a retired proof-of-concept. It lists only 5 of the 36 live routes — do not treat it as the route source of truth; the App Router (`src/app`) is canonical.

### Phase 4 — Possible follow-ups (not done here)

- [ ] Assess & close: Build each site to confirm routes render to `dist/` without errors.
- [ ] Assess & close: Internal-link / asset integrity crawl across rendered pages.
- [ ] Assess & close: Live HTTP checks against deployed Cloudflare Pages / tunnel URLs.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/SITES_ROUTE_INVENTORY_2026-06-18.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
