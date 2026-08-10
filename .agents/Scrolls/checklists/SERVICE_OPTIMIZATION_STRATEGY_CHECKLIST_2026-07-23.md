---
status: active
source-report: .agents/reports/platform-and-devops/SERVICE_OPTIMIZATION_STRATEGY.md
source-basename: SERVICE_OPTIMIZATION_STRATEGY.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/SERVICE_OPTIMIZATION_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# SERVICE_OPTIMIZATION_STRATEGY — execution checklist

Source report: `SERVICE_OPTIMIZATION_STRATEGY.md` (`.agents/reports/platform-and-devops/SERVICE_OPTIMIZATION_STRATEGY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Service Optimization Strategy — WA-AAS — sections: Context; Phase 1 — Low-risk service consolidation and cleanup — complete 2026-06-12; Phase 2 — Schema and storage consolidation (heavy, gated — plan only); Sequencing & risk summary.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/SERVICE_OPTIMIZATION_STRATEGY.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Context

- [ ] Assess & close: **Do not touch the Cloudflare tunnel.** The dev `backend`/`app-shell` compose scaffolds chain into the live `cloudflared` connectors (`cloudflared → app-shell → backend`); a connector dying caused past 530 outages. Phase 1 Workstream D must leave `cloudflared` + its `depends_on` untouched.
- [ ] Assess & close: **Personal finance data is sacred.** The legacy `personal-db` (5433) volume holds real personal data; retiring it is gated on explicit confirmation.

### Phase 3 — Phase 1 — Low-risk service consolidation and cleanup — complete 2026-06-12

- [ ] Assess & close: **DONE:** repointed all three to `require("@wa-aas/contracts/billing-credit-contract")` (resolves to the canonical `.cjs` via workspace symlink). Verified: all load, `bill-boy` smoke test passes, both CLIs run.
- [ ] Assess & close: **DONE:** added `scripts/quality/check-service-require-paths.mjs` and wired `quality:service-require-paths` in root + `launch/package.json`. The guard checks migrated service `require(...)` paths into `packages/`/`libraries/` and fails if they no longer resolve.
- [ ] Assess & close: **DONE:** corrected stale finance usage strings in `services/finance/{bill-boy,front-man,token-manager}/src/index.js` from the old `services/finance-app/...` paths to `services/finance/...`.
- [ ] Assess & close: **DONE:** created `libraries/pipeline-runtime/` → `@wa-aas/pipeline-runtime` (CommonJS; `@wa-aas/*` naming and workspace package shape). Absorbed shared boilerplate:
- [ ] Assess & close: `parseArgs(argv)` → `{command, options}` + `printHelp` (canonical pattern: `services/crm/sales-pipeline/src/index.js`).
- [ ] Assess & close: I/O/utils duplicated across every `services/*/src/utils.js`: `readJson/writeJson/writeText/ensureDir/formatJson/slugify/compactObject/asArray/unique/normalizeWhitespace` (+ `loadEnvFile` from `services/creative/design-pipeline/src/utils.js`).
- [ ] Assess & close: `ArtifactWriter` standardizing `outputDir/<requestId-slug>/*.json|.md` emission (pattern: `services/crm/sales-pipeline/src/pipeline.js`, `services/finance/bill-boy/src/billing.js`).
- [ ] Assess & close: **DONE:** added a package `test` script (`node scripts/smoke-test.js`) covering argument parsing, normalization/scoring helpers, spreadsheet address helpers, JSON I/O, and `ArtifactWriter`.

### Phase 4 — Phase 2 — Schema and storage consolidation (heavy, gated — plan only)

- [ ] Assess & close: **ADR: messaging authority.** Decide `chat_*` vs `inbox_os.*` as source of truth; today neither is authoritative and there's no FK between them.
- [ ] Assess & close: **RLS posture decision first.** Migration V121 wrote ~1,112 policies but they're dormant (no `FORCE`, app sets no GUCs). Migration predicates depend on resolving this.
- [ ] Assess & close: **One reversible step for media:** harden the `asset_records` substrate (streaming serve, GC/physical delete, storage adapter) and stand up **dual-write** for *new* chat attachments only — no backfill, no read-path flip.
- [ ] Assess & close: **Proposed ADR:** `.agents/Scrolls/architecture/adrs/adr-2026-06-12-messaging-authority-rls-and-attachment-assets.md`.
- [ ] Assess & close: **Execution checklist:** `.agents/reports/checklists/SERVICE_OPTIMIZATION_PHASE_2_CHECKLIST.md`.
- [ ] Assess & close: **Current recommendation:** target `inbox_os.*` as the canonical messaging authority, make RLS live through the staged restricted-role/GUC path, and use `asset_records` as the binary-media authority while keeping message-local attachment rows for joins/UI hydration.
- [ ] Assess & close: **Important correction to this phase summary:** the current tree already contains dormant RLS GUC propagation and a Testcontainers isolation harness; the remaining RLS gate is proving/running that harness, role provisioning, staging performance, and the cutover runbook.
- [ ] Assess & close: **No data migration executed:** no backfill, role cutover, `FORCE ROW LEVEL SECURITY`, or chat attachment read-path flip has happened as part of the starter work.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/SERVICE_OPTIMIZATION_STRATEGY.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
