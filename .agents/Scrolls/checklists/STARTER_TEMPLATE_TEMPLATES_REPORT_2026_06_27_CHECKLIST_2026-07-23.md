---
status: active
source-report: .agents/reports/frontend-and-design/STARTER_TEMPLATE_TEMPLATES_REPORT_2026-06-27.md
source-basename: STARTER_TEMPLATE_TEMPLATES_REPORT_2026-06-27.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9
queued-from: .agents/Scrolls/checklists-queue/STARTER_TEMPLATE_TEMPLATES_REPORT_2026_06_27_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# STARTER_TEMPLATE_TEMPLATES_REPORT_2026_06_27 — execution checklist

Source report: `STARTER_TEMPLATE_TEMPLATES_REPORT_2026-06-27.md` (`.agents/reports/frontend-and-design/STARTER_TEMPLATE_TEMPLATES_REPORT_2026-06-27.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Starter Template Templates Report — sections: Follow-On Artifacts; Executive Summary; Inventory; Findings; Proof Collected; Open Proof Gaps; Recommended Next Steps.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/starter-template-backport-checklist-2026-07-21.md` — 33/57 done (58%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/STARTER_TEMPLATE_TEMPLATES_REPORT_2026-06-27.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Follow-On Artifacts

- [ ] Assess & close: **Strategy:** [`STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026-06-27.md`](STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026-06-27.md)
- [ ] Assess & close: **Checklist:** [`../checklists/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_CHECKLIST_2026-06-27.md`](../checklists/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_CHECKLIST_2026-06-27.md)

### Phase 3 — Executive Summary

- [ ] Assess & close: `sites/_starter-template/templates/registry/templates.index.json`
- [ ] Assess & close: `sites/_starter-template/templates/registry/leadcarvan.templates.manifest.json`
- [ ] Assess & close: `sites/_starter-template/templates/registry/wa-aas.templates.manifest.json`

### Phase 4 — Inventory

- [ ] Assess & close: `astro/leadcarvan/solar`
- [ ] Assess & close: `raw-vite/leadcarvan/cabinet-maker`
- [ ] Assess & close: `raw-vite/leadcarvan/digital-product`
- [ ] Assess & close: `raw-vite/leadcarvan/electrician`
- [ ] Assess & close: `raw-vite/leadcarvan/hvac`
- [ ] Assess & close: `raw-vite/leadcarvan/landscaping`
- [ ] Assess & close: `raw-vite/leadcarvan/ma-advisory`
- [ ] Assess & close: `raw-vite/leadcarvan/plumbing`

### Phase 5 — Findings

- [ ] Assess & close: `sites/_starter-template/templates/astro/leadcarvan/solar/astro.config.mjs:8`
- [ ] Assess & close: `sites/_starter-template/templates/astro/leadcarvan/solar/astro.config.mjs:10`
- [ ] Assess & close: `sites/_starter-template/templates/astro/leadcarvan/solar/astro.config.mjs:14`
- [ ] Assess & close: `sites/_starter-template/templates/registry/leadcarvan.templates.manifest.json:6`
- [ ] Assess & close: `sites/_starter-template/templates/registry/leadcarvan.templates.manifest.json:7`
- [ ] Assess & close: `sites/leadcarvan/src/data/niches.ts:73`
- [ ] Assess & close: `sites/leadcarvan/src/data/niches.ts:74`
- [ ] Assess & close: `sites/_starter-template/templates/registry/wa-aas.templates.manifest.json:2`

### Phase 6 — Proof Collected

- [ ] Assess & close: Enumerated `sites/_starter-template/templates` directory structure.
- [ ] Assess & close: Parsed all three JSON registry files successfully.
- [ ] Assess & close: Verified every registry `path` / `dir` target exists.
- [ ] Assess & close: Inventoried all 22 `package.json` files.
- [ ] Assess & close: Counted route/page files per Astro template.
- [ ] Assess & close: Checked package-name uniqueness.
- [ ] Assess & close: Checked lockfile presence per template.
- [ ] Assess & close: Checked local dependency availability; no template package has `node_modules`.

### Phase 7 — Open Proof Gaps

- [ ] Assess & close: No `bun install` was run inside starter-template packages.
- [ ] Assess & close: No `bun run build` or `bun run check-types` was run inside any starter-template package.
- [ ] Assess & close: No rendered-page browser pass was run.
- [ ] Assess & close: No deployed/live route proof was collected.

### Phase 8 — Recommended Next Steps

- [ ] Assess & close: Fix the Lead Caravan solar `base` / URL contract.
- [ ] Assess & close: Normalize WA-AAS registry metadata so `astro` and `status` are not contradictory.
- [ ] Assess & close: Rename raw Vite package names to slug-specific private names.
- [ ] Assess & close: Decide and apply a lockfile policy.
- [ ] Assess & close: Decide whether WA-AAS needs per-template manifests or documented central-registry-only metadata.
- [ ] Assess & close: Add a build-proof checklist for a representative sample: one WA-AAS Astro template, Lead Caravan Astro solar, and one raw Vite Lead Caravan template.

### Phase 9 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/STARTER_TEMPLATE_TEMPLATES_REPORT_2026-06-27.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
