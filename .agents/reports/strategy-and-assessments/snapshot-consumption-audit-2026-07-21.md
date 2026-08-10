# Snapshot consumption audit — how apps and tools consume snapshots

Date: 2026-07-21
Scope: the **data/reporting-snapshot pattern** (`*_snapshots` tables, `snapshotVersion`, `snapshot_json`,
`snapshotStale`). Excludes jest/vitest UI snapshot testing and the DS `headerSnapshot` prop.
Method: six parallel read-only mappers (shared-contract, finance, CRM, creative, chat+collab, tooling/CI).
Status: **audit only — no code changed.**

---

## 1. The one-paragraph answer

There is no snapshot *pattern* in this repo. There are eight tables that share a `_snapshots` suffix and
almost nothing else — five different "as of" column names, six different JSON blob names, and a
`snapshot_version` column that exists in exactly one of them. Apps break because **every domain places its
type-validation boundary at a different hop, so every domain has a different unguarded one**, and because
**no snapshot anywhere carries a payload-schema version**, so a producer-side shape change is undetectable
by construction. Three of the eight tables are dead schema. Six well-built staleness gates exist and none
of them run in CI.

---

## 2. Inventory: what actually exists

| Table | Producer | Consumer | Verdict |
|---|---|---|---|
| `finance_reporting_snapshots` | ingest endpoint + CLI (no cron) | finance-app via Kotlin | **Live** |
| `chat_directory_snapshots` | 8 sync services (on-demand) | chat-app + CRM views | **Live** |
| `crm_forecast_snapshots` | HTTP POST (on-demand) | accuracy baseline only | **Live, auxiliary** |
| `crm_sales_leaderboard_snapshots` | HTTP POST (on-demand) | prior-rank delta only | **Live, auxiliary** |
| `creative_reporting_snapshots` | **local seed script only** | creative-app | **Live, seed-fed** |
| `creative_live_metrics_snapshots` | **none** | route exists, UI stubbed | **DEAD** |
| `crm_admin_analytics_snapshots` | **none** | **none** | **DEAD** |
| `project_collaboration_whiteboard_snapshots` | **none** | **none** | **DEAD (DDL only)** |
| `ops_dead_letter_summary_snapshots` | ops repo | ops controller | Live; unscoped **by design** |

Note the two CRM tables are *auxiliary*: the forecast and leaderboard the UI renders are computed live from
`crm_deals`. "Snapshot" is a misnomer for that read path — which is why their failure mode is mild.

**A shared `SnapshotEnvelope<T>` already exists and has zero importers**
(`apps/app-shell-app/contracts/platform/src/envelopes.ts:1`). Three domains re-declare its first three
fields verbatim rather than import it.

---

## 3. Root causes, ranked by contribution to breakage

### 3.1 The validation boundary is inconsistent — each domain guards a different hop

| Domain | DB → Kotlin | Kotlin JSON → TS |
|---|---|---|
| Finance | **Safe** (typed accessors, fail loud) | **Blind cast** — `response.json() as Promise<T>`, zero zod |
| Creative | **Unguarded** — `readJsonOrDefault` has *no try/catch* | **Strict** — `assertCreativeBackendPayload` walks every field |
| CRM | Typed, but fail-loud (no catch) | **Blind cast** — same choke point |
| Chat | Jackson bind, no per-row isolation | **Blind cast** — `response.json() as Promise<TData>` |

Key sites:
- `apps/finance-app/src/features/finance/api.ts:686-692` — blind cast
- `apps/app-shell-app/platform/static-server/src/backend-query.ts:85-93` — the CRM/shared blind cast
- `services/creative/.../CreativeFrontendRepository.kt:1086-1091` — no try/catch, while its two sibling
  repos in the same service *do* wrap the identical call
- `apps/crm-app/src/features/crm-core/payload-normalizer.ts:39-88` — reads like validation, only supplies
  defaults for *absent* keys; blind to *wrong* values

Consequence: a backend shape change reaches React uncaught and surfaces as a runtime TypeError on a
missing nested field.

### 3.2 No payload-schema version exists anywhere

Repo-wide grep for version-comparison patterns returns **zero** snapshot hits.

- Finance: no version column, no field on the upsert request, no lineage version. Mismatch is
  *undetectable*, not merely unenforced.
- CRM: `formula_version NOT NULL DEFAULT 'crm-sales-leaderboard-v1'` and `source_version` are
  **write-only** — absent from every SELECT list and every predicate. Someone modelled a formula version
  and never read it.
- Creative: `snapshotVersion` is **fabricated from epoch millis when NULL**
  (`CreativeFrontendRepository.kt:224`), so "version present" is never a meaningful signal.
- Chat: `snapshot_version` is a *content* tag used only for producer dedupe, not a schema tag.
- Everywhere: consumption is cosmetic — ~20 CRM call sites all string-interpolate it into a badge.

### 3.3 No error isolation on deserialization

One malformed jsonb row throws uncaught out of the repository and 500s the **entire route** — including
the live-computed parts that never needed the snapshot. True in CRM (forecast + leaderboard), creative,
and chat (`?: continue` skips NULL rows but nothing catches a parse failure).

### 3.4 Staleness exists in exactly one domain

Finance alone computes freshness (`FinanceService.kt:3117-3123`, configurable `maxSnapshotAgeDays`,
default 2) and drives real critical/warning UI. Creative, CRM, and chat all `ORDER BY ... DESC LIMIT 1`
and render a years-old snapshot with no signal.

Ironic corollary: finance's producer has **no cadence** (`finance-snapshot-ingest.yml` cron is deliberately
commented out), so the one domain that detects staleness will trip permanently until someone dispatches it.

### 3.5 The staleness gates that exist are wired to nothing

Six `--check` gates — `assets:check`, `index:check`, `strategy:verify`, `route:index:check`,
`tools:index:check`, `events:index:check` — and a sweep of `.github/workflows/**` found producer/gate
tokens in exactly one file. `assets:check` is worse than unwired: no workflow builds `sites/**` at all.

Caveats: `tools:index:check` compares only summary counts, so content drift with stable counts passes
silently. And the schema packs are declared `"generated-mirror"` with **no** `--check` proving the mirror
matches its authority — the highest-value place to apply the leadcarvan idiom.

---

## 4. Tenant-isolation findings (separate track — treat as security, not hygiene)

With no live RLS, app-layer scoping is the only isolation.

1. **`chat_directory_snapshots` is effectively single-tenant.** Reads are scoped to two *config constants*,
   not the session (`PostgresChatAppFrontendRepository.kt:429-443`). Every tenant's sync writes into the
   same singleton workspace, and `clearWorkspaceSnapshot` deletes the previous tenant's rows. Session is
   checked for authorization, never for data scoping. **Cross-tenant read and write.**
2. **Finance ingest token is a cross-tenant write capability.** The token-authenticated overload
   (`FinanceService.kt:3194-3213`) has no session and trusts caller-supplied `organizationId`.
   Session-authenticated writes are correctly org-pinned.
3. **Creative `findLatestAnyScope()` has no WHERE clause** (`CreativeFrontendRepository.kt:198-212`).
   Flag-gated (`creative.local-snapshot-fallback-enabled`, default false); if enabled outside local dev,
   org A resolves to org B's scope.
4. Widening by design, worth confirming: `includeOrgFallback = true` (CRM + creative) exposes org-level
   `workspace_id IS NULL` rows across workspaces; finance falls back workspace→org.

Finance and CRM session-based reads are otherwise correctly scoped and fail closed.

---

## 5. Recommendations, ranked by (breakage prevented ÷ effort)

**Do not consolidate the database.** The eight tables share no column beyond `id`/`created_at`, and finance
has no JSON blob at all (38 typed columns). A unifying migration is high-risk and buys little.
The leverage is entirely at the read boundary and in CI.

| # | Action | Effort | Why it pays |
|---|---|---|---|
| 1 | **Wrap every snapshot blob deserialization in try/catch with a typed fallback**, matching the sibling repos that already do it | S | Converts "one bad row 500s the route" into a degraded panel. Biggest crash reduction per line changed. |
| 2 | **Add `schema_version` to `project_collaboration_whiteboard_snapshots` now** | XS | It has no writers yet. Free today, a migration later. |
| 3 | **One validated parse at each app's fetch choke point** — `backend-query.ts:93`, finance `api.ts:692`, chat `offline-query.ts`. Creative's `contract.ts` asserter is the working in-repo model to copy | M | Turns silent shape drift into a caught, attributable error at the boundary. |
| 4 | **Fix chat's config-slug tenant scoping** (§4.1) | M | Cross-tenant data exposure. |
| 5 | **Session-scope the finance ingest token** (§4.2) | S | Cross-tenant write. |
| 6 | **Wire the existing `--check` gates into `ci.yml`**; fix `tools:index:check` to diff content, not counts; add a schema-pack mirror gate | S–M | Six gates already built and paid for, enforcing nothing. |
| 7 | **Adopt the orphan `SnapshotEnvelope<T>`** in the three frontend models already matching its shape | S | Makes the version field real in one place before spreading it. |
| 8 | **Drop or wire the three dead tables** | S | They appear in schema catalog, graph viewer, and RLS baseline while provably unused. |
| 9 | **Generalize finance's staleness contract** to creative/CRM/chat once #3 exists | M | Only after a validated boundary exists to hang it on. |
| 10 | Decide finance ingest cadence (dormant cron) — needs a human owner, per the workflow's own header | — | Blocked on a decision, not code. |

Sequencing: 1–2 are same-day and independent. 4–5 are the security track and can run in parallel.
3 is the structural fix; 9 depends on it. 6 is independent and cheap.

---

## 6. Traps worth recording

- **Three names, three subsystems.** `snapshotVersion` in CRM comes from `crm_sync_runs`, *not* from any
  `*_snapshots` table. `raw_snapshot_json` is the Airtable import blob (write-and-retain, never read).
  `snapshot_json` in CRM is `crm_automation_versions`, a different subsystem. Grepping the identifier
  crosses three unrelated pipelines.
- **`DEFAULT_SNAPSHOT_VERSION` (14 sites) is a red herring** — dataset labels in one-off backfill scripts
  (`bestcompany-solar-companies-2026-06-21`), unrelated to the schema-version field.
- **`"status": "ready"`** is returned by whiteboard endpoints that persist nothing, and contract tests
  assert those descriptor strings — so a non-functional pipeline reads green.
- **DDL is duplicated 4–5× per table** (Flyway + `apps/*/db/postgres-schema/` + `libraries/artifacts/
  schema-packs/`). Chat already has index drift: two indexes declared in the Drizzle mirror are absent
  from V69 and the packs, on the hot `generated_at DESC` ordering.
- **CRM `visibility` migration hazard:** V204 rewrote `'rep'`→`'personal'`; writers still emitting `'rep'`
  now violate the CHECK.
