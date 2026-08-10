---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/ANIMATION_SYSTEM_EXPERT_REVIEW_2026-06-16.md
source-basename: ANIMATION_SYSTEM_EXPERT_REVIEW_2026-06-16.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/ANIMATION_SYSTEM_EXPERT_REVIEW_2026_06_16_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# ANIMATION_SYSTEM_EXPERT_REVIEW_2026_06_16 — execution checklist

Source report: `ANIMATION_SYSTEM_EXPERT_REVIEW_2026-06-16.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/ANIMATION_SYSTEM_EXPERT_REVIEW_2026-06-16.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Animation System Expert Review — sections: Executive Read; Improvements Added; Senior-Level Findings; Remaining Follow-Ups.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/ANIMATION_SYSTEM_EXPERT_REVIEW_2026-06-16.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Improvements Added

- [ ] Assess & close: Added `motion system/animation-quality-rubric.json` for shipping-grade motion
- [ ] Assess & close: Added `motion system/motion-intent-map.json` to map motion choices to user
- [ ] Assess & close: Added `three-system/camera-choreography-rules.json` for website-safe camera
- [ ] Assess & close: Added `three-system/scene-review-rubric.json` for composition, camera,
- [ ] Assess & close: Updated the Three/R3F orbital scene manifest with composition, camera
- [ ] Assess & close: Strengthened the validators so the rubrics remain part of the system instead

### Phase 3 — Senior-Level Findings

- [ ] Assess & close: The UI motion primitives are appropriately restrained, but they needed a
- [ ] Assess & close: The GSAP scroll recipe was technically safe, but needed narrative and safety
- [ ] Assess & close: The Three-system had good library and performance coverage, but needed camera
- [ ] Assess & close: The 3D scene manifest needed explicit composition fields: focal point, safe
- [ ] Assess & close: The existing reduced-motion coverage was present, but the review bar needed

### Phase 4 — Remaining Follow-Ups

- [ ] Assess & close: Add a browser visual QA harness for the motion-system previews and Three.js
- [ ] Assess & close: Add asset byte-size checks for Lottie, video render outputs, GLB/GLTF, and
- [ ] Assess & close: Add consuming-app examples that import the motion variants and prove
- [ ] Assess & close: Re-run live R2 apply after `wa-aas-assets` exists in Cloudflare.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/ANIMATION_SYSTEM_EXPERT_REVIEW_2026-06-16.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
