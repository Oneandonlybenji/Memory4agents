---
status: active
source-report: .agents/reports/platform-and-devops/WA_AAS_TECH_STACK_ASSESSMENT.md
source-basename: WA_AAS_TECH_STACK_ASSESSMENT.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/WA_AAS_TECH_STACK_ASSESSMENT_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# WA_AAS_TECH_STACK_ASSESSMENT — execution checklist

Source report: `WA_AAS_TECH_STACK_ASSESSMENT.md` (`.agents/reports/platform-and-devops/WA_AAS_TECH_STACK_ASSESSMENT.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** WA-AAS Tech Stack — Assessment — sections: Stack at a glance; What you're doing well — and how to push further; What to improve — prioritized, with trade-offs; Decisions to consciously re-affirm or revisit; Recommended sequence.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/WA_AAS_TECH_STACK_ASSESSMENT.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — What you're doing well — and how to push further

- [ ] Assess & close: **Go further:** turn on **Turbo remote cache** in CI if not already (the workflows reference
- [ ] Assess & close: **Trade-off:** the heavy custom orchestration (`run-root-build.mjs`, scope profiles, build memory
- [ ] Assess & close: **Go further:** if you're not already compiling a **GraalVM native image**, that's the payoff this
- [ ] Assess & close: **Trade-off:** both Micronaut and ExoQuery are *smaller-ecosystem* bets. Fewer Stack Overflow answers,
- [ ] Assess & close: **Trade-off:** none major. Watch that "no store" doesn't push complex cross-subapp UI state into

### Phase 3 — What to improve — prioritized, with trade-offs

- [ ] Assess & close: **Fix:** Micronaut has first-class **Micrometer + OpenTelemetry**; wiring `/metrics` + traces is low
- [ ] Assess & close: **Trade-off:** self-hosting the LGTM stack adds ops surface on the same constrained VM. Managed
- [ ] Assess & close: **Fix (cheapest first):** push backups off-host to S3/R2/B2 *today* (you already run MinIO/R2 tooling).
- [ ] Assess & close: **Trade-off:** managed Postgres costs more and takes some control away (extensions, tuning), but
- [ ] Assess & close: **Fix:** designate **Flyway as the single schema authority** and make Drizzle *introspect-only* (read
- [ ] Assess & close: **Trade-off:** consolidating on one query layer would be cleanest but expensive; the pragmatic move is
- [ ] Assess & close: **Trade-off:** you get the best DX and longest runway before forced upgrades — real benefits. The cost
- [ ] Assess & close: **Fix:** declare `@wa-aas/ui` the target, freeze new MUI usage (a `quality:` lint can enforce it), burn

### Phase 4 — Decisions to consciously re-affirm or revisit

- [ ] Assess & close: **Self-hosted Linode over managed cloud (Vercel/Fly/RDS):** trades money for control and lower bills.
- [ ] Assess & close: **Micronaut + ExoQuery:** keep, but make sure you're cashing in the GraalVM-native dividend that
- [ ] Assess & close: **Mixed runtimes (JVM backend + Bun/Node services + plain-JS pipelines):** fine as long as the Node
- [ ] Assess & close: **Bleeding-edge web stack:** keep, but adopt a "one major behind the frontier on release day" rule for

### Phase 5 — Recommended sequence

- [ ] Assess & close: **Off-host encrypted Postgres backups** (S3/R2) + restore drill — an afternoon, kills the worst risk.
- [ ] Assess & close: **Observability**: Micrometer/OTel + Sentry + a managed metrics backend — a few days, ends production blindness.
- [ ] Assess & close: **Declare schema ownership** (Flyway authoritative, Drizzle introspect-only) + CI drift gate.
- [ ] Assess & close: **GraalVM native image** for the backend if not already — cashes in the Micronaut bet.
- [ ] Assess & close: **Freeze MUI + new global-state**, lint-enforce, burn down.
- [ ] Assess & close: **Rebalance the test pyramid** toward fast unit/contract tests.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/WA_AAS_TECH_STACK_ASSESSMENT.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
