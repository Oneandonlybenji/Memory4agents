---
status: active
source-report: .agents/reports/app-project-management/PROJECT_MANAGEMENT_SEVERITY_REVIEW_2026-06-15.md
source-basename: PROJECT_MANAGEMENT_SEVERITY_REVIEW_2026-06-15.md
category: app-project-management
lane: PMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/PROJECT_MANAGEMENT_SEVERITY_REVIEW_2026_06_15_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# PROJECT_MANAGEMENT_SEVERITY_REVIEW_2026_06_15 — execution checklist

Source report: `PROJECT_MANAGEMENT_SEVERITY_REVIEW_2026-06-15.md` (`.agents/reports/app-project-management/PROJECT_MANAGEMENT_SEVERITY_REVIEW_2026-06-15.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Project-Management App — Multi-Agent Severity Review — sections: Executive Summary; Confirmed Findings; Deflated / Rejected Candidates; Recommended Order of Work.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/archive/checklists/by-source/design_system/base/checklists/runtime-source/apps/project-management.md` — 1/610 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FEATURE_COMPLETION_CHECKLIST_2026-06-18.md` — 200/217 done (92%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_COLLABORATION_EXPANSION_CHECKLIST.md` — 175/190 done (92%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_MARKET_PARITY_GAPS_CHECKLIST.md` — 45/78 done (58%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST.md` — 34/64 done (53%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-project-management/PROJECT_MANAGEMENT_SEVERITY_REVIEW_2026-06-15.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Confirmed Findings

- [ ] Assess & close: **Area:** build-hygiene
- [ ] Assess & close: **Files:** `apps/project-management/src/app/package.json:19`, `apps/project-management/src/app/package.json:20`, `apps/project-management/src/app/api/design-system/component-services/route.next.ts`, `apps/project-management/src/app/api/design-system/tokens/route.next.ts`, `launch/turbo.json:511`
- [ ] Assess & close: **Evidence:** `lint` enumerates an explicit allowlist (`app/data app/hooks app/lib … app/project_mangement_components app/realtime app/store 'app/[[...path]]' features`). Real source folders under `src/app` are absent: `app/api` (live Next route handlers), `app/admin`, `app/scripts`, `app/drizzle`. Root `lint` (`package.json:242`) only fans out via turbo (`turbo.json:511` → each package's own `lint`); there is no repo-wide biome sweep. Any new `src/app` folder is permanently, silently unlinted. `biome lint` is a blocking CI gate (`.github/workflows/ci.yml`).
- [ ] Assess & close: **Why this severity:** The silent-allowlist trap is genuine — the actual lint gate skips ~4 lintable files today and any future folder by default. Deflated from HIGH because `check-types` (`tsc --noEmit`, tsconfig include `**/*.ts(x)`) still covers `app/api` etc., so correctness/type errors are still caught; the only architecturally meaningful biome rule (`noRestrictedImports` services boundary) is warn-level, not a hard gate. Real problem that no demonstrable defect slips through today → MEDIUM.
- [ ] Assess & close: **Consensus:** 2/2 real (1 HIGH, 1 MEDIUM); confirmed MEDIUM on actual-impact grounds.
- [ ] Assess & close: _Prior rating → confirmed: HIGH → MEDIUM._
- [ ] Assess & close: **Fix:** replace the allowlist with a directory-level sweep (e.g. `biome lint app features`) so new folders are covered by default.
- [ ] Assess & close: **Area:** build-hygiene

### Phase 3 — Recommended Order of Work

- [ ] Assess & close: **Replace the lint allowlist with a directory-level sweep** (`apps/project-management/src/app/package.json:19-20` → `biome lint app features`). Cheap, removes a silent guard gap, and unblocks lint coverage for `app/api`, `app/scripts`, and any future folder.
- [ ] Assess & close: **Add `lib` to the package test/lint globs** so `src/lib/db/env.test.ts` runs. Trivial, and it would have surfaced the dangling-export bug (#5) — fix together.
- [ ] Assess & close: **Fix or delete the dangling `parseDrizzleDatabaseEnv` / `DrizzleDatabaseEnv` re-export** in `src/lib/db/config.ts` so `db:generate|migrate|studio` work. Small, but currently breaks all migration tooling.
- [ ] Assess & close: **Point the README nav generator at a real index path** (`check-readmes.mjs:8`) so `quality:readmes:write` stops reverting manual corrections to a non-existent `packages/docs/` path.
- [ ] Assess & close: **Add an identity/permission check to the PUT design-system endpoints** (or wire them behind the shared auth proxy), not just the env-flag gate — defense-in-depth before the flag is ever enabled in a reachable environment.
- [ ] Assess & close: **Send a client optimistic-concurrency token (`baseUpdatedAt`) on per-entity writes**, and serialize/await `addProject`'s two writes (or merge them into one mutation) to close the lost-update exposure (entity-write finding) and the spurious-409 race (`addProject` finding).
- [ ] Assess & close: **Add lightweight render/interaction tests for the top interactive pages** (add a DOM test runner + `.test.tsx` smoke/mount tests) and convert the `readFileSync`+`toContain` "component" tests to behavioral assertions — addresses both test-quality findings.
- [ ] Assess & close: **Sweep the build-hygiene cruft** (cheap, batchable): delete the empty `project_components/` dir, remove the stray `package-lock.json` (already mid-removal) and the name-less root `package.json` stub, retire/relocate `projects_pages/`, and de-duplicate the generated `public/scrolls-*` trees.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-project-management/PROJECT_MANAGEMENT_SEVERITY_REVIEW_2026-06-15.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
