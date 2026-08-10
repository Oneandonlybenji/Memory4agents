---
status: active
source-report: .agents/reports/frontend-and-design/SITES_STRUCTURED_DATA_AUDIT_2026-06-18.md
source-basename: SITES_STRUCTURED_DATA_AUDIT_2026-06-18.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/SITES_STRUCTURED_DATA_AUDIT_2026_06_18_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# SITES_STRUCTURED_DATA_AUDIT_2026_06_18 — execution checklist

Source report: `SITES_STRUCTURED_DATA_AUDIT_2026-06-18.md` (`.agents/reports/frontend-and-design/SITES_STRUCTURED_DATA_AUDIT_2026-06-18.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Sites Structured-Data (Product Ontology) Audit — `/sites/*` — sections: Headline finding; The five schema code paths; Gaps by site; Recommended approach (priority order); Verified external facts.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/SITES_STRUCTURED_DATA_AUDIT_2026-06-18.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Gaps by site

- [ ] Assess & close: Every page emits the same generic triple regardless of intent. Specifically missing:
- [ ] Assess & close: **`FAQPage`** on the many Q&A pages.
- [ ] Assess & close: **`Service` + `areaServed`** on the 8 state pages (`/solar/california/` …) and the partner/contractor pages (`/partners/solar-installers/*`, `/contractors/`).
- [ ] Assess & close: **`HowTo`** on the checklists (roof readiness checklist, project tracker, document checklist).
- [ ] Assess & close: **`WebApplication`** on the savings estimator.
- [ ] Assess & close: **`WebSite`** site node; **`@graph`/`@id`** consolidation; **`additionalType`** (`Photovoltaic_system`, `Heat_pump`, `Net_metering`, `Lead_generation`…).
- [ ] Assess & close: Keep both files in sync — they share the pattern.
- [ ] Assess & close: Strong `Service`/`Offer` modeling already. Missing: `Organization`, `WebSite`, `BreadcrumbList`, `FAQPage` (pricing page has a visible FAQ section with no schema), `@graph` consolidation, and `additionalType` (`Lead_generation`) on the service nodes.

### Phase 3 — Recommended approach (priority order)

- [ ] Assess & close: **Consolidate to one `@graph` with `@id` cross-links** (JSON-LD 1.1) — the structural fix; wa-aas is the template.
- [ ] Assess & close: **Add page-appropriate types** — `FAQPage`, `Service`+`areaServed`, `HowTo`, `WebApplication` where the page content warrants.
- [ ] Assess & close: **Layer `additionalType`** onto Product/Service nodes only, using verified productontology URIs.

### Phase 4 — Verified external facts

- [ ] Assess & close: **productontology.org** URI scheme: take the English-Wikipedia page URL and
- [ ] Assess & close: **W3C JSON-LD 1.1** (https://www.w3.org/TR/json-ld11/): `@graph` expresses

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/SITES_STRUCTURED_DATA_AUDIT_2026-06-18.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
