---
status: active
source-report: .agents/reports/platform-and-devops/JVM_IMPROVEMENT_FINDINGS_2026-06-17.md
source-basename: JVM_IMPROVEMENT_FINDINGS_2026-06-17.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/JVM_IMPROVEMENT_FINDINGS_2026_06_17_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# JVM_IMPROVEMENT_FINDINGS_2026_06_17 — execution checklist

Source report: `JVM_IMPROVEMENT_FINDINGS_2026-06-17.md` (`.agents/reports/platform-and-devops/JVM_IMPROVEMENT_FINDINGS_2026-06-17.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** JVM improvement findings — chat-gateway composite + model-management — sections: TL;DR; Build speed; Runtime performance; Version / toolchain; Implementation status (2026-06-17); R1 caveats to flag for whoever reviews the deploy; What was checked and intentionally left alone.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/JVM_IMPROVEMENT_FINDINGS_2026-06-17.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Implementation status (2026-06-17)

- [ ] Assess & close: **Build:** AOT is now ON by default on the CI artifact path (`-PwaAot=true`, opt out with
- [ ] Assess & close: **Runtime — the missing half:** `start-ci.mjs` now resolves a jar by preference
- [ ] Assess & close: **Runtime — container:** the `Dockerfile` single-jar `COPY` now ships the self-contained
- [ ] Assess & close: **`run.mjs` (dev) unchanged** — it runs `./gradlew run`, not a packaged jar; dev never AOTs.
- [ ] Assess & close: **Artifact structure resolved by manifest inspection:** thin `*-runner.jar` (8 MB,
- [ ] Assess & close: Flag logic: ✅ unit-tested (11/11 in `gradle-runner.test.ts`; full chat-gateway/scripts
- [ ] Assess & close: Full CI/prod build (`bun run build:ci`, AOT on): compiled all 6 modules + produced the
- [ ] Assess & close: Same-machine OLD baseline (`WA_AAS_GRADLE_PROFILE=restricted bun run build:ci`, which

### Phase 3 — R1 caveats to flag for whoever reviews the deploy

- [ ] Assess & close: **`bun run build:ci` is currently RED**, for a reason unrelated to this change: it runs
- [ ] Assess & close: **The prod artifact shape changed**, not just "AOT added": the shipped jar goes from the
- [ ] Assess & close: **Docker validation (2026-06-17):** the image **builds** (`wa-aas/chat-gateway:r1-aot`,

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/JVM_IMPROVEMENT_FINDINGS_2026-06-17.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
