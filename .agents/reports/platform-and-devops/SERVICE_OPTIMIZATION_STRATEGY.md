# Service Optimization Strategy — WA-AAS

> Status: Phase 1 complete (2026-06-12). Phase 2 started with non-destructive decision artifacts; implementation remains gated on owner approval, RLS proof, and expand-contract checks.
> Split into two phases: first the low-risk consolidation/cleanup work, then the gated data consolidation program.

## Context

The original ask was "combine services into the app shell to run smoother." Investigation established that the **backend is already consolidated**: `services/chat/chat-gateway` is the single Micronaut JVM runtime, with `:app-shell` + five domain modules (legal/product/tech/game/customer-success) already library-linked into it against one Postgres; prod is three containers (backend, frontend, caddy). There is **no backend service-merge left to do**.

So "optimize" really means: (a) fix what's actually broken, (b) cut duplication/maintenance surface, (c) finish in-flight consolidation that's *already the default but not cleaned up*, and (d) eventually land the heavy data migrations.

**Hard constraints:**
- **Do not touch the Cloudflare tunnel.** The dev `backend`/`app-shell` compose scaffolds chain into the live `cloudflared` connectors (`cloudflared → app-shell → backend`); a connector dying caused past 530 outages. Phase 1 Workstream D must leave `cloudflared` + its `depends_on` untouched.
- **Personal finance data is sacred.** The legacy `personal-db` (5433) volume holds real personal data; retiring it is gated on explicit confirmation.

---

## Phase 1 — Low-risk service consolidation and cleanup — *complete 2026-06-12*

**Why:** This phase fixes the real service breakage, cuts duplicated CLI boilerplate, and cleans up stale dev-infra without changing the backend runtime shape. The backend is already consolidated; this phase reduces maintenance and local-dev confusion while preserving production topology.

### Workstream A — Lock in the finance regression fix

1. **DONE:** repointed all three to `require("@wa-aas/contracts/billing-credit-contract")` (resolves to the canonical `.cjs` via workspace symlink). Verified: all load, `bill-boy` smoke test passes, both CLIs run.
2. **DONE:** added `scripts/quality/check-service-require-paths.mjs` and wired `quality:service-require-paths` in root + `launch/package.json`. The guard checks migrated service `require(...)` paths into `packages/`/`libraries/` and fails if they no longer resolve.
3. **DONE:** corrected stale finance usage strings in `services/finance/{bill-boy,front-man,token-manager}/src/index.js` from the old `services/finance-app/...` paths to `services/finance/...`.

**Verified:** `node services/finance/{bill-boy,front-man,token-manager}/scripts/smoke-test.js`; `node scripts/quality/check-service-require-paths.mjs`.

### Workstream B — Build the `@wa-aas/pipeline-runtime` shared library

**Why:** ~16 CommonJS "planner/artifact" CLIs each duplicate the same `parseArgs`, `src/utils.js` (JSON I/O, slugify, ensureDir…), and artifact-emission scaffolding. No shared lib exists. This workstream only *creates* the lib (no migration), so it's purely additive.

1. **DONE:** created `libraries/pipeline-runtime/` → `@wa-aas/pipeline-runtime` (CommonJS; `@wa-aas/*` naming and workspace package shape). Absorbed shared boilerplate:
   - `parseArgs(argv)` → `{command, options}` + `printHelp` (canonical pattern: `services/crm/sales-pipeline/src/index.js`).
   - I/O/utils duplicated across every `services/*/src/utils.js`: `readJson/writeJson/writeText/ensureDir/formatJson/slugify/compactObject/asArray/unique/normalizeWhitespace` (+ `loadEnvFile` from `services/creative/design-pipeline/src/utils.js`).
   - `ArtifactWriter` standardizing `outputDir/<requestId-slug>/*.json|.md` emission (pattern: `services/crm/sales-pipeline/src/pipeline.js`, `services/finance/bill-boy/src/billing.js`).
2. **DONE:** added a package `test` script (`node scripts/smoke-test.js`) covering argument parsing, normalization/scoring helpers, spreadsheet address helpers, JSON I/O, and `ArtifactWriter`.

**Verified:** `node -p "require.resolve('@wa-aas/pipeline-runtime')"`; `node libraries/pipeline-runtime/scripts/smoke-test.js`; package JSON parse check for root, launch, shared runtime, and edited finance app packages.

### Workstream C — Migrate the ~16 CLIs onto the shared lib

**Why:** The actual de-duplication payoff. It's **maintenance surface reduction, not a runtime/process change** — these are file-emitting CLIs with no HTTP backend handoff, so nothing "runs" differently.

1. **DONE:** migrated the 16 CommonJS planner/artifact services to `require("@wa-aas/pipeline-runtime")`. Domain logic (`pipeline.js`/`billing.js`/etc.) stayed per-service.
2. **DONE:** left ESM/outlier services (`driver-license-renewal`, `repo-markdown-ingestor`, `agent-evals-local`) out of scope.
3. **DONE:** deleted the now-dead local `src/utils.js` files from the migrated services.

**Verified:** smoke tests passed for the migrated finance, CRM, creative, project-management, chat, and spreadsheet services. The migration was utility/parser-only; no HTTP runtime/process topology changed.

### Workstream D — Dev-infra and compose cleanup

**Why:** Stale dev config and opt-in legacy DBs add confusion and extra containers. The runtime consolidation here is *already the default* — this is cleanup, not migration.

1. **DONE:** retired the legacy standalone finance DB launch paths from active scripts/config: removed the standalone compose files, legacy target branches, `airtable-raw:docker:*` scripts, 5433/5434 port registry entries, and SBOM compose references. No local data volumes were deleted or mutated.
2. **DONE:** reconciled the misleading `backend` compose banner with an accurate note that backend runs through the host Gradle/Micronaut path in default dev. `cloudflared` definitions and dependency edges were left untouched.
3. **DONE:** added `cold-postgres` to `P0_SERVICES`; removed the dead `projects/wa-aas` conditional; corrected the sandbox workspace mapping in `dev-stack-config.mjs`.

**Verified:** stale-reference scans for `5433`/`5434`, legacy target env vars, and deleted compose names are clean across active scripts/config; `bun scripts/dev/restart-p0-smoke.mjs --plan` lists `postgres`, `cold-postgres`, `hot-redis`, `redpanda`, `minio`, `backend`; `bun --no-install scripts/dev/run-root-dev.mjs --scope full --dry-run` resolves the default stack units without starting containers.

### Phase 1 completion evidence

- `node scripts/quality/check-service-require-paths.mjs`
- `node libraries/pipeline-runtime/scripts/smoke-test.js`
- `node services/finance/{bill-boy,front-man,token-manager}/scripts/smoke-test.js`
- Service smoke tests across the migrated CRM, creative, project-management, chat, and spreadsheet services.
- `node -p "require.resolve('@wa-aas/pipeline-runtime')"`
- Package JSON parse check for edited workspace/package manifests.
- Stale-reference scans for the retired 5433/5434 standalone finance DB paths.
- `bun scripts/dev/restart-p0-smoke.mjs --plan`
- `bun --no-install scripts/dev/run-root-dev.mjs --scope full --dry-run`

---

## Phase 2 — Schema and storage consolidation (heavy, gated — plan only)

**Why:** Two large in-flight migrations remain: `chat_*` → `inbox_os.*` (two parallel, unlinked messaging stores) and chat/creative media → `asset_records` (`asset_records` exists in migration V111 but nothing is migrated onto it). A phased program is already documented in `.agents/reports/data-security-compliance/DATABASE_UPGRADE_STRATEGY.md` (Program B) and `DATABASE_STRUCTURE_REPORT.md` (S6, S11). Multi-week; risks data.

**Gated — do not execute without an ADR + RLS decision.** Concrete first deliverables only:
1. **ADR: messaging authority.** Decide `chat_*` vs `inbox_os.*` as source of truth; today neither is authoritative and there's no FK between them.
2. **RLS posture decision first.** Migration V121 wrote ~1,112 policies but they're dormant (no `FORCE`, app sets no GUCs). Migration predicates depend on resolving this.
3. **One reversible step for media:** harden the `asset_records` substrate (streaming serve, GC/physical delete, storage adapter) and stand up **dual-write** for *new* chat attachments only — no backfill, no read-path flip.

**Verify:** ADR merged; dual-write writes new uploads to both `chat_attachment_objects` and `asset_records` with checksum match; reads unchanged. Backfill/cutover is a separate follow-up plan.

### Phase 2 starter artifacts — 2026-06-12

- **Proposed ADR:** `.agents/Scrolls/architecture/adrs/adr-2026-06-12-messaging-authority-rls-and-attachment-assets.md`.
- **Execution checklist:** `.agents/reports/checklists/SERVICE_OPTIMIZATION_PHASE_2_CHECKLIST.md`.
- **Current recommendation:** target `inbox_os.*` as the canonical messaging authority, make RLS live through the staged restricted-role/GUC path, and use `asset_records` as the binary-media authority while keeping message-local attachment rows for joins/UI hydration.
- **Important correction to this phase summary:** the current tree already contains dormant RLS GUC propagation and a Testcontainers isolation harness; the remaining RLS gate is proving/running that harness, role provisioning, staging performance, and the cutover runbook.
- **No data migration executed:** no backfill, role cutover, `FORCE ROW LEVEL SECURITY`, or chat attachment read-path flip has happened as part of the starter work.

---

## Sequencing & risk summary

| Phase | Effort | Risk | Runtime / "smoother" payoff | Gate |
|---|---|---|---|---|
| 1 Low-risk service consolidation and cleanup | Done | Low–Med | Fixed finance crash, reduced duplicated service code, fewer dev DB paths, clearer config | Complete; no data volumes deleted; tunnel untouched |
| 2 Schema/storage consolidation | Started | High (data) | Real runtime/data simplification by retiring parallel stores | Owner acceptance + RLS harness + expand-contract evidence |

Recommended order from here: kick off **Phase 2** separately by ADR. Phase 1 did not touch the tunnel or production data; Phase 2 does not execute until the ADR and RLS decisions are explicit.
