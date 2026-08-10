---
status: active
source-report: .agents/reports/platform-and-devops/LINTING_STRATEGY.md
source-basename: LINTING_STRATEGY.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9
queued-from: .agents/Scrolls/checklists-queue/LINTING_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# LINTING_STRATEGY — execution checklist

Source report: `LINTING_STRATEGY.md` (`.agents/reports/platform-and-devops/LINTING_STRATEGY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Linting Strategy — WA-AAS Monorepo — sections: TL;DR; 1. Linter tools in use; 2. Root-level config; 3. Per-package / per-app linting; 4. npm/bun scripts; 5. CI / enforcement; 6. Custom rules / boundaries; 7. Consistency / drift.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/LINTING_STRATEGY.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 1. Linter tools in use

- [ ] Assess & close: `biome.jsonc` (root — auto-discovered by Biome)
- [ ] Assess & close: `launch/biome.jsonc` (launch-owned authoritative copy)
- [ ] Assess & close: `apps/app-shell-app/src/app/biome.jsonc` (per-app override)
- [ ] Assess & close: `apps/creative-app/src/app/biome.jsonc` (per-app override)

### Phase 3 — 2. Root-level config

- [ ] Assess & close: Schema 2.4.14, `"root": false` (part of workspace discovery)
- [ ] Assess & close: VCS integration on — respects `.gitignore`
- [ ] Assess & close: Formatter enabled, space indentation
- [ ] Assess & close: Linter enabled with **`"recommended": true`** (conservative — no nursery/strict tier)
- [ ] Assess & close: `noRestrictedImports` overrides emit **warnings** for boundary violations:
- [ ] Assess & close: `apps/**` importing `services/**`
- [ ] Assess & close: `domains/**` importing `apps/**`, `services/**`, `platform/**`, `infra/**`
- [ ] Assess & close: `infra/**` importing `apps/**`, `services/**`

### Phase 4 — 3. Per-package / per-app linting

- [ ] Assess & close: `apps/crm-tool/package.json`: `"lint": "bun run --cwd src/app lint"`
- [ ] Assess & close: `libraries/contracts/**`: most only have `"check-types": "tsc --noEmit"` (no local lint)

### Phase 5 — 5. CI / enforcement

- [ ] Assess & close: `bun run lint`
- [ ] Assess & close: `bun run format:check`
- [ ] Assess & close: `bun run check-types`
- [ ] Assess & close: boundary checks: `quality:boundaries`, `quality:app-service-boundaries`, `quality:backend-boundaries`, `quality:shell`
- [ ] Assess & close: anti-bloat: `check:large-files`, `check:no-foreign-artifacts`
- [ ] Assess & close: `check:repo-structure`

### Phase 6 — 6. Custom rules / boundaries

- [ ] Assess & close: **Soft (linter):** Biome `noRestrictedImports` → warnings only (won't fail local `bun run lint`).
- [ ] Assess & close: **Hard (CI gate):** `quality:boundaries` parses `launch/boundaries.yml` and validates real imports.
- [ ] Assess & close: name: apps-cannot-import-services
- [ ] Assess & close: name: subapps-cannot-import-each-other
- [ ] Assess & close: name: domains-are-pure-contracts
- [ ] Assess & close: name: infra-cannot-import-product-code

### Phase 7 — Assessment

- [ ] Assess & close: The Biome ruleset is **`recommended` only** — fairly permissive, no nursery rules or project-wide strict tier.
- [ ] Assess & close: Boundary rules are **warnings in Biome** (won't fail a local lint). The real teeth come from the separate `quality:boundaries` CI script — the linter alone won't stop a boundary violation locally.

### Phase 8 — Key files

- [ ] Assess & close: `biome.jsonc`
- [ ] Assess & close: `launch/biome.jsonc`
- [ ] Assess & close: `launch/turbo.json`
- [ ] Assess & close: `launch/boundaries.yml`
- [ ] Assess & close: `.github/workflows/ci.yml`
- [ ] Assess & close: `.githooks/pre-commit`
- [ ] Assess & close: `.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md`

### Phase 9 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/LINTING_STRATEGY.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
