---
status: active
source-report: .agents/reports/frontend-and-design/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026-06-27.md
source-basename: STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026-06-27.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026_06_27_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026_06_27 — execution checklist

Source report: `STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026-06-27.md` (`.agents/reports/frontend-and-design/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026-06-27.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Starter Template Templates Stabilization Strategy — sections: Operating Decision; Target State; Sequence; Recommended Priority; Stop Conditions; Success Definition.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/starter-template-backport-checklist-2026-07-21.md` — 33/57 done (58%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026-06-27.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Operating Decision

- [ ] Assess & close: treating source templates as standalone deliverables before their cross-repo imports are bundled; and
- [ ] Assess & close: over-converting raw Vite/Figma exports before the catalog contract is stable.

### Phase 3 — Sequence

- [ ] Assess & close: **Normalize Lead Caravan solar URL/base.**
- [ ] Assess & close: Preferred default: change `astro/leadcarvan/solar` from `/template/solar` to `/templates/solar`.
- [ ] Assess & close: Rationale: Lead Caravan niche metadata and the starter registry already use `/templates/solar`.
- [ ] Assess & close: Alternative: if singular `/template/solar` is intentional, update the Lead Caravan niche metadata and registry to match it.
- [ ] Assess & close: **Clarify WA-AAS registry status fields.**
- [ ] Assess & close: Replace ambiguous `astro: false` on folders that live under `astro/wa-aas`.
- [ ] Assess & close: Recommended shape: `stack: "astro"` and `proofStatus: "pending-build"` / `"reference-verified"`.
- [ ] Assess & close: Keep proof status separate from stack identity.

### Phase 4 — Stop Conditions

- [ ] Assess & close: dependency install requires network access or credentials not available in the current environment;
- [ ] Assess & close: build output contradicts the intended public URL/base contract;
- [ ] Assess & close: a template cannot build without changing shared design-system assumptions;
- [ ] Assess & close: registry metadata cannot represent both raw Vite and Astro templates clearly.

### Phase 5 — Success Definition

- [ ] Assess & close: the catalog is slug-only and registry-driven;
- [ ] Assess & close: route/base contracts match registry and site metadata;
- [ ] Assess & close: package names are unique;
- [ ] Assess & close: dependency policy is uniform;
- [ ] Assess & close: metadata contract is documented or normalized;
- [ ] Assess & close: static validation can be rerun;
- [ ] Assess & close: representative build proof exists; and
- [ ] Assess & close: remaining all-template/browser/live proof gaps are explicit rather than implied.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026-06-27.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
