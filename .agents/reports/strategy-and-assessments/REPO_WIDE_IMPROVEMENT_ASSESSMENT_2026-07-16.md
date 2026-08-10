# WA-AAS Repo-Wide Improvement Assessment

Date: 2026-07-16 (America/New_York)

Execution checklist:
[`repo-wide-improvement-assessment-2026-07-16.md`](../../Scrolls/checklists/repo-wide-improvement-assessment-2026-07-16.md)

Follow-up execution strategy:
[`REPO_WIDE_IMPROVEMENT_EXECUTION_STRATEGY_2026-07-16.md`](REPO_WIDE_IMPROVEMENT_EXECUTION_STRATEGY_2026-07-16.md)

Follow-up program checklist:
[`repo-wide-improvement-execution-checklist-2026-07-16.md`](../../Scrolls/checklists/repo-wide-improvement-execution-checklist-2026-07-16.md)

Primary input:
[`ALL_APPS_TOOLS_SITES_ROUTE_ASSET_INDEX_2026-07-15.md`](../frontend-and-design/ALL_APPS_TOOLS_SITES_ROUTE_ASSET_INDEX_2026-07-15.md)

Historical baseline:
[`CTO_REPO_ASSESSMENT.md`](CTO_REPO_ASSESSMENT.md)

## Executive verdict

WA-AAS has unusually broad engineering machinery: route contracts, module metadata,
security catalogs, CI/release workflows, schema generators, quality guards, hundreds
of tests, and durable audit/checklist lanes. The main problem is no longer missing
machinery. It is that ownership, implementation, generated inventories, wrapper
commands, and live deployment state can drift independently while individual checks
still appear healthy.

The repository should pause broad surface expansion for one sprint and restore trust
in four contracts:

1. Public host and asset ownership must match source ownership.
2. Tenant isolation and operator authorization must be enforced in the live path.
3. Route/module/build metadata must describe what actually runs.
4. Green quality signals must prove the behavior their names imply.

Until those are closed, the repo is feature-rich but not consistently production-
trustworthy.

## Current snapshot

| Signal | Current measurement | Interpretation |
| --- | ---: | --- |
| Tracked files | 15,913 | Large but substantially slimmer than the earlier 33,836-file snapshot. |
| Tracked content | 214.3 MiB | Working source is manageable; Git packs still occupy about 576 MiB. |
| Cataloged modules | 65 | 4 promoted, 29 active, 15 transitional, 9 experimental, 5 staging, 3 MVP. |
| Package manifests | 244 | 183 distinct named packages. |
| Package scripts | 1,928 | High discoverability and drift burden. |
| Internal declared dependency edges | 266 | Shared-package changes have broad blast radius. |
| TypeScript/JavaScript source files | 4,845 | Excludes test/spec/build output. |
| Kotlin source files | 1,056 | The backend remains a substantial JVM codebase. |
| SQL files | 449 | Includes authoritative migrations and generated mirrors. |
| TS/Bun tests | 878 | Strong presence, uneven behavioral value. |
| Kotlin tests | 314 | Better backend test presence than older reports assumed. |
| Playwright specs | 30 | Small relative to the number of user-facing routes. |
| Route/page rows | 1,257 | 419 are implementation-only/uncontracted inventory rows. |
| Asset rows | 1,173 | 17 missing references, 9 placeholders, 166 remote dependencies. |
| Indexed checklists | 246 | 28 green, 175 yellow, 43 red. |
| Checklist rows | 6,603 done / 5,929 open | Planning and verification inventory is nearly as large as completed work. |
| Git history | 102 commits / 57 branches | Short, consolidation-heavy history with many renames. |
| Contributor concentration | 68/102 commits by one contributor | Knowledge and change ownership are concentrated. |

The source marker scan found 6,890 `TODO`/`FIXME`/placeholder/stub-style matches,
including 5,801 under `apps/`. This is a triage signal, not an issue count: fixtures,
tests, intentional fallback labels, and generated content inflate it.

## Health dashboard

Mode: Brooks-style health dashboard, repository scope. The unrelated dirty worktree
prevents a fair PR/code-quality score, so the composite redistributes weight across
architecture (40%), debt (33%), and tests (27%).

Scoring method: each dimension is capped at its three most important findings.
Critical deducts 25, High 18, Medium 10, Low 5.

| Dimension | Score | Top finding |
| --- | ---: | --- |
| Architecture | 47/100 | Public/runtime ownership and source contracts disagree. |
| Technical debt | 54/100 | Script, route, module, and compatibility inventories have outgrown their enforcement. |
| Test quality | 54/100 | Many tests exist, but coverage, build suppression, and runtime/E2E proof weaken green signals. |
| **Composite** | **51/100** | Strong foundations, low trust in cross-layer closure. |

### Module dependency graph

```mermaid
flowchart LR
  Users[Users and operators] --> Edge[Cloudflare, DNS, tunnel, workers]
  Edge --> Shell[App Shell Next runtime]
  Edge --> Sites[Standalone Astro and Next sites]
  Shell --> Apps[Mounted product subapps]
  Apps --> Shared[Contracts, ui-kit, app-shell, static-server]
  Shell --> Shared
  Shared --> Gateway[Micronaut chat-gateway aggregate runtime]
  Gateway --> DomainServices[App Shell, CRM, finance, projects, legal, product, tech, game services]
  DomainServices --> Postgres[(Shared Postgres)]
  Gateway --> Providers[Messaging, payments, CRM, calendar, enrichment providers]
  Sites --> SiteContent[Site content service or committed snapshots]
  Desktop[Desktop media organizer] --> SQLite[(Local SQLite)]
```

The intended boundary is clean: apps call the backend over contracts/HTTP rather than
importing services. The live `check-app-service-boundaries.mjs` pass confirms zero
app-to-service import violations. The weakness is inside the shell/shared layer and in
the runtime/source-of-truth handoffs around it.

## What should be preserved

1. **The app/service boundary is real.** The direct app/service boundary audit passes
   with zero violations.
2. **The shell manifest is coherent.** All 12 manifest apps pass uniqueness and
   ownership validation.
3. **The permission vocabulary is governed.** The current permission catalog passes
   for 49 required permissions and 10 default role bundles.
4. **Testing is not absent.** The repo has 878 TS/Bun tests and 314 Kotlin tests.
   The problem is proof coverage and test type, not a blank test layer.
5. **Buildable site sources exist.** The route audit built six real Astro sites and
   the canonical WA-AAS Next site successfully.
6. **Supply-chain and release design are strong.** The CI/CD assessment found a mature
   workflow set, pinned actions, attestations, scanning, and a well-designed
   blue/green release model.
7. **The design system has meaningful adoption.** Chart adoption was consolidated,
   Tier-1 primitives are ratcheted, and shared loading fixes were already applied.
8. **The repo writes durable evidence.** Reports, generated exports, checklists, and
   proof policies make gaps inspectable instead of hiding them in chat.

## Top findings

### 1. Critical: production identity does not follow source ownership

**Symptom:** `wa-aas.com` redirects checked platform/auth/product routes to Lead
Caravan; Your HVAC Info has no resolving DNS; Keystroke Lock serves Wix; two site
hero-image URLs return HTML.

**Source:** public HTTP proof in the route/asset audit conflicts with
`sites/wa-aas`, `scripts/config/domains.mjs`, the site registry, tenant registry,
and current asset roots.

**Consequence:** the repo cannot reliably answer which code owns a public hostname
or whether a deployed asset came from the current checkout. Source/build success is
not deployment truth.

**Remedy:** make one registry authoritative for hostname, origin, runtime owner, and
deployment mode; generate edge/tunnel config from it; add public route and content-
type gates for every live hostname.

### 2. Critical: tenant isolation is incomplete in both authorization and data layers

**Symptom:** service-run/workflow operator reads can expose cross-tenant data; the
RLS checker now reports 224 tenant-scoped table definitions without complete
policies across 381 SQL files; RLS enforcement remains dormant in the application
connection model.

**Source:** [`RBAC_AUDIT_2026-07-11.md`](../data-security-compliance/RBAC_AUDIT_2026-07-11.md),
[`RBAC_WIRING_ASSESSMENT_2026-07-10.md`](../data-security-compliance/RBAC_WIRING_ASSESSMENT_2026-07-10.md),
and the current `check-rls-policy-coverage.mjs` failure.

**Consequence:** application-layer query scoping is the only live tenant boundary.
A missed predicate is an exposure; a future restricted DB-user/RLS cutover could
either lock out valid reads or leave new tables unprotected.

**Remedy:** scope operator queries by organization/workspace, add missing endpoint
permission gates, author policies or documented exceptions in authoritative
migrations, and activate RLS only through a tested restricted-role/GUC rollout.

### 3. High: architectural guards expose large baselines and new drift

**Symptom:** the shell boundary guard has 18 unapproved violations beyond 34 known
baseline violations. Route generation has one new CRM violation beyond seven
baseline violations. There are 419 implementation-only route rows.

**Source:** current `quality:shell-boundaries`, `quality:shell-routes`, and the
route/asset CSV.

**Consequence:** baselines stop regressions only when teams actively burn them down.
Large baselines normalize cross-owner imports, absolute source paths, and
uncontracted routes.

**Remedy:** separate generated-document false positives from executable imports,
remove every new violation immediately, then assign baseline rows to owners with a
ratchet that cannot increase.

### 4. High: green checks can overstate what was tested

**Symptom:** root `check:repo-structure` is missing, the launch alias resolves a
non-existent path, direct structure checking did not finish within 2.5 minutes,
coverage has no root script, App Shell and Chat suppress TypeScript build failures,
and the focused route suite has 81 passes with 8 failures/errors.

**Source:** current package scripts and guard runs, plus
[`CICD_PIPELINE_ASSESSMENT.md`](../platform-and-devops/CICD_PIPELINE_ASSESSMENT.md).

**Consequence:** a passing build, QA wrapper, or CI job may prove a narrower surface
than its name implies. Engineers lose confidence and rerun checks manually.

**Remedy:** define each root command as a contract, test aliases from their actual
working directories, remove build-error suppression, add a per-package coverage
ratchet, and fail smoke/E2E checks when their target was never exercised.

### 5. High: repository breadth exceeds current ownership capacity

**Symptom:** only 4 of 65 cataloged modules are promoted; 24 are transitional or
experimental. The repo carries 1,928 scripts, 1,257 route rows, 145 CRM manifest
routes, 166 remote asset dependencies, about 130 credential-only integration
scaffolds, and 5,929 open checklist rows.

**Source:** module catalog, package scan, route/asset audit, CRM ownership review,
integrations report, and RYG index.

**Consequence:** teams spend effort maintaining inventories, aliases, compatibility
routes, generated mirrors, and plans for surfaces that are not ready to operate.

**Remedy:** adopt a strict promotion/deletion decision for every transitional
surface. New surface work should require an owner, runtime, test gate, telemetry,
data policy, and retirement plan for what it replaces.

## Prioritized improvement register

### P0: close exposure and public-truth gaps

| Improvement | Owner lane | Acceptance criteria |
| --- | --- | --- |
| Decide the canonical platform hostname and align WA-AAS vs Lead Caravan ownership. | platform-ui + platform-ops | `/`, `/login`, `/features`, `/crm`, and one subapp route serve the intended brand without cross-brand redirects. |
| Scope service-run/workflow reads and add the Sandbox permission gate. | platform-backend | Cross-org tests return 403/empty for unauthorized tenants; all queries include org/workspace scope. |
| Triage the 22 secret-scanner matches. | security + owning modules | Zero unallowlisted scanner matches; real credentials rotated; fixtures/examples use scanner-approved unmistakably fake values. |
| Repair Book/One hero delivery and attach or retire HVAC/Keystroke domains. | sites + platform-ops | Asset URLs return image bytes/types; every cataloged live domain resolves to its declared repo runtime or is marked non-live. |
| Decide whether 719 Projects Scrolls Markdown files are public. | operations-team + security | Explicit public/private policy, automated sensitive-content scan, cache/search rules, and authenticated delivery where required. |

### P1: restore trust in architecture and delivery contracts

| Improvement | Owner lane | Acceptance criteria |
| --- | --- | --- |
| Reconcile App Shell, Projects, CRM, Sandbox, and Game route contracts. | platform-ui + app owners | Route parity tests pass; `implemented-uncontracted` drops from 419 to documented exceptions only. |
| Execute the CRM ownership review. | crm-team + product-growth + platform-ui | 29 Creative moves, 6 App Shell moves, 7 other-owner moves, and 40 retirement candidates have redirects, telemetry, and removal dates. |
| Burn down shell boundary violations. | platform-ui | New violations 18 to 0 immediately; baseline 34 decreases each sprint; generated prose is excluded without weakening executable import checks. |
| Fix root/launch command parity. | platform-ops | Root and launch expose the same supported aliases; every alias has a cwd-aware smoke test; no documented command is missing. |
| Restore route/domain/tools audit wrappers. | platform-ops | Route smoke, public audit, domain-origin, tools index, and checklist refresh start from documented root commands and reach their intended targets. |
| Make CI proof fail-closed. | platform-ops + QA | Unreachable smoke targets fail; full E2E runs nightly; skipped suites are visible; required GitHub checks are verified externally. |
| Stand up real alert delivery and SLOs. | platform-ops | A synthetic failure pages the real sink; service dashboards exist; error-budget gates are enabled for promoted services. |

### P1: harden data integrity and security

| Improvement | Owner lane | Acceptance criteria |
| --- | --- | --- |
| Resolve all 224 RLS findings in authoritative migrations. | platform-backend + data owners | Checker passes with policies or reviewed exception comments; generated mirrors are regenerated, not hand-edited. |
| Run a restricted DB-role/RLS activation program. | platform-backend | Staging proves tenant GUCs, membership-aware predicates, table-owner bypass removal, rollback, and cross-tenant negative tests. |
| Add endpoint authorization coverage checks. | security + platform-backend | Every protected controller action is classified and linked to a permission; unclassified authenticated routes fail CI. |
| Fix database integrity debt. | data owners | Unindexed foreign keys addressed, audit/event records preserved and append-only where required, plaintext reversible secrets encrypted, retention added to high-growth tables. |
| Remove schema mirror ambiguity. | platform-backend | One generated pack destination per app; CI detects drift; duplicate/no-op migrations cannot be introduced. |

### P1: strengthen type and test evidence

| Improvement | Owner lane | Acceptance criteria |
| --- | --- | --- |
| Remove `ignoreBuildErrors` and production `@ts-nocheck` paths. | platform-ui + chat + CRM | All production apps fail builds on type errors; Solid workflow builder is isolated or typed before promotion. |
| Add a per-package coverage ratchet. | QA + package owners | Baseline file committed; changed packages cannot decrease coverage; generated/mirror/demo code excluded. |
| Prioritize behavioral tests over source-string assertions. | app owners | Critical route, mutation, concurrency, permission, and failure flows execute behavior rather than `readFileSync(...).toContain(...)`. |
| Expand runtime/browser proof. | QA | Authenticated App Shell plus every promoted subapp has at least one browser journey and backend-backed mutation/read verification. |
| Test failure modes and recovery. | platform-backend + app owners | Unauthorized, stale-write, provider timeout, queue lease recovery, rollback, and degraded-backend paths are automated. |

### P2: reduce product and repository sprawl

| Improvement | Owner lane | Acceptance criteria |
| --- | --- | --- |
| Give every non-promoted module an exit decision. | module owner | Each transitional/experimental/MVP module has promote, merge, archive, or delete criteria and a review date. |
| Reduce script surface and classifier drift. | platform-ops | Script index passes; unknown/destructive classifications are ratcheted; standard task coverage is enforced per package type. |
| Consolidate compatibility copies and duplicate package names. | platform-architecture | Duplicate module paths/package names are intentional aliases with retirement dates or are removed. |
| Finish UI-kit Tier-2 adoption. | platform-ui + app owners | Hand-rolled dialogs/tabs/switches/spinners are reviewed; false positives documented; new duplicates blocked. |
| Finish loading/performance cleanup. | chat + finance + CRM + Creative | Chat's 2.4-second floor removed/reduced, duplicate loaders consolidated, CRM trees unified, public CWV budgets measured. |
| Govern remote and indirect assets. | Creative + sites + security | Rights, attribution, dimensions, optimized variants, CSP, fallback, and ownership recorded for critical remote assets. |
| Implement only high-value integration depth. | integration owners | Payments get refunds/voids/webhook verification; Plaid gets onboarding; selected CRM syncs get pagination/write-back based on product demand. |
| Reduce checklist/report operational debt. | platform-automation | Stale plans archived, duplicate checklists merged, reports linked to strategies/checklists, and index refreshes are deterministic without recursive scaffolding. |
| Continue Git/repo-size hygiene. | platform-ops | No new large/generated artifacts; garbage object cleaned safely in the parent repo; history work only occurs in isolated clones. |

## Recommended sequencing

### Sprint 0: 48-hour trust reset

1. Resolve the canonical public platform hostname.
2. Scope service-run/workflow reads and add Sandbox authorization.
3. Triage secret-scanner matches.
4. Fix broken public hero assets and record HVAC/Keystroke deployment decisions.
5. Add a decision and temporary access control for public Projects Scrolls documents.

### Sprint 1: contracts and guardrails

1. Fix root/launch alias parity and the broken repo-structure/domain/tool wrappers.
2. Clear 18 new shell-boundary violations and the new CRM route-generation violation.
3. Close App Shell and Projects route parity failures, then CRM/Game.
4. Make smoke and E2E checks fail when no target was exercised.
5. Verify GitHub branch protection/rulesets against `required-checks.json`.

### Sprint 2: tenant and data hardening

1. Resolve the RLS queue in authoritative migrations.
2. Add endpoint guard coverage and cross-tenant negative tests.
3. Repair high-risk database integrity, encryption, retention, and audit semantics.
4. Prove the restricted DB role and tenant-context path in staging.

### Sprint 3: consolidation and quality

1. Execute CRM route ownership moves and retire compatibility paths.
2. Add coverage ratchets and remove build-error suppression.
3. Reduce script/package/module duplication.
4. Finish the high-value UI/loading/asset governance work.
5. Promote, merge, archive, or delete transitional modules based on recorded criteria.

### Quarter target: operational maturity

1. Real staging/preview environments.
2. Live metrics, paging, dashboards, SLOs, and error-budget gates.
3. Production-style backup/restore proof.
4. Public/browser coverage across promoted customer journeys.
5. A smaller, verified Wave 3/4 backlog with stale work archived.

## Measurable target state

| Metric | Current | Target |
| --- | ---: | ---: |
| Unexpected cross-brand public redirects | Present | 0 |
| Unapproved shell boundary violations | 18 | 0 |
| Shell boundary baseline | 34 | Decreasing every sprint |
| Unapproved route-generation violations | 1 | 0 |
| Route-generation baseline | 7 | 0 or explicit permanent exceptions |
| Implementation-only route rows | 419 | Fewer than 50 intentional documented rows |
| RLS coverage findings | 224 | 0 or reviewed exceptions |
| Secret scanner matches | 22 untriaged | 0 unallowlisted |
| Focused route suite | 81 pass / 8 fail-error | All pass |
| Missing local asset references | 17 | 0 |
| Wrong public asset content types sampled | 2 hero paths | 0 |
| Root supported aliases missing/broken | Several | 0 |
| Type-error build suppression | App Shell and Chat | 0 production apps |
| Coverage enforcement | No root ratchet | Per-package non-decreasing baseline |
| Public/runtime proof | Sampled and blocked in places | Automated for every promoted surface |

## Current verification evidence

| Check | Result on 2026-07-16 |
| --- | --- |
| `bun run quality:shell-manifest` | Pass: 12 manifest apps. |
| Direct app/service boundary audit | Pass: 0 violations. |
| Permission catalog | Pass: 49 required permissions. |
| Role bundles | Pass: 10 default bundles. |
| `bun run quality:shell-boundaries` | Fail: 18 unapproved beyond 34 baseline violations. |
| `bun run quality:shell-routes` | Fail: 1 unapproved CRM violation beyond 7 baseline violations. |
| RLS policy coverage | Fail: 224 tenant-scoped table definitions across 381 SQL files. |
| `bun run security:secrets` | Fail: 22 high-confidence matches requiring triage; not all are confirmed secrets. |
| `bun run tools:index:check` | Fail: `cliToolCount` and `toolAppCount` drift. |
| Root `check:repo-structure` | Missing. |
| Launch `check:repo-structure` | Broken relative path. |
| Direct repo-structure checker | Did not finish within 2.5 minutes; stopped without a verdict. |
| Focused route suite from route audit | 81 pass; 8 fail/error. |
| Site builds from route audit | Six real Astro sites plus WA-AAS Next build pass. |
| Local/browser proof from route audit | Local stack not listening; Chromium sandbox blocked. |

## Evidence map

- Routes and assets:
  [`ALL_APPS_TOOLS_SITES_ROUTE_ASSET_INDEX_2026-07-15.md`](../frontend-and-design/ALL_APPS_TOOLS_SITES_ROUTE_ASSET_INDEX_2026-07-15.md)
- Security and tenant isolation:
  [`RBAC_AUDIT_2026-07-11.md`](../data-security-compliance/RBAC_AUDIT_2026-07-11.md)
- RBAC architecture:
  [`RBAC_WIRING_ASSESSMENT_2026-07-10.md`](../data-security-compliance/RBAC_WIRING_ASSESSMENT_2026-07-10.md)
- Database structure:
  [`DATABASE_STRUCTURE_REPORT.md`](../data-security-compliance/DATABASE_STRUCTURE_REPORT.md)
- API architecture:
  [`API_ARCHITECTURE_AND_INVENTORY_REPORT_2026-06-18.md`](API_ARCHITECTURE_AND_INVENTORY_REPORT_2026-06-18.md)
- App data footprint:
  [`APP_READ_WRITE_DATA_FOOTPRINT_2026-06-26.md`](APP_READ_WRITE_DATA_FOOTPRINT_2026-06-26.md)
- App surfaces:
  [`APP_SURFACES_REVIEW_2026-06-26.md`](../frontend-and-design/APP_SURFACES_REVIEW_2026-06-26.md)
- Current CRM ownership:
  [`CRM_PAGE_OWNERSHIP_REVIEW_2026-07-16.md`](../app-crm/CRM_PAGE_OWNERSHIP_REVIEW_2026-07-16.md)
- CI/CD:
  [`CICD_PIPELINE_ASSESSMENT.md`](../platform-and-devops/CICD_PIPELINE_ASSESSMENT.md)
- Scripts:
  [`REPO_SCRIPT_IMPROVEMENT_STRATEGY.md`](../platform-and-devops/REPO_SCRIPT_IMPROVEMENT_STRATEGY.md)
- Tests:
  [`UNIT_TESTING_STRATEGY.md`](UNIT_TESTING_STRATEGY.md)
- Integrations:
  [`INTEGRATIONS_REPORT_2026-07-10.md`](../platform-and-devops/INTEGRATIONS_REPORT_2026-07-10.md)
- Design system:
  [`DESIGN_SYSTEM_HANDROLLED_TIER2_TIER3_AUDIT_2026-07-11.md`](../frontend-and-design/DESIGN_SYSTEM_HANDROLLED_TIER2_TIER3_AUDIT_2026-07-11.md)
- Loading:
  [`APP_LOADING_EXPERIENCE_AUDIT_2026-07-05.md`](../frontend-and-design/APP_LOADING_EXPERIENCE_AUDIT_2026-07-05.md)

## Limits and interpretation

- This is a repository assessment, not a production penetration test or a claim
  that every historical report remains current.
- Historical findings were used as leads and labeled with current guard results
  where rechecked.
- The working tree contains broad user changes, so this report does not score the
  current diff or attribute new failures to a specific change.
- Secret scanner findings are not automatically real secrets; they must be reviewed
  without copying sensitive values into reports.
- Static builds and route contracts do not prove authenticated mutations, provider
  calls, database writes, browser behavior, or deployed ownership.
- The report intentionally recommends consolidation before additional surface growth.
