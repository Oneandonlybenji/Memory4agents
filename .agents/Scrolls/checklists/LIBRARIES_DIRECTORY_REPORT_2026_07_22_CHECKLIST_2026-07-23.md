---
status: active
source-report: .agents/reports/strategy-and-assessments/LIBRARIES_DIRECTORY_REPORT_2026-07-22.md
source-basename: LIBRARIES_DIRECTORY_REPORT_2026-07-22.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/LIBRARIES_DIRECTORY_REPORT_2026_07_22_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# LIBRARIES_DIRECTORY_REPORT_2026_07_22 — execution checklist

Source report: `LIBRARIES_DIRECTORY_REPORT_2026-07-22.md` (`.agents/reports/strategy-and-assessments/LIBRARIES_DIRECTORY_REPORT_2026-07-22.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Libraries Directory Report — 2026-07-22 — sections: Headline findings; Detail: package quality; Risk notes; Recommended order of work.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/LIBRARIES_DIRECTORY_REPORT_2026-07-22.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Headline findings

- [ ] Assess & close: **The layer is one-third alias.** `libraries/content`, `libraries/contracts`, and `libraries/platform` are symlinks into `apps/app-shell-app/`. The module catalog registers 7+ modules under the `libraries/...` alias paths (app-shell-sdk, public-ui, control-plane-services, platform/game/experience/checkout contracts) while the physical files live under `apps/`. Anyone taking `boundaries.yml`'s "apps must not import services" literally should know the control-plane facades apps consume are physically inside an app tree.
- [ ] Assess & close: **Six real packages, two unregistered.** Workspace members are `forms-schema`, `forms-react`, `search-contract`, `pipeline-runtime`, `game/asset-pipeline`, `game/client-engine`. `@wa-aas/pipeline-runtime` and `@wa-aas/game-client-engine` have **no `module-catalog.yml` entry** — they are invisible to ownership/status tooling and to `.agents/MEMORY.md`.
- [ ] Assess & close: **~92MB of run artifacts live inside a source layer.** `tmp/` 53M, `test-results/` 19M, `artifacts/` 9.8M, `output/` 7.9M, `reports/` 2.2M. Ignore coverage is partial: `tmp/`, `test-results/`, `reports/` are gitignored, but `libraries/output/` (~100 tracked Playwright screenshots) and `libraries/artifacts/` are **committed**, and `libraries/playwright-cli/` console logs are untracked-but-not-ignored.
- [ ] Assess & close: **The healthy packages are exemplary.** `forms-schema`'s codegen+vendor+drift-gate pattern (`bun run forms:check`), `search-contract`'s pure-contract split, and `client-engine`'s server-authoritative rendering split are the patterns the strategy doc canonizes for future shared code.

### Phase 3 — Risk notes

- [ ] Assess & close: `libraries/contracts/checkout` is a hand-synced Kotlin↔TS seam (no generator) guarded only by `index.test.ts` — flagged in the catalog notes; keep the guard when touching `LeadCaravanPaymentModels.kt`.
- [ ] Assess & close: Binary screenshots in `libraries/output/playwright/` grow git history permanently; each re-run that gets committed compounds it. Closing the ignore gap is the cheapest high-value fix on the checklist.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/LIBRARIES_DIRECTORY_REPORT_2026-07-22.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
