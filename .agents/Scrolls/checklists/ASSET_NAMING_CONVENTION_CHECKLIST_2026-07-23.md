---
status: active
source-report: .agents/reports/frontend-and-design/ASSET-NAMING-CONVENTION.md
source-basename: ASSET-NAMING-CONVENTION.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/ASSET_NAMING_CONVENTION_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# ASSET_NAMING_CONVENTION — execution checklist

Source report: `ASSET-NAMING-CONVENTION.md` (`.agents/reports/frontend-and-design/ASSET-NAMING-CONVENTION.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Creative Asset Naming Convention — sections: 1. Export filename grammar; 2. Segment rules; 3. Allowed extensions by type; 4. Canonical storage object key (reference, already enforced); 5. Export filename regex; 6. Reference validator (TypeScript); 7. Quick rules of thumb.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/ASSET-NAMING-CONVENTION.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 7. Quick rules of thumb

- [ ] Assess & close: **Lowercase, `_` between segments, `-` within a segment.** Never spaces.
- [ ] Assess & close: **Ten segments, always.** Missing field → `na` (not blank, not dropped).
- [ ] Assess & close: **`type` and `ext` must agree** with `policy.ts` (§3).
- [ ] Assess & close: **AI-generated assets** (e.g. Midjourney) carry `sourceKind: "generated"` in
- [ ] Assess & close: The storage key (§4) is generated for you; only the **export name** (§1) is

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/ASSET-NAMING-CONVENTION.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
