---
status: active
source-report: .agents/reports/strategy-and-assessments/GENUINE_REDS_FIX_LOG.md
source-basename: GENUINE_REDS_FIX_LOG.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/GENUINE_REDS_FIX_LOG_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# GENUINE_REDS_FIX_LOG — execution checklist

Source report: `GENUINE_REDS_FIX_LOG.md` (`.agents/reports/strategy-and-assessments/GENUINE_REDS_FIX_LOG.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Genuine Reds — Fix Log — sections: ✅ Fixed & verified; ⏳ Remaining reds — honest triage; Score.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/GENUINE_REDS_FIX_LOG.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — ✅ Fixed & verified

- [ ] Assess & close: **TS6 `baseUrl` deprecation (TS5101)** cascaded through every package → added `ignoreDeprecations: "6.0"`
- [ ] Assess & close: **Broken `extends` paths** (off by a directory level — migration leftover) in 6 tsconfigs → repointed to the
- [ ] Assess & close: **`app-shell-app` (2052 errors)**: `declare module "*.css" {}` (empty) → proper CSS-modules typing
- [ ] Assess & close: **`airtable`**: a stray line of pasted prompt text at the top of `src/index.ts` → removed.
- [ ] Assess & close: **`static-server`**: 3 imports pointed at non-existent `services/App-Shell/...ports.mjs` → fixed to
- [ ] Assess & close: **`sandbox`**: `react-router-dom` / `gsap` unresolvable (deps in a sibling `node_modules`) → added `paths`
- [ ] Assess & close: **`project-management`**: real missing `plannedChanges` prop → passed the existing state value.
- [ ] Assess & close: **`control-plane-services`, `webApp`, `app-shell-app`**: `bun:test` test-only typing → excluded `*.test.ts`

### Phase 3 — ⏳ Remaining reds — honest triage

- [ ] Assess & close: `quality:objects:check` / `quality:json-files:check` — validate a `packages/objects` symlink-mirror that was
- [ ] Assess & close: `quality:sandbox:class-contract` — runs `bun run --cwd apps/sandbox/tool check:style-contract`; **neither the
- [ ] Assess & close: `quality:readmes` — broken relative links into the phantom `packages/` (e.g. `.../packages/docs/README_INDEX.md`).
- [ ] Assess & close: `quality:packages` — root tsconfig `references` / workspace inventory out of date; entangled with the
- [ ] Assess & close: `quality:shell` / `shell-boundaries` / `shell-cross-app` / `shell-css` / `shell-routes` — real boundary
- [ ] Assess & close: `quality:backend-actions`, `quality:backend-boundaries`, `quality:endpoints` — backend inventory/contract drift.
- [ ] Assess & close: `quality:content-schemas` — manifests reference missing source services.
- [ ] Assess & close: `quality:app-shell-data`, `quality:app-style-contracts`, `quality:device-surfaces`,

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/GENUINE_REDS_FIX_LOG.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
