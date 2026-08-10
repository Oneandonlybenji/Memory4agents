# Snapshot Consumption Hardening Strategy

**Date:** 2026-07-21
**Status:** Proposed execution strategy
**Primary owners:** App Shell / Contracts, Finance, CRM, Creative, Chat, Security/Auth, Platform CI

## Artifact Chain

- Evidence report: [Snapshot consumption audit](../../../reports/strategy-and-assessments/snapshot-consumption-audit-2026-07-21.md)
- Execution checklist: [Snapshot consumption hardening checklist](../../../Scrolls/checklists/snapshot-consumption-hardening-checklist-2026-07-21.md)
- Related: [RBAC apps and tools remediation strategy](./rbac-apps-tools-remediation-strategy-2026-07-17.md) — the tenant-scoping findings here are instances of that strategy's contract.

## Scope

The **data/reporting-snapshot pattern**: `*_snapshots` tables, `snapshotVersion`, `snapshot_json`,
`snapshotStale`. Explicitly excludes jest/vitest UI snapshot testing and the design-system
`headerSnapshot` prop, which share the word and nothing else.

## Objective

Make a producer-side shape change **detectable at a boundary** instead of arriving as a runtime
TypeError in a React component, and make a malformed row degrade one panel instead of 500-ing a whole
route.

This is not a database consolidation. The eight `*_snapshots` tables share no column beyond
`id`/`created_at`, and finance has no JSON blob at all (38 typed columns). A unifying migration is high
risk and low yield. **All the leverage is at the read boundary and in CI.**

## Findings That Drive The Plan

1. **The validation boundary is inconsistent per domain, so each domain has a different unguarded hop.**
   Finance is safe DB→Kotlin and blind-cast Kotlin→TS. Creative is the exact inverse: a strict
   `assertCreativeBackendPayload` on the TS side, and a `readJsonOrDefault` with **no try/catch** on the
   Kotlin side that actually touches the JSONB — while two sibling repos in the same service *do* wrap
   the identical call. CRM and chat blind-cast on the TS side.
2. **No snapshot carries a payload-schema version.** Repo-wide grep for version-comparison patterns
   returns zero snapshot hits. CRM's `formula_version` / `source_version` are write-only — absent from
   every SELECT list and predicate. Creative fabricates `snapshotVersion` from epoch millis when NULL.
   Chat's `snapshot_version` is a content tag used only for producer dedupe.
3. **No error isolation on deserialization.** One malformed jsonb row throws uncaught out of the
   repository and fails the entire route, including live-computed data that never needed the snapshot.
4. **Response DTOs are hand-authored.** No `@generated`/`DO NOT EDIT` markers anywhere in
   `apps/app-shell-app/contracts/`, and no `contract:generate` script in root or `launch/` package.json.
   The drift vector is hand-maintained TS interfaces diverging from Kotlin `@Serdeable` models.
   Codegen is a future option, not a currently-wired lever.
5. **Staleness exists only in finance** — and finance's producer has no cadence, so the one domain that
   detects staleness will trip permanently until someone dispatches the dormant workflow.
6. **Six `--check` gates exist and none run in CI.**
7. **Three of eight tables are dead schema.**

## Operating Principles

1. **Validate at the boundary you own.** Each app validates what crosses into it, rather than trusting
   the producer. Creative's `contract.ts` asserter is the working in-repo model to copy.
2. **A caught error must be reported, never swallowed.** A well-typed blob's deserialization fails
   almost exclusively on model drift — the exact problem being solved. Catching it without telemetry
   converts a loud 500 into a silently-blank finance panel, which is worse. Every `catch` added must
   log and emit.
3. **Version tags are schema tags or they are decoration.** A version field nothing compares is
   cosmetic. Either compare it or do not add it.
4. **Degrade the panel, not the route.** Snapshot-derived enrichment failing must not take down
   live-computed data.
5. **Tenant scoping is app-layer only.** No live RLS backstop; a snapshot read missing an org filter
   both breaks and leaks.
6. **Provision version discriminators before writers exist.** Free pre-launch, a migration after.
7. **Prefer wiring an existing gate over authoring a new one.** Six are already built and paid for.

## Execution Tracks

Two tracks run in parallel. They are separated because they differ in severity class, not sequence.

### Track A — Security (cross-tenant exposure)

Not hygiene. With no live RLS, these are live data-exposure defects.

- **A1. `chat_directory_snapshots` is effectively single-tenant.** Reads scope to two *config
  constants*, not the session (`PostgresChatAppFrontendRepository.kt:429-443`). Every tenant's sync
  writes the same singleton workspace; `clearWorkspaceSnapshot` deletes the previous tenant's rows.
  Session is checked for authorization, never for data scoping. **Cross-tenant read and write.**
- **A2. Finance ingest token is a cross-tenant write capability.** The token-authenticated overload
  (`FinanceService.kt:3194-3213`) has no session and trusts caller-supplied `organizationId`.
- **A3. Creative `findLatestAnyScope()` has no WHERE clause** (`CreativeFrontendRepository.kt:198-212`).
  Flag-gated default-false; if ever enabled outside local dev, org A resolves to org B's scope.
- **A4. Confirm-by-design:** `includeOrgFallback = true` (CRM + creative) exposes org-level
  `workspace_id IS NULL` rows across workspaces; finance falls back workspace→org. Intentional, but
  undocumented and easy to miss — record the decision rather than change it.

### Track B — Structural resilience

Sequenced by (breakage prevented ÷ effort).

- **B1. Error isolation** — wrap every snapshot blob deserialization in try/catch with a typed fallback
  **plus mandatory telemetry**. Cheapest large crash reduction. Creative's sibling repos already show
  the intended shape.
- **B2. Provision `schema_version` on `project_collaboration_whiteboard_snapshots`** — it has no writers
  yet, so this is nearly free today and a migration later.
- **B3. One validated parse per app at the fetch choke point** —
  `apps/app-shell-app/platform/static-server/src/backend-query.ts:85-93` (CRM/shared),
  `apps/finance-app/src/features/finance/api.ts:686-692`, chat's `offline-query.ts`.
- **B4. Wire the existing `--check` gates into `ci.yml`**; fix `tools:index:check` to diff content rather
  than summary counts; add a schema-pack mirror gate (packs are declared `"generated-mirror"` with
  nothing proving the mirror matches its authority).
- **B5. Adopt `SnapshotEnvelope<T>`** in the three frontend models already matching its shape, making the
  version field real in one place before spreading it.

  **Recorded decisions per live table (2026-07-21, B5b):**
  - `chat_directory_snapshots.snapshot_version` — keep as a producer-side content/dedupe tag; it is
    NOT a payload-schema tag and must not be read as one.
  - `crm_forecast_snapshots.formula_version` / `crm_sales_leaderboard_snapshots.source_version` — keep
    as write-only provenance. Comparing them requires producer coordination that doesn't exist yet;
    the operative protections are the B1 error isolation and B3 validated boundary. Revisit only when
    a formula/source actually changes shape.
  - `creative_reporting_snapshots` — the epoch-millis fabrication when `snapshotVersion` is NULL
    (`CreativeFrontendRepository`) is display-only decoration; recorded as a non-signal. Do not branch
    on it.
  - `finance_reporting_snapshots` — no version column by design (38 typed columns, no JSON blob);
    shape drift is caught by the B3 structural asserter at the TS boundary. Adding a column is
    deferred until the dormant ingest pipeline gets an owner (see finance-cadence blocker).
  - `project_collaboration_whiteboard_snapshots` — `schema_version text NOT NULL DEFAULT 'v1'`
    provisioned pre-producer via V275 (B2). The first real producer MUST stamp and the first consumer
    MUST compare it.
- **B6. Resolve the three dead tables** — wire or drop, only after live row-count confirmation.
- **B7. Generalize finance's staleness contract** to creative/CRM/chat. Depends on B3 — there must be a
  validated boundary to hang it on.

## Sequencing

- **Same-week, no-regrets, independent:** B1, B2, B4.
- **Parallel security track:** A1, A2, A3 (A3 may reduce to a flag-removal).
- **Structural:** B3, then B5 and B7.
- **Cleanup, evidence-gated:** B6.
- **Blocked on a human decision, not code:** finance ingest cadence — the workflow's own header requires
  a named schedule owner and a real upstream export before the cron is re-enabled.

## Guardrails For Execution

1. **Never action a deletion off a negative grep.** Before dropping any table, confirm live row counts
   and grep for string-concatenated/dynamically-assembled table names. `PostgresChatAppFrontendRepository`
   already interpolates a table name into SQL (`FROM inbox_os.$tableName`), proving the construct exists
   in this codebase.
2. **`SnapshotEnvelope` is reachable via the barrel** (`platform/src/index.ts:4` re-exports it), so it is
   public API despite zero importers by name. Treat "unused" as "unimported", not "unreachable".
3. **Three names, three subsystems.** `snapshotVersion` in CRM comes from `crm_sync_runs`, not any
   `*_snapshots` table. `raw_snapshot_json` is the Airtable import blob (write-and-retain, never read).
   `snapshot_json` in CRM is `crm_automation_versions`. Grepping the identifier crosses unrelated
   pipelines.
4. **`DEFAULT_SNAPSHOT_VERSION` (14 sites) is a red herring** — dataset labels in one-off backfill
   scripts, unrelated to the schema-version concept.
5. **DDL is duplicated 4–5× per table.** Any migration must update Flyway + `apps/*/db/postgres-schema/`
   + `libraries/artifacts/schema-packs/`. Chat already carries index drift from exactly this.
6. **Per-app `check-types` is hollow in several apps** — a green run is not evidence. Use a real build.

## Definition Of Done

- No snapshot deserialization can fail an entire route.
- Every added `catch` emits telemetry; none swallow silently.
- Every snapshot read is scoped by a session-derived tenant id, or its widening is documented as
  deliberate.
- Every live snapshot table either compares a schema version or has a recorded decision not to.
- The `--check` gates run in CI and can fail a build.
- Dead tables are wired or dropped, with row-count evidence recorded.
