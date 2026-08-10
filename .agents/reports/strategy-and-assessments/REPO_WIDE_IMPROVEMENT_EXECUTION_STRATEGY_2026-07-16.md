# WA-AAS Repo-Wide Improvement Execution Strategy

Date: 2026-07-16 (America/New_York)

Source assessment:
[`REPO_WIDE_IMPROVEMENT_ASSESSMENT_2026-07-16.md`](REPO_WIDE_IMPROVEMENT_ASSESSMENT_2026-07-16.md)

Program checklist:
[`repo-wide-improvement-execution-checklist-2026-07-16.md`](../../Scrolls/checklists/repo-wide-improvement-execution-checklist-2026-07-16.md)

Program status:
[`REPO_WIDE_IMPROVEMENT_PROGRAM_STATUS_2026-07-16.md`](REPO_WIDE_IMPROVEMENT_PROGRAM_STATUS_2026-07-16.md)

## Purpose

This strategy converts the repo-wide assessment into an ordered improvement program.
It is a program control document, not a replacement for the detailed owner
checklists already tracking topology, security, quality, testing, staging,
observability, data, design-system, and script work.

The objective is to move WA-AAS from a broad repository with many partially aligned
controls to a smaller set of trustworthy operating contracts:

1. Public hosts serve the code and assets their registries claim.
2. Tenant and operator boundaries are enforced in application and data paths.
3. Routes, modules, scripts, and build metadata describe what actually runs.
4. Green checks prove exercised behavior and fail closed when proof is absent.
5. Non-promoted surfaces have an owner and an explicit promote, merge, archive, or
   delete decision.

## Starting position

The assessment measured a composite repository health score of 51/100 and found the
following program-level gaps:

| Metric | Starting value |
| --- | ---: |
| Unexpected cross-brand public redirects | Present |
| Unapproved shell boundary violations | 18 |
| Shell boundary baseline | 34 |
| Unapproved route-generation violations | 1 |
| Route-generation baseline | 7 |
| Implementation-only route rows | 419 |
| RLS coverage findings | 224 |
| Secret scanner matches requiring triage | 22 |
| Focused route suite | 81 pass / 8 fail-error |
| Missing local asset references | 17 |
| Sampled wrong public asset content types | 2 |
| Production apps suppressing type failures | App Shell and Chat |
| Root coverage ratchet | Absent |
| Open checklist rows across the indexed repo | 5,929 |

These values are the program baseline. Any refreshed measurement must record the
command, date, checkout, and whether it is source, test, runtime, browser, backend,
or public proof.

## Operating rules

### 1. Stabilize before expanding

Pause broad new app, route, integration, and public-domain expansion through Phases
1 and 2. Exceptions require an owner, threat/data review, route contract, test gate,
telemetry, and a written reason the work cannot wait.

### 2. Owner checklists remain authoritative

The umbrella checklist records dependencies, phase gates, program metrics, and final
evidence. Detailed implementation stays in the closest existing owner checklist.
Do not copy every owner row into the umbrella checklist.

### 3. Keep proof lanes separate

Use these proof labels consistently:

- `Source`: ownership, contract, configuration, or implementation exists on disk.
- `Test`: a focused automated check exercises the intended behavior.
- `Runtime`: the exact local process, host, and route respond as expected.
- `Backend`: authenticated reads and writes prove the real service/data path.
- `Browser`: a real browser completes the intended journey.
- `Public`: the deployed hostname and asset response match the declared owner.
- `External`: provider, DNS, GitHub, paging, or cloud state is verified outside the
  repository.

A source or build pass cannot close a runtime, browser, public, or external row.

### 4. Ratchets cannot grow silently

Boundary, route, coverage, secret, RLS, script-classification, and exception
baselines may decrease. An increase requires an owner, reason, expiry or review
date, and explicit approval in the owning checklist.

### 5. Fix sources of truth before generated output

Change authoritative registries, migrations, manifests, contracts, or generators,
then regenerate mirrors and indexes. Do not hand-edit generated schema packs or
route inventories to make a check green.

### 6. Work in bounded batches

Each implementation batch should have one owner lane, one acceptance statement, a
small verification set, and a rollback or stop condition. Avoid combining public
routing, auth, database, and UI refactors in one change.

## Program workstreams

Program owner: `platform-ops`.

| Workstream | Accountable owner | Contributors | Program outcome |
| --- | --- | --- | --- |
| Public/runtime truth | `platform-ops` | platform-ui, sites | Hostname, origin, runtime owner, route, and asset delivery agree. |
| Authorization and secrets | `security-platform` | platform-backend, app owners | Operator permissions and tenant scope are enforced; scanner findings are closed without exposing values. |
| Contracts and guardrails | `platform-architecture` | platform-ops, platform-ui, app owners | Root commands, route contracts, module metadata, and architecture checks are reliable and fail closed. |
| Tenant data and integrity | `platform-backend` | security-platform, data owners | RLS/policy coverage, endpoint classification, restricted-role proof, retention, encryption, and integrity gaps are resolved. |
| Test and type evidence | `QA` | platform-ui, app owners | Builds reject type failures; coverage ratchets; critical behavior and failures are exercised. |
| Consolidation and ownership | `platform-architecture` | module owners, platform-ops | Compatibility routes, duplicate modules/scripts, and transitional surfaces receive explicit exit decisions. |
| Operational maturity | `platform-ops` | QA, service owners | Staging, previews, paging, SLOs, DR, and browser/public proof protect promoted services. |

The program owner owns phase-gate decisions and weekly review. The accountable
workstream owner approves evidence and exceptions for that lane.

## Phase 0: establish program control

Target: one working day.

### Actions

1. Name a program owner and owner for every workstream.
2. Confirm the source assessment metrics with exact current commands before an
   implementation lane changes them.
3. Record which detailed owner checklists execute each program outcome.
4. Freeze new broad surface work through the first two phase gates.
5. Define the weekly review format: changed metrics, closed risks, new exceptions,
   blocked external actions, and next owner batches.

### Exit gate

- Every Phase 1 row has an owner and evidence destination.
- Baseline measurements and proof labels are recorded.
- No program row duplicates an owner checklist without a clear control purpose.

## Phase 1: 48-hour trust reset

Target: two working days after Phase 0.

This phase closes active public-truth and exposure risks before structural cleanup.

### Work packages

#### 1A. Public hostname and asset truth

- Decide the canonical WA-AAS platform hostname and its relationship to Lead
  Caravan.
- Align the authoritative site/domain registry, edge/tunnel configuration, runtime
  owner, and public route expectations.
- Repair Book With Benji and One And Only Benji hero delivery.
- Attach Your HVAC Info and Keystroke Lock to their declared repo runtimes or mark
  them non-live with an owner decision.

Primary tracker:
[`cto-move-1-live-serving-topology-checklist.md`](../../Scrolls/checklists/cto-move-1-live-serving-topology-checklist.md)

#### 1B. Operator and Sandbox authorization

- Scope service-run/workflow reads by organization/workspace.
- Add or verify the Sandbox permission gate.
- Add cross-tenant and missing-permission negative tests.

Primary tracker:
[`rbac-rls-resource-ownership-checklist.md`](../../Scrolls/checklists/rbac-rls-resource-ownership-checklist.md)

#### 1C. Secret finding triage

- Classify all current scanner matches without copying values into reports.
- Rotate confirmed credentials.
- Convert fixtures/examples to unmistakably fake, scanner-approved values.

Primary tracker:
[`cto-move-13-sops-secret-rotation-checklist.md`](../../Scrolls/checklists/cto-move-13-sops-secret-rotation-checklist.md)

#### 1D. Projects Scrolls access decision

- Decide whether the Projects Markdown corpus is public, authenticated, or
  partially published.
- Add temporary denial, authentication, or allowlist behavior until the final
  delivery policy is implemented.
- Record indexing, caching, search, and sensitive-content scanning rules.

### Exit gate

- Canonical public host ownership is recorded and sampled public routes do not
  cross brands unexpectedly.
- Sampled public image routes return image bytes with correct content types.
- Service-run/workflow and Sandbox authorization negative tests pass.
- Secret scan has zero unallowlisted findings.
- Projects Scrolls access behavior matches an explicit policy.

Stop condition: do not start broad route consolidation while a known cross-tenant
read, confirmed credential, or unresolved public-host ownership risk remains open.

## Phase 2: contracts and guardrails

Target: Sprint 1.

### Work packages

#### 2A. Root and launch command contracts

- Reconcile supported root and `launch` aliases.
- Restore the repo-structure, route/public, domain-origin, tools-index, and checklist
  wrappers.
- Add working-directory-aware smoke tests for documented aliases.

Primary tracker:
[`cto-move-15-script-metadata-sprawl-checklist.md`](../../Scrolls/checklists/cto-move-15-script-metadata-sprawl-checklist.md)

#### 2B. Architecture boundary ratchets

- Remove the 18 unapproved shell boundary violations.
- Separate generated prose false positives from executable imports without
  weakening the executable guard.
- Assign and reduce the 34-row baseline.

Primary tracker:
[`cto-move-9-boundary-rules-enforcement-checklist.md`](../../Scrolls/checklists/cto-move-9-boundary-rules-enforcement-checklist.md)

#### 2C. Route ownership and parity

- Clear the new CRM route-generation violation.
- Reconcile App Shell and Projects first, then CRM, Sandbox, and Game.
- Convert implementation-only rows to contracts, explicit internal exceptions, or
  retirement candidates.
- Keep route classification trackers as evidence inputs rather than reopening
  completed classification work.

Evidence inputs:

- [`app-shell-navigation-classification-checklist-2026-07-16.md`](../../Scrolls/checklists/app-shell-navigation-classification-checklist-2026-07-16.md)
- [`sandbox-to-app-page-index-2026-07-16.md`](../../Scrolls/checklists/sandbox-to-app-page-index-2026-07-16.md)
- [`success-product-legal-tech-game-page-index-2026-07-16.md`](../../Scrolls/checklists/success-product-legal-tech-game-page-index-2026-07-16.md)
- [`crm-page-ownership-review-2026-07-16.md`](../../apps/CRMscrolls/checklists/crm-page-ownership-review-2026-07-16.md)

#### 2D. Fail-closed delivery proof

- Make smoke/E2E checks fail when no intended target was exercised.
- Run full E2E on a defined cadence and surface skips.
- Verify GitHub branch protection and required checks against actual external
  settings.

Primary trackers:

- [`cto-move-4-quality-gates-strictness-checklist.md`](../../Scrolls/checklists/cto-move-4-quality-gates-strictness-checklist.md)
- [`cto-move-3-protection-drills-checklist.md`](../../Scrolls/checklists/cto-move-3-protection-drills-checklist.md)

### Exit gate

- Supported root and launch aliases resolve and smoke-test from their documented
  working directories.
- Unapproved shell boundary and route-generation violations are zero.
- Focused route suite is all green.
- Implementation-only route rows are below 200 or every remaining row has an owner
  and decision class.
- Required CI and GitHub checks fail closed and have external verification.

## Phase 3: tenant and data hardening

Target: Sprint 2.

### Work packages

1. Classify all RLS findings as authoritative table gaps, generated mirrors,
   non-tenant tables, or reviewed exceptions.
2. Add policies in authoritative migrations and regenerate dependent schema packs.
3. Catalog protected controller actions and require permission classification.
4. Add cross-tenant negative tests for high-risk read, write, workflow, service-run,
   background-job, and export paths.
5. Repair database integrity debt: unindexed foreign keys, append-only audit/event
   semantics, reversible secret encryption, and retention for high-growth tables.
6. Prove a restricted database role plus tenant-context GUC path in staging,
   including rollback.

Primary trackers:

- [`rbac-rls-resource-ownership-checklist.md`](../../Scrolls/checklists/rbac-rls-resource-ownership-checklist.md)
- [`cto-move-14-dr-rls-productionization-checklist.md`](../../Scrolls/checklists/cto-move-14-dr-rls-productionization-checklist.md)

### Exit gate

- RLS scanner is green or reports only approved, owner-tagged, dated exceptions.
- Protected endpoints are classified and unclassified additions fail CI.
- Cross-tenant negative tests pass for every promoted tenant-data service.
- Restricted-role staging proof includes tenant context, bypass removal, rollback,
  and expected denial behavior.
- High-risk integrity, encryption, retention, and audit findings have implementation
  evidence or a dated accepted-risk decision.

Stop condition: do not enable broad production RLS enforcement until staging proves
membership-aware predicates, connection context, migration behavior, and rollback.

## Phase 4: consolidation and quality

Target: Sprint 3.

### Work packages

#### 4A. Route and module consolidation

- Execute approved CRM route moves, redirects, telemetry, and retirement dates.
- Give every transitional, experimental, staging, and MVP module a promote, merge,
  archive, or delete decision with a review date.
- Remove or date duplicate package names, compatibility paths, and module aliases.

#### 4B. Type and test evidence

- Remove `ignoreBuildErrors` from production apps.
- Isolate or type production `@ts-nocheck` paths before promotion.
- Add per-package non-decreasing coverage baselines.
- Replace high-risk source-string assertions with behavioral tests.
- Automate unauthorized, stale-write, provider-timeout, lease-recovery, rollback,
  and degraded-backend behavior.

Primary trackers:

- [`cto-move-4-quality-gates-strictness-checklist.md`](../../Scrolls/checklists/cto-move-4-quality-gates-strictness-checklist.md)
- [`cto-move-10-backend-service-tests-checklist.md`](../../Scrolls/checklists/cto-move-10-backend-service-tests-checklist.md)
- [`wa-aas-typescript-completion-checklist.md`](../../Scrolls/checklists/wa-aas-typescript-completion-checklist.md)
- [`testing-scripts-improvement-checklist.md`](../../Scrolls/checklists/testing-scripts-improvement-checklist.md)

#### 4C. UI, loading, and asset governance

- Finish Tier-2 component adoption where shared primitives reduce real duplication.
- Remove artificial loading floors and consolidate duplicate loader trees.
- Record rights, attribution, dimensions, optimization, CSP, fallback, and ownership
  for critical remote assets.
- Close remaining missing local asset references.

Primary tracker:
[`cto-move-11-design-system-consolidation-checklist.md`](../../Scrolls/checklists/cto-move-11-design-system-consolidation-checklist.md)

#### 4D. Script and checklist debt

- Prune dead or duplicate scripts in owner-approved batches.
- Enforce script classification and canonical commands per package type.
- Merge or archive stale and duplicate checklists.
- Link reports to execution tracks and prevent recursive generated scaffolding.

Primary tracker:
[`cto-move-15-script-metadata-sprawl-checklist.md`](../../Scrolls/checklists/cto-move-15-script-metadata-sprawl-checklist.md)

### Exit gate

- Production builds do not suppress type errors.
- Changed packages cannot lower coverage.
- Critical promoted routes have behavioral tests and at least one browser journey.
- Implementation-only route rows are below 50 intentional, documented exceptions.
- Missing local asset references are zero.
- Every non-promoted module has a dated exit decision.
- Script and checklist counts are lower than the Phase 0 baseline without losing
  canonical workflows or active evidence.

## Phase 5: operational maturity

Target: quarter.

### Work packages

1. Stand up staging and preview environments with teardown and smoke proof.
2. Deliver real metrics, dashboards, paging, SLOs, and error-budget policy.
3. Run production-style backup and restore drills with RTO/RPO evidence.
4. Add authenticated browser and backend-backed read/write proof for App Shell and
   every promoted subapp.
5. Automate public route, asset content-type, and declared runtime-owner checks for
   every live hostname.
6. Re-run the repo-wide assessment and compare every program metric.

Primary trackers:

- [`cto-move-12-staging-preview-environments-checklist.md`](../../Scrolls/checklists/cto-move-12-staging-preview-environments-checklist.md)
- [`cto-move-2-observability-paging-checklist.md`](../../Scrolls/checklists/cto-move-2-observability-paging-checklist.md)
- [`cto-move-6-operationalize-observability-checklist.md`](../../Scrolls/checklists/cto-move-6-operationalize-observability-checklist.md)
- [`cto-move-7-slo-error-budget-freeze-checklist.md`](../../Scrolls/checklists/cto-move-7-slo-error-budget-freeze-checklist.md)
- [`cto-move-14-dr-rls-productionization-checklist.md`](../../Scrolls/checklists/cto-move-14-dr-rls-productionization-checklist.md)
- [`full-suite-zero-fail-checklist.md`](../../Scrolls/checklists/full-suite-zero-fail-checklist.md)

### Exit gate

- Promoted surfaces have staging, public, browser, backend, and external operational
  proof appropriate to their risk.
- A synthetic failure reaches the real paging sink.
- SLOs and error budgets influence promotion decisions.
- Restore evidence meets recorded RTO/RPO targets.
- The refreshed composite score is at least 75/100 with no Critical finding.

## Dependencies and parallelism

The following can run in parallel:

- Public hostname work, authorization fixes, secret triage, and Projects access
  policy within Phase 1, provided they use separate owner batches.
- Root command repair, boundary cleanup, route parity, and CI proof within Phase 2.
- RLS migration classification, endpoint cataloging, and integrity inventory within
  Phase 3 before the restricted-role activation proof.
- Type cleanup, coverage ratchets, module decisions, and UI/asset cleanup within
  Phase 4.

The following must remain ordered:

1. Canonical hostname decision before edge generation and public automation.
2. Authoritative migration fixes before generated schema refresh.
3. Route ownership decision before redirects and retirement.
4. Staging tenant-context proof before production RLS activation.
5. Reliable CI checks before making them required branch protections.
6. Metrics and alert delivery before SLO/error-budget enforcement.
7. Backup source validation before claiming a restore drill.

## Weekly control loop

Run one program review each week:

1. Refresh only the metrics touched by active work.
2. Record completed owner-checklist rows and their evidence.
3. Review new baseline entries and reject ownerless or undated exceptions.
4. Separate repo-complete work from external actions still requiring credentials,
   DNS, GitHub, provider, or production access.
5. Select the next smallest owner batches that move the current phase exit gate.
6. Update the umbrella checklist immediately, not in an end-of-sprint batch.

## Program scorecard

| Metric | Phase 1 target | Phase 2 target | Final target |
| --- | ---: | ---: | ---: |
| Unexpected cross-brand redirects | 0 sampled | 0 automated | 0 |
| Unapproved shell boundary violations | No increase | 0 | 0 |
| Shell boundary baseline | 34 or lower | Under 25 | 0 or permanent reviewed exceptions |
| Unapproved route-generation violations | No increase | 0 | 0 |
| Implementation-only route rows | 419 or lower | Under 200 | Under 50 intentional rows |
| RLS findings | Classified start | No increase | 0 or reviewed exceptions |
| Unallowlisted secret matches | 0 | 0 | 0 |
| Focused route suite failures/errors | No increase | 0 | 0 |
| Missing local asset references | Under 10 | Under 5 | 0 |
| Production type-error suppression | No increase | Removal plan active | 0 |
| Coverage ratchet | Designed | First packages enforced | All promoted packages enforced |
| Public/browser proof | Critical samples | Promoted route smoke | Every promoted journey |

## Completion definition

This strategy is complete only when:

- the umbrella checklist is green;
- linked owner checklists contain the detailed implementation and proof;
- external-only rows are either verified or explicitly accepted with owner/date;
- a refreshed repo assessment records the final metrics and remaining risks; and
- no Critical finding remains open.
