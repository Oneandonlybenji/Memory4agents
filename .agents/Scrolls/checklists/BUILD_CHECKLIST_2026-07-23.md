---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/dev/BUILD.md
source-basename: BUILD.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/BUILD_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# BUILD — execution checklist

Source report: `BUILD.md` (`.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/dev/BUILD.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Bun Run Build — sections: Quick Use; What The Default Builds; Environments; Scopes; Build Before Start; Local Development; Options; Concurrency Baseline.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/dev/BUILD.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — What The Default Builds

- [ ] Assess & close: `front-end`
- [ ] Assess & close: `app-shell-app`
- [ ] Assess & close: `chat-gateway`
- [ ] Assess & close: `crm-tool`
- [ ] Assess & close: `chat-app`
- [ ] Assess & close: `project-management`
- [ ] Assess & close: `customer-success`
- [ ] Assess & close: `finance-app`

### Phase 3 — Environments

- [ ] Assess & close: `bun run preflight:linode --updates --probe-ssh`
- [ ] Assess & close: `bun run push:linode:updates --local-jar`
- [ ] Assess & close: `node scripts/testing/run-e2e-all.mjs` with `WA_AAS_E2E_NO_WEBSERVER=1`

### Phase 4 — Concurrency Baseline

- [ ] Assess & close: An explicit `--concurrency <n>` argument.
- [ ] Assess & close: `TURBO_BUILD_CONCURRENCY`.
- [ ] Assess & close: `WA_AAS_BUILD_PROFILE` or `--build-profile`.
- [ ] Assess & close: The local machine or CI runner CPU/memory baseline.

### Phase 5 — Operational Notes

- [ ] Assess & close: Run full CI/release builds from a clean shell or CI runner without concurrent `bun run dev`, Next build, or Gradle build processes writing the same outputs.
- [ ] Assess & close: Mixed app+backend builds keep package/service cache writes enabled while app builds remain read-only.
- [ ] Assess & close: `roadmap/**` workspaces are planning artifacts and are hard-excluded from managed builds.
- [ ] Assess & close: Prefer root scopes and profiles over hand-written Turbo filter lists. The planner is the source of truth for local, CI, release, and platform-ops build behavior.

### Phase 6 — Graph And Cache Inspection

- [ ] Assess & close: Local builds without remote credentials use `--cache=local:rw`.
- [ ] Assess & close: Pull request CI with remote credentials uses remote read-only behavior.
- [ ] Assess & close: Trusted `main`/release CI can write to the remote cache.
- [ ] Assess & close: App-only build segments stay read-only so app outputs are not archived from

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/dev/BUILD.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
