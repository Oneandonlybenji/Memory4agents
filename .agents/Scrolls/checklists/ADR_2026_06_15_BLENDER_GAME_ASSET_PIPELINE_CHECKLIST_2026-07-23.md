---
status: active
source-report: .agents/reports/app-game/from-moved-docs/libraries/game/asset-pipeline/docs/adr-2026-06-15-blender-game-asset-pipeline.md
source-basename: adr-2026-06-15-blender-game-asset-pipeline.md
category: app-game
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/ADR_2026_06_15_BLENDER_GAME_ASSET_PIPELINE_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# ADR_2026_06_15_BLENDER_GAME_ASSET_PIPELINE — execution checklist

Source report: `adr-2026-06-15-blender-game-asset-pipeline.md` (`.agents/reports/app-game/from-moved-docs/libraries/game/asset-pipeline/docs/adr-2026-06-15-blender-game-asset-pipeline.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** ADR: Blender as the game asset build tool — sections: Context; Decision; Placement / boundaries; Consequences; Publisher design (blockers resolved 2026-06-15).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-game/from-moved-docs/libraries/game/asset-pipeline/docs/adr-2026-06-15-blender-game-asset-pipeline.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Decision

- [ ] Assess & close: **Blender is a build tool, not a runtime dependency.** It is invoked only by the
- [ ] Assess & close: **Blender is version-pinned** to a downloaded release tarball (4.2.x LTS), not
- [ ] Assess & close: **Sprite rendering uses Cycles on CPU**, because CI runners have no GPU/display and
- [ ] Assess & close: **The producer is decoupled from the publisher.** This package only produces local

### Phase 3 — Consequences

- [ ] Assess & close: New language surface: Python (`bpy`) under `libraries/game/asset-pipeline/blender/`.
- [ ] Assess & close: Build output (`dist/`) and the Blender download (`.cache/`) are gitignored.
- [ ] Assess & close: GLB maps to the catalog `asset_type` `SCENE` because the enum has no dedicated 3D
- [ ] Assess & close: **Publisher phase is designed but not yet implemented.** The two blockers below are
- [ ] Assess & close: Closing the loop to a *running* 3D game is out of scope: `apps/game-app`'s frontend is

### Phase 4 — Publisher design (blockers resolved 2026-06-15)

- [ ] Assess & close: V157 is a single **`FOR ALL`** policy (`USING` + `WITH CHECK`). Adding
- [ ] Assess & close: The manifest reads **three** org-scoped tables (`game_asset_bundles` →
- [ ] Assess & close: **DONE (2026-06-15).** Reserved `SYSTEM_ORGANIZATION_ID` constant
- [ ] Assess & close: **DONE (2026-06-15, review-verified — chat-gateway compiles only in CI).** Token-auth
- [ ] Assess & close: **DONE (2026-06-15).** Pipeline `publish` (CLI + `src/r2.ts`, `src/registration.ts`,
- [ ] Assess & close: `.github/workflows/game-assets.yml`: install pinned Blender → `bun run build` → `publish`.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-game/from-moved-docs/libraries/game/asset-pipeline/docs/adr-2026-06-15-blender-game-asset-pipeline.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
