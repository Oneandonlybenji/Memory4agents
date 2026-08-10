# WA-AAS Repo-Wide Improvement Program Status

Date: 2026-07-16 (America/New_York)

Checkout:
`/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/030b4058661a168e5de36cd4b36e76dd3b5cca0144f482a9239d6350b8137e1f`

Assessment:
[`REPO_WIDE_IMPROVEMENT_ASSESSMENT_2026-07-16.md`](REPO_WIDE_IMPROVEMENT_ASSESSMENT_2026-07-16.md)

Strategy:
[`REPO_WIDE_IMPROVEMENT_EXECUTION_STRATEGY_2026-07-16.md`](REPO_WIDE_IMPROVEMENT_EXECUTION_STRATEGY_2026-07-16.md)

Checklist:
[`repo-wide-improvement-execution-checklist-2026-07-16.md`](../../Scrolls/checklists/repo-wide-improvement-execution-checklist-2026-07-16.md)

## Program control

Program owner: `platform-ops`.

| Workstream | Accountable owner | Primary evidence destination |
| --- | --- | --- |
| Public/runtime truth | `platform-ops` | `cto-move-1-live-serving-topology-checklist.md` |
| Authorization and secrets | `security-platform` | `rbac-rls-resource-ownership-checklist.md`; `cto-move-13-sops-secret-rotation-checklist.md` |
| Contracts and guardrails | `platform-architecture` | `cto-move-9-boundary-rules-enforcement-checklist.md`; `cto-move-15-script-metadata-sprawl-checklist.md` |
| Tenant data and integrity | `platform-backend` | `rbac-rls-resource-ownership-checklist.md`; `cto-move-14-dr-rls-productionization-checklist.md` |
| Test and type evidence | `QA` | `cto-move-4-quality-gates-strictness-checklist.md`; `cto-move-10-backend-service-tests-checklist.md` |
| Consolidation and ownership | `platform-architecture` | route ownership indexes and app-local owner checklists |
| Operational maturity | `platform-ops` | staging, observability, SLO, DR, and full-suite owner checklists |

## Temporary freeze

Broad new app, route, integration, and public-domain expansion is frozen through
the Phase 2 exit gate. An exception requires approval from `platform-ops` and the
accountable workstream owner, plus:

- owner and expiry/review date;
- written reason the work cannot wait;
- route/module and data ownership;
- permission and tenant-scope review;
- focused test and telemetry plan;
- rollback or retirement condition.

Record approved exceptions in the weekly review section below and in the closest
owner checklist. Unrecorded exceptions are not approved.

## Refreshed baseline

All commands were run from the checkout above on 2026-07-16 unless another working
directory is shown.

| Metric | Command or evidence | Current result | Proof |
| --- | --- | --- | --- |
| Public redirects | `curl --include` against `https://wa-aas.com/`, `/login`, `/features`, and `/crm` | All sampled routes return `308` to the same path on `leadcaravan.com`; canonical public gate remains open. | Public |
| Shell boundaries | `bun run quality:shell-boundaries` | Passes with zero unapproved findings; the owner-tagged baseline decreased from 34 rows to 10. | Test |
| Route generation | `bun run quality:shell-routes` | Passes with zero new findings; the 7-row baseline remains. | Test |
| Implementation-only routes | Generated route inventory plus owner-classification verification | 392 rows: 344 Sandbox internal-only exceptions, 47 CRM contract candidates, and 1 App Shell compatibility wrapper; every row has an owner and review date. | Source |
| RLS | `bun run security:rls`; [`RLS_SCHEMA_OWNERSHIP_AUDIT_2026-07-16.md`](../data-security-compliance/RLS_SCHEMA_OWNERSHIP_AUDIT_2026-07-16.md) | Source-aware checker passes for 496 final tenant-scoped tables across 262 authoritative SQL files: zero unapproved findings and 33 owner-tagged, dated exceptions. | Test |
| Secrets | `bun run security:secrets` | Passes after all 22 starting matches were classified; no confirmed live credential was found and zero unallowlisted matches remain. | Test |
| Focused route suite | Explicit 13-file `bun test` route-contract command recorded in the route indexes | 87 pass, 0 fail, 332 assertions across App Shell, Sandbox, Chat, Creative, CRM, Customer Success, Finance, Game, Legal, Product, Projects, and Tech. | Test |
| Local assets | Asset inventory CSV | 17 normalized missing references; raw CSV contains 18 `missing` strings. | Source |
| Public asset types | `curl --include` for promoted Book With Benji and One And Only Benji hero paths | Both return HTTP 200 with `text/html` stale legacy pages instead of image bytes. | Public |
| Type suppression | `rg` for `ignoreBuildErrors: true` and production `@ts-nocheck` | App Shell and Chat suppress build type failures; two CRM workflow-builder production files use `@ts-nocheck`. | Source |
| Coverage | Root `package.json` and quality-script inspection | No root package-level coverage ratchet. | Source |
| Checklist rows | Sum `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.json` | 254 indexed checklists, 6,697 done, 6,219 open; generated 2026-07-16T13:40:39Z. | Source |
| Tools index | `bun run tools:index:check` and the `launch/` compatibility alias | Both report no count drift after the generated catalog refresh. | Test |
| Root/launch command contract | Focused command-contract and domain-origin tests | 7 tests and 178 assertions pass; supported targets resolve and bounded smoke modes execute from both working directories. | Test |
| Repo structure | `bun run check:repo-structure` and the `launch/` compatibility alias | Both reach the same root-aware checker and fail with 1,156 unapproved findings over the 2,384-row baseline. | Test |
| SQL/schema ownership | SQL naming guard, ownership drift guard, migration doctor, and schema smokes | 460/460 SQL manifest coverage; six exact mirror pairs; zero unguarded rerunnable triggers; zero unapproved migration compatibility findings; Platform/Chat/CRM/Finance/Creative/Projects smokes pass. | Test |
| Foreign-key indexes | `db:foreign-key-index-audit`, fresh V263 smoke, and V259-to-V260 smoke | V259 baseline: 753/1,417 unindexed with 45 P0. V260 adds all 45 priority indexes; clean V263 result is 708 remaining with P0/P1/P2 = 0/95/613 and zero invalid or expired risk decisions. | Runtime/Test |
| Append-only audit trails | `db:append-only-audit`, fresh V263 smoke, and V262-to-V263 smoke | The reviewed registry passes at 12/12 protected with zero cascade findings; rolled-back UPDATE and DELETE probes are rejected. Operational mutable event tables are explicitly excluded by scope decision. | Runtime/Test |
| Reversible secrets at rest | [`REVERSIBLE_SECRET_ENCRYPTION_AUDIT_2026-07-17.md`](../data-security-compliance/REVERSIBLE_SECRET_ENCRYPTION_AUDIT_2026-07-17.md) | MFA TOTP secrets and Google Calendar OAuth tokens encrypt with the shared AES-256-GCM envelope; startup backfills legacy rows; 11 focused tests pass, including raw PostgreSQL ciphertext proof. | Runtime/Test |
| High-growth retention | [`HIGH_GROWTH_RETENTION_AUDIT_2026-07-17.md`](../data-security-compliance/HIGH_GROWTH_RETENTION_AUDIT_2026-07-17.md) | Growth set confirmed; platform events retain an existing 90-day purge; V265 and an advisory-locked scheduled job add bounded `memory_events.ttl_at` cleanup. Remaining table policies and fresh migration proof are open. | Source/Test |

## Phase 1 work packages

| Package | Owner | Acceptance | Evidence path | Status |
| --- | --- | --- | --- | --- |
| Public hostname and asset truth | `platform-ops` | Registry, generated edge config, deployed routes, and promoted assets agree. | topology checklist plus public probes | Source aligned; public deployment blocked |
| Operator and Sandbox authorization | `platform-backend` | Service-run/workflow reads are tenant-scoped; Sandbox requires platform admin plus `app.sandbox.access`; negative tests pass. | RBAC/RLS checklist plus focused Gradle tests | Complete |
| Secret finding triage | `security-platform` | Every match classified, confirmed credentials rotated, zero unallowlisted findings. | SOPS/rotation checklist plus canonical scan | Complete for scanner triage; broader SOPS program remains open |
| Projects Scrolls access | `project-management` | Access policy, temporary enforcement, indexing/caching rules, and exact-route proof agree. | `apps/project-management-app/SCROLLS_ACCESS_POLICY.md`, focused tests, runtime probe | Source/test complete; runtime blocked |

Every umbrella row points to an owner checklist, generated index, focused test, or
public/external proof lane. Detailed implementation rows remain in those owner
lanes; the umbrella only records dependencies and phase gates.

## Weekly review

Use this document as the weekly entry point. Append one dated subsection with:

1. metric movement from the refreshed baseline;
2. completed owner-checklist rows and evidence links;
3. approved exceptions and expiry dates;
4. public, provider, DNS, GitHub, or environment blockers;
5. next bounded owner batches and stop conditions;
6. explicit phase-gate decision.

### 2026-07-16 review

- Metric movement: secret findings moved from 22 requiring triage to zero
  unallowlisted findings; route generation moved from one new finding to zero.
- Completed owner work: canonical WA-AAS source ownership and generated tunnel
  alignment; service-run tenant scoping; Sandbox permission hardening; secret
  scanner triage; root/launch command-contract parity and smoke coverage; App
  Shell boundary classification, executable-import cleanup, and baseline ratchet.
- Exceptions: none approved.
- External blockers: `wa-aas.com` still redirects to Lead Caravan; two promoted
  hero paths still serve stale HTML; `yourhvacinfo.com` does not resolve. The
  running App Shell container mounts `/mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send`
  rather than this checkout.
- Projects runtime probe: the stale running stack redirects
  `/projects/scrolls` to login but returns HTTP 200 for
  `/projects/scrolls-manifest.json`. This checkout now excludes all Scrolls pages,
  documents, manifests, indexes, and status artifacts from the local asset bypass;
  deployment/runtime proof remains open.
- Command-contract proof: route-index dry runs and tools-index checks pass from
  both root and `launch/`; repo-structure and RLS aliases return identical guard
  findings rather than stale-path errors. The Docker-enabled domain-origin audit
  sees two ready connectors for each production tunnel but reports four App Shell
  origin failures because current container metadata resolves `app-shell` to a
  `sandbox` container with no published port 3000.
- Boundary proof: 18 unapproved findings were reduced to zero; the two executable
  Creative cross-app test imports now use published route-ownership contracts,
  false positives are narrowly excluded, and the baseline fell from 34 to 10
  owner-tagged, dated rows. A synthetic import still fails the guard.
- Route-contract proof: the focused route suite moved from 81 pass with 8
  fail/error to 87 pass and zero fail across 13 files. Projects now contracts all
  40 mounted canonical routes, Product explicitly classifies its GL bridge, CRM
  verifies the shared 46-route GA scope, and Game owns a single `/game` preview
  contract whose unsupported deep links return 404.
- Route-inventory proof: implementation-only rows fell from 419 to 392. All 392
  residual rows are owner-classified in the generated CSV: 344 Sandbox
  internal-only exceptions, 47 CRM contract candidates, and one App Shell
  compatibility wrapper. The targeted route-index check reports current artifacts.
- RLS/schema proof: the old 224-row result mixed authoritative history,
  generated mirrors, and desktop SQLite. The runtime-aware analyzer found 112
  current authoritative gaps; V259 adds 79 direct-key policies. The canonical
  gate now passes across 496 tables with zero unapproved findings and 33 dated
  exceptions: 27 Projects Drizzle, four Finance parent-join cases, and two
  pre-auth identity tables. Fresh and V258-to-V259 Flyway smoke paths passed;
  restricted-role and exception burn-down remain open.
- Schema-ownership proof: the Personal DB move is reflected in workspace maps,
  generators, script probes, environment lookup, and Projects compatibility
  sources. The SQL filename and ownership guards now pass, the phase-2 manifest
  covers all 460 current SQL files, and the V185 compatibility false positive is
  regression-tested. Offline-capable Platform, Chat, CRM, Finance, Product,
  Projects, and Creative packs were regenerated. Finance Airtable Raw and
  Personal DB remain blocked on approved provider snapshots or credentials.
- Launch DB alias proof: migration source-check, SQL naming/ownership guards,
  schema generation dry-run, and schema sync dry-run all execute successfully
  from `launch/` after replacing stale root-relative paths with `../` targets.
- CI enforcement proof: `db:migrations:source-check` now includes the
  expand/contract compatibility rules, and all three CI validation jobs run the
  SQL filename plus exact-mirror/trigger guards. Actionlint and the required-check
  manifest validator pass.
- Database-integrity proof: the runtime-backed foreign-key audit catalogs all
  1,417 constraints. V260 removes the 45 P0 message, event, delivery, workflow,
  service-run, audit, and finance findings. Fresh V260 and V259-to-V260 Flyway
  paths validate, and the root audit alias passes `--fail-on-p0`; 95 P1 and 613
  P2 candidates remain workload-gated. Every deferred row retains its
  product/data owner, while the validated risk register assigns Data Platform
  accountability and dated P1/P2 reviews with explicit promotion evidence.
- Append-only proof: the strict registry audit failed against V260 with 17
  missing-trigger/cascade findings. V261-V263 protect all 12 reviewed audit and
  financial-ledger tables, remove their cascade paths, and pass with
  rolled-back UPDATE/DELETE rejection proof. Creative seeding is
  insert-idempotent, `tech_server_action_events` retains its V126 protection,
  and mutable delivery/retry/status event tables are explicitly excluded as
  operational state machines.
- Delivery-check proof: QA smoke wrappers now fail closed on unreachable intended
  origins unless the caller explicitly opts out. The Playwright orchestrator
  fails zero-test/all-skipped suites, reports partial skips, and the nightly
  cadence now covers 16 deterministic configs with two managed-environment
  configs explicit. Focused policy/reporter tests pass 8/8.
- GitHub proof boundary: required-check names map to producing workflows and
  required PR workflows have unfiltered pull-request triggers. Live ruleset,
  bypass, review, force-push, and red-check merge-block state remain external;
  this checkout has no `gh` executable.
- Next batches: deploy the exact checkout for canonical-host, hero-asset, and
  Projects Scrolls proof; verify external fail-closed GitHub enforcement; then
  reconcile Projects Drizzle, replace the Finance RLS exceptions, and select
  owner-reviewed P1 foreign-key indexes using production workload evidence.
- Gate decision: Phase 1 remains open. Do not advance broad consolidation while the
  canonical-host and Projects access risks are unresolved.
