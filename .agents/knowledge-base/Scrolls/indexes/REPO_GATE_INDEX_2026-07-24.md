# Repository Gate Index

Date: 2026-07-24

Status: source-backed repository inventory

Companion:
[Repository Guard Index](./REPO_GUARD_INDEX_2026-07-24.md)

Work record:
[Repo Gates And Guards Index Checklist](../../../Scrolls/checklists/repo-gates-and-guards-index-2026-07-24.md)

## Purpose

This is the repository-wide index of explicit gates: decision points that
allow, block, defer, redirect, or require approval before code, data, traffic,
messages, routes, releases, or user actions advance.

The companion guard index records the preventive mechanisms that enforce
invariants at those decision points. When one control is both a gate and a
guard, this index records the decision surface and the companion index records
the enforcement mechanism.

## Proof boundary

This inventory is based on the source tree in this checkout. It surveyed:

- all 27 workflow files under
  [`.github/workflows`](../../../../.github/workflows);
- the 19 pre-merge names and 2 deployment names declared in
  [`required-checks.json`](../../../../.github/required-checks.json);
- the generated
  [repository script index](../../../reports/data-exports/repo-script-index.json),
  covering 257 `package.json` files, 246 packages with scripts, 2,071 package
  scripts, and 1,302 first-party script files with zero parse errors;
- first-party `apps`, `services`, `libraries`, `scripts`, `launch`,
  `design_system`, and `.github` source searches for gate and guard
  implementations, callers, tests, and configuration;
- 41 path-name candidates containing `gate`, `guard`, or `guardrail`, followed
  by source-level reconciliation so transport “Gateway” types, tests, generated
  mirrors, and UX-only loading timers were not promoted into enforcement rows.

No GitHub API, deployed environment, browser, database, or provider control
plane was inspected. “Workflow-blocking” below means the checked-in workflow
would fail when that job runs. It does **not** prove that GitHub branch
protection or an environment reviewer policy currently requires the job.

The generated script snapshot was written at
`2026-07-24T14:21:09.427Z`. Its exact-name counts provide a useful lower-bound
map of package-local verification surfaces:

| Script name | Count |
| --- | ---: |
| `build` | 145 |
| `build:ci` | 22 |
| `test` | 64 |
| `test:unit` | 3 |
| `lint` | 19 |
| `check-types` | 116 |
| `typecheck` | 7 |
| `validate` | 13 |
| `verify` | 1 |
| `smoke` | 7 |
| `test:e2e` | 1 |

These counts are command surfaces, not claims that every command is wired to
CI or that every package is release-blocking.

## Taxonomy and status vocabulary

| Term | Meaning in this index |
| --- | --- |
| Gate | An explicit decision point whose result controls whether a transition proceeds. |
| Workflow-blocking | A non-zero result fails the workflow job when its trigger and conditions select it. |
| Runtime fail-closed | Missing, unknown, invalid, or unsafe state denies the action. |
| Runtime conditional | Enforced only for a named mode, role, route, feature flag, environment, or provider. |
| Manual or approval | A person, dispatch action, review checkbox, evidence record, or external approval must advance it. |
| Advisory | Reports state but is deliberately non-blocking. |
| Declared | Policy or evidence is cataloged, but no complete executable gate was found. |
| Stub or inactive | Source explicitly says the gate is a no-op, is disabled by default, or lacks its final validator. |
| External/unverified | The repository references a control owned by GitHub, a cloud/provider console, or another environment that this source-only pass did not inspect. |

Ordinary inline conditions, TypeScript type guards, loading-delay helpers,
transport gateway classes, generated artifacts, and tests are not standalone
gate rows. Tests appear only as proof references.

## Gate map

| Layer | Primary decision | Repository owner | Current source status |
| --- | --- | --- | --- |
| Pull request | Can the proposed change satisfy code, data, security, design, and smoke checks? | CI, Security, CodeQL, Qodana workflows | Workflow-blocking when selected; merge requirement external/unverified |
| Main/development build | Can a source revision produce an attested release bundle and signed SBOM? | [`ci.yml`](../../../../.github/workflows/ci.yml) | Workflow-blocking |
| Release promotion | Can an attested candidate become desired/live state? | release policy, train, reconcile, environment approvals | Mixed automatic, manual, conditional, and external |
| Runtime startup | Is production configuration safe enough to boot? | backend startup validators | Runtime fail-closed |
| Request/action | Is the session, role, billing, consent, route, or write state allowed? | App Shell and product apps | Runtime fail-closed or conditional |
| Side effect | May data leave the process or a provider action execute? | backend and SDK policy services | Runtime fail-closed |
| Evidence/readiness | Is launch or production evidence complete? | domain readiness scripts and catalogs | Mixed workflow-blocking, manual, and declared |

## Declared pre-merge status checks

The source-of-truth declaration is
[`required-checks.json`](../../../../.github/required-checks.json). The local
checker
[`check-github-actions-required-checks.mjs`](../../../../scripts/quality/check-github-actions-required-checks.mjs)
only verifies that each declared name appears in seven selected workflow files
and that the manifest lists `main` and `development`. It does not query GitHub
rulesets or branch protection.

| Declared check | Checked-in implementation | Trigger/effect in source |
| --- | --- | --- |
| `Qodana` | [`qodana_code_quality.yml`](../../../../.github/workflows/qodana_code_quality.yml) | PR, `main`, `development`, or dispatch; scan job fails on action failure |
| `Changed Lint, Typecheck, Build` | `pr-validate` in [`ci.yml`](../../../../.github/workflows/ci.yml) | PR-only composite repository gate |
| `PR Smoke Tests` | `pr-smoke` in [`ci.yml`](../../../../.github/workflows/ci.yml) | PR-only route and offline-browser smoke |
| `Repo Indexes` | `repo-indexes` in [`ci.yml`](../../../../.github/workflows/ci.yml) | PR/push job; only the Lead Caravan asset index is strict today, while Agents/strategy/event checks are partly advisory |
| `Backend Action Inventory` | `quality:backend-actions` in [`security.yml`](../../../../.github/workflows/security.yml) | PR, `main`, or dispatch; fails the job on inventory violations |
| `Endpoint Inventory` | `quality:endpoints` in [`security.yml`](../../../../.github/workflows/security.yml) | PR, `main`, or dispatch; classifies backend access coverage |
| `Permission Catalog` | `security:permission-catalog` in [`security.yml`](../../../../.github/workflows/security.yml) | PR, `main`, or dispatch |
| `Role Bundle Permissions` | `security:role-bundles` in [`security.yml`](../../../../.github/workflows/security.yml) | PR, `main`, or dispatch |
| `RLS Policy Coverage` | `security:rls` in [`security.yml`](../../../../.github/workflows/security.yml) | PR, `main`, or dispatch |
| `Identity Surface Guard` | `security:identity-surface` in [`security.yml`](../../../../.github/workflows/security.yml) | PR, `main`, or dispatch |
| `RBAC Control Plane` | aggregate `security:rbac` in [`security.yml`](../../../../.github/workflows/security.yml) | PR, `main`, or dispatch |
| `Secret Scan` | repository scan plus Gitleaks in [`security.yml`](../../../../.github/workflows/security.yml) | PR, `main`, or dispatch |
| `Encrypted Secrets Guard` | [`secrets-guard.yml`](../../../../.github/workflows/secrets-guard.yml) | PR and `main`; fails if a committed `*.enc.env` is not SOPS encrypted |
| `Dependency Review` | GitHub dependency review in [`security.yml`](../../../../.github/workflows/security.yml) | PR-only; configured to fail at high severity |
| `Bun Audit` | `bun audit --audit-level high` in [`security.yml`](../../../../.github/workflows/security.yml) | PR, `main`, or dispatch |
| `OSV Scanner` | OSV recursive scan in [`security.yml`](../../../../.github/workflows/security.yml) | PR, `main`, or dispatch; uploads SARIF |
| `Container Image Scan` | Trivy matrix in [`security.yml`](../../../../.github/workflows/security.yml) | PR, `main`, or dispatch; high/critical findings fail |
| `CodeQL Analyze (javascript-typescript)` | JavaScript/TypeScript matrix row in [`codeql.yml`](../../../../.github/workflows/codeql.yml) | PR, `main`, `development`, schedule, or dispatch |
| `CodeQL Analyze (java-kotlin)` | Java/Kotlin matrix row in [`codeql.yml`](../../../../.github/workflows/codeql.yml) | PR, `main`, `development`, schedule, or dispatch |

The same manifest lists `Deploy To Linode` and
`Deploy To Dev Cloudflare Host` as deployment-promotion checks. Those are not
substitutes for the pre-merge checks and their environment protection remains
external/unverified.

## Composite CI gate families

The two primary PR jobs intentionally aggregate many controls. This table
indexes the inner gates so a green job name is not mistaken for one opaque
check.

| Family | Commands or checks | Wiring |
| --- | --- | --- |
| Install/build cleanliness | `quality:git:clean` before and after verification | PR validation, PR smoke, and main validation in [`ci.yml`](../../../../.github/workflows/ci.yml) |
| Script contract | `quality:scripts:check` | PR validation, PR smoke, main validation |
| Migration provenance | `db:migrations:source-check`; `db:migrations:applied-edit-check` | PR and main validation; applied-edit base differs by trigger |
| Data-model authority | `data-model:pr-check` including schema-pack regeneration/drift | PR validation |
| SQL naming and ownership | `db:sql:naming-guard`; `db:sql:ownership-guard` | PR validation, PR smoke, main validation |
| Workflow declaration | `quality:github-actions`; `quality:github-actions:required-checks` | PR validation, PR smoke, main validation |
| Environment and form contracts | `env:generate:check`; `env:check`; `test:env`; `forms:check` | PR and main validation |
| Repository placement | `check:repo-structure`; `check:app-loaders` | PR and main validation |
| Architecture boundaries | `quality:boundaries`; `quality:postgres-only-app-data`; `quality:repo-metadata`; app-service boundary failure mode; backend boundaries; `quality:shell` | PR and main validation |
| Anti-bloat | large-file, foreign-artifact, and hand-rolled-button checks | PR and main validation |
| Design tokens | `quality:design-tokens` | PR validation; this exact step is absent from main validation |
| Design-system contracts | intake, Three-system catalog, base structure/types, UI types/tests | PR and main validation |
| UI and style drift | UI mirror drift; app component checklist; app style contracts; CSS layout, motion, tool/site token drift | PR and main validation; UI mirror drift is PR-only |
| Compilation and tests | changed builds/tests, full lint/format/typecheck, backend contracts | PR validation; main runs full unit, route smoke, and release build |
| Browser/route smoke | route smoke plus Playwright offline smoke | `PR Smoke Tests`; main separately runs route smoke |
| Repository indexes | Lead Caravan asset index is strict; Agents and strategy checks report; event index is `continue-on-error`; route index is not wired | `Repo Indexes` job |

The canonical aliases live in
[`package.json`](../../../../package.json),
[`launch/package.json`](../../../../launch/package.json), and
[`root-command-aliases.json`](../../../../scripts/root-command-aliases.json).
The generated
[repository script index](../../../reports/data-exports/repo-script-index.json)
is the complete package-by-package lookup; this document does not duplicate
2,071 rows.

## Scoped, scheduled, and operational workflow gates

| Workflow | Gate | Trigger and enforcement |
| --- | --- | --- |
| [`project-management-ci.yml`](../../../../.github/workflows/project-management-ci.yml) | Projects lint, typecheck, gateway typecheck, build | Path-scoped PR/`main`/dispatch; workflow-blocking but not in the declared required-check manifest |
| [`game-verify.yml`](../../../../.github/workflows/game-verify.yml) | Client typecheck/tests; Postgres migration smoke; backend compile/tests | Game-path PR, `main`, `development`, or dispatch; workflow-blocking but not in the declared manifest |
| [`contract-pipeline-nightly.yml`](../../../../.github/workflows/contract-pipeline-nightly.yml) | Generate, reconcile, prune, and contract ratchet | Nightly/dispatch, not pre-merge |
| [`e2e-nightly.yml`](../../../../.github/workflows/e2e-nightly.yml) | Full Playwright suite | Nightly/dispatch, not pre-merge |
| [`release-policy.yml`](../../../../.github/workflows/release-policy.yml) | Manifest structure, pinned digests, release SHA, attestations, optional error-budget freeze | PRs touching `launch/env/releases/**`; workflow-blocking, but its job name is not in `required-checks.json` |
| [`build-images.yml`](../../../../.github/workflows/build-images.yml) | Build/push images and record attested digests | Successful CI/dispatch path; produces release inputs |
| [`release-train.yml`](../../../../.github/workflows/release-train.yml) | Stage attested candidate; optional error-budget freeze; cut promotion PR | Successful main CI, weekly schedule, or dispatch |
| [`reconcile.yml`](../../../../.github/workflows/reconcile.yml) | Desired/live drift, manifest validation, production approval, SLO convergence, automatic rollback | Schedule, manifest push, or dispatch |
| [`deploy-development.yml`](../../../../.github/workflows/deploy-development.yml) | Successful CI or manual artifact; attestation, host key, config, deploy | Development environment job |
| [`deploy-production.yml`](../../../../.github/workflows/deploy-production.yml) | Break-glass manual artifact; attestation, host key, config, deploy | Dispatch-only, `environment: production` |
| [`release-rollback.yml`](../../../../.github/workflows/release-rollback.yml) | Production approval, edge flip, post-flip smoke, state record | Dispatch-only |
| [`auto-promote.yml`](../../../../.github/workflows/auto-promote.yml) | Staging error budget and SLO-gated convergence | Schedule/dispatch, but inactive unless `AUTO_PROMOTE_STAGING_ENABLED=true` |
| [`preview-env.yml`](../../../../.github/workflows/preview-env.yml) | PR sanity build before preview registration | Inactive unless `PREVIEW_ENVS_ENABLED=true`; compute origin is still an integration point |
| [`dr-drill.yml`](../../../../.github/workflows/dr-drill.yml) | Latest production backup must restore | Weekly/dispatch, production environment, fail-closed |
| [`finance-snapshot-ingest.yml`](../../../../.github/workflows/finance-snapshot-ingest.yml) | Explicit production dispatch, endpoint/token/source checks | Dispatch-only by design; schedule remains commented out |
| [`sbom-diff.yml`](../../../../.github/workflows/sbom-diff.yml) | Dependency change report | PR path-scoped and explicitly informational; `--fail-on-added` is not enabled |

Six Gemini dispatch/triage/review workflow files are orchestration automation,
not repository acceptance gates, and are therefore not indexed as gates.

## Release and deployment decision chain

| Decision | Source | Current enforcement |
| --- | --- | --- |
| Produce release artifact only after main/development validation | [`ci.yml`](../../../../.github/workflows/ci.yml) | Workflow-blocking build, tests, bundle, signed SBOM, and build provenance |
| Accept downloaded artifact only when provenance verifies | development, production, and train workflows | `gh attestation verify`; workflow-blocking |
| Accept deployment target only when SSH host key and required configuration match | development/production/train workflows | Workflow-blocking |
| Accept release manifest only when structure/policy/digests/attestations pass | [`release-policy.yml`](../../../../.github/workflows/release-policy.yml) | Workflow-blocking when the path workflow runs; merge requirement external/unverified |
| Stage to standby before traffic movement | [`release-train.yml`](../../../../.github/workflows/release-train.yml) | Automatic after successful main CI or manual dispatch |
| Freeze promotion when error budget is exhausted | train, release-policy, and auto-promote workflows | Conditional; production checks run only when `ERROR_BUDGET_ENABLED=true` |
| Require sign-off before production desired state changes | promotion PR plus `environment: production` jobs | Repository expresses the gate; branch/environment reviewer configuration is external/unverified |
| Move traffic only after SLO analysis | [`reconcile.yml`](../../../../.github/workflows/reconcile.yml) and deploy scripts | Runtime workflow gate with automatic rollback path |
| Accept rollback only after approval and edge smoke | [`release-rollback.yml`](../../../../.github/workflows/release-rollback.yml) | Dispatch plus production environment, then `/healthz` and readiness smoke |
| Allow staging auto-promotion | [`auto-promote.yml`](../../../../.github/workflows/auto-promote.yml) | Opt-in and error-budget/SLO gated |

## Data, model, design, and readiness gates

| Gate | Decision | Source/wiring | Status |
| --- | --- | --- | --- |
| Contract artifact and budget ratchet | Reject missing/stale contracts, invalid budget metadata, and reviewed per-domain regressions | [`gate.ts`](../../../../apps/app-shell-app/model-inventory/src/contract-generator/gate.ts), [`gate-check.ts`](../../../../apps/app-shell-app/model-inventory/src/contract-generator/gate-check.ts), nightly workflow | Nightly/dispatch blocking; legacy global warnings are strict only with `--strict` |
| Backend endpoint access classification | Reject unclassified endpoints, unused registry entries, and expired reviews | [`backend-endpoint-access.mjs`](../../../../apps/app-shell-app/platform-ops/scripts/quality/backend-endpoint-access.mjs), Security workflow | Workflow-blocking through endpoint inventory |
| Migration and schema-pack consistency | Reject non-authoritative migration placement and generated schema drift | [`check-data-model-pr.mjs`](../../../../apps/app-shell-app/platform-ops/scripts/db/check-data-model-pr.mjs), migration doctor, CI | PR workflow-blocking |
| SQL filename/ownership policy | Reject unmapped names, ordering errors, mirror drift, and trigger ownership drift | SQL guard scripts; CI aliases | PR workflow-blocking |
| Surface architecture adoption | Block a Red-to-Yellow checklist transition without an adoption marker, guideline, contract, or exemption | [`surface-architecture-gate.js`](../../../../services/project-management/project-mangement-service/checklist-refresh/src/surface-architecture-gate.js) | Runtime in checklist refresh; test-backed |
| Three-system asset catalog | Require named GLTF, texture, shader, and WebGPU gate definitions and budgets | [`asset-quality-gates.json`](../../../../design_system/three-system/asset-quality-gates.json), [`check-three-system.mjs`](../../../../design_system/scripts/check-three-system.mjs), CI catalog check | Catalog shape is workflow-blocking; individual production evidence items remain review obligations |
| Provider consent wiring | Reject optional public-site providers that can initialize before consent or bypass the shared gate | [`provider-consent-guard.mjs`](../../../../apps/app-shell-app/platform-ops/scripts/quality/provider-consent-guard.mjs), `providers:consent:check` | Executable locally; not found in current workflows |
| CRM production evidence | Require production tests/build, launch readiness, E2E, service smoke, and staged read/write/review proof | [`crm-production-real-data.ts`](../../../../apps/crm-app/src/app/crm-production-real-data.ts) | Mixed executable and manual; not one current pre-merge gate |
| Telephony launch evidence | Legal/compliance, E911, caller-ID, abuse, tax/service address, upstream responsibility, lab trunk blockers | [`TelephonyLaunchGates.kt`](../../../../services/crm/crm-service/telephony/TelephonyLaunchGates.kt) | Declarative/manual evidence |
| Finance snapshot replacement | Require explicit source, lineage, endpoint, token, and production dispatch | [`finance-snapshot-ingest.yml`](../../../../.github/workflows/finance-snapshot-ingest.yml) | Manual workflow-blocking; no schedule |

## Runtime and product gates

These are application decisions, not substitutes for backend authorization.
Where a frontend gate has a backend counterpart, both are linked in the
companion guard index.

| Gate | Decision | Owner | Status |
| --- | --- | --- | --- |
| App Shell session route gate | Redirect unauthenticated `/launchpad` and `/onboarding`; apply app auth/offline policy and tool entitlements | [`proxy.ts`](../../../../apps/app-shell-app/src/app/proxy.ts) | Runtime conditional; fail-closed on missing/rejected session |
| Onboarding completion gate | Keep completed users out of normal onboarding unless a valid resume/context path exists | [`micronautSession.ts`](../../../../apps/app-shell-app/src/lib/auth/micronautSession.ts), onboarding page | Runtime conditional |
| Onboarding payment gate | Require matching paid order or active paid plan; block unreachable, missing, unreadable, failed, unpaid, or mismatched orders | [`onboarding/page.tsx`](../../../../apps/app-shell-app/src/app/onboarding/page.tsx) | Runtime fail-closed |
| Shell live-write gate | Pause writes while session is unknown, reauth is required, backend is unavailable, or route is degraded/read-only | [`routeStateBoundary.tsx`](../../../../apps/app-shell-app/platform/app-shell/src/offline/routeStateBoundary.tsx) | Runtime fail-closed by default; 15 production consumers across Creative, CRM, Finance, and Projects |
| Experience consent gate | Hold before a choice, strip non-necessary data after “necessary only,” send full after analytics consent | [`consent.ts`](../../../../apps/app-shell-app/platform/experience-sdk/src/consent.ts) | Runtime fail-closed for undecided consent |
| Chat tenant role gates | Decide 10 tenant/chat/billing/export/offboarding permissions from scoped roles | [`roleGates.ts`](../../../../apps/chat-app/src/features/tenancy/roleGates.ts) | Runtime fail-closed until tenant context is ready |
| Chat billing workspace gate | Block all or paid-channel sends for canceled, suspended, past-due, limited, offline, or unknown billing states | [`billing/gate.ts`](../../../../apps/chat-app/src/features/billing/gate.ts) | Runtime UI gate; backend outbound guard remains authoritative |
| CRM manager route gate | Allow manager/admin/owner surfaces | [`ManagerRouteGate.tsx`](../../../../apps/crm-app/src/features/manager/pages/ManagerRouteGate.tsx) | Runtime UI gate |
| CRM rollout gate | In production, admit internal/cohort/full subjects and specially constrain public signing | [`crm-rollout.ts`](../../../../apps/crm-app/src/app/crm-rollout.ts), [`crm-route-manifest.ts`](../../../../apps/crm-app/src/app/crm-route-manifest.ts) | Runtime conditional; non-production defaults open |
| Finance permission/route gate | Render, redirect home, or show unavailable without redirect loops; applies scoped permission visibility | [`route-access.ts`](../../../../apps/finance-app/src/app/route-access.ts), [`route-visibility.ts`](../../../../apps/finance-app/src/app/route-visibility.ts), [`routes.ts`](../../../../apps/finance-app/src/app/routes.ts) | Runtime UI gate |
| Projects workflow test-run gate | Require write permission, bounded target, preview, explicit confirmation, and no in-flight run | [`workflow-test-run-model.ts`](../../../../apps/project-management-app/src/app/project_mangement_components/workflows/workflow-test-run-model.ts) | Runtime fail-closed UI mutation gate |
| Creative diff-review gate | Require explicit review confirmation before applying a previewed change-set | [`diff-preview.tsx`](../../../../apps/creative-app/src/app/features/projects-directory/diff-preview.tsx) | Runtime/manual UI gate |
| Public quiz result gate | Require valid lead form and successful backend submission before the full result in Lead Caravan; starter template has a client-only demo bypass when no endpoint exists | Lead Caravan and [starter quiz engines](../../../../sites/_starter-template/public/quiz-engine.js) | Runtime conversion gate, not a security boundary |
| Public estimate output gate | Mask configured outputs until successful lead capture; starter estimate skips the gate in endpoint-less demo mode | Lead Caravan and [starter estimate engines](../../../../sites/_starter-template/public/estimate-engine.js) | Runtime conversion gate, not a security boundary |
| Airtable automation policy gate | For executable workflows require HTTPS webhooks, allowlisted MCP tool names, and audited AI output fields | [`CrmAutomationRuntime.kt`](../../../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmAutomationRuntime.kt) | Runtime validation |
| Creative provider approval labels | Mark non-direct broadcast destinations that require provider approval/review | [`live-streaming-page.tsx`](../../../../apps/creative-app/src/app/features/live-streaming/live-streaming-page.tsx) | Declarative/provider-external, not repository-enforced approval |

## Known gaps, stubs, and non-gates

| Surface | Finding |
| --- | --- |
| GitHub required checks | The repository declares 19 names, but actual branch-protection/ruleset configuration was not inspected. |
| Release Manifest Policy | The workflow says it should be required for manifest paths, but its job name is absent from `required-checks.json`; external rules may still require it, unverified. |
| Production environment approval | Workflows bind `environment: production`, but required reviewers, wait timers, and bypass rules are external/unverified. |
| Error-budget freeze | Production error-budget steps are conditional on `ERROR_BUDGET_ENABLED=true`; source does not prove that variable is enabled. |
| Auto-promote and previews | Both are opt-in repository-variable gates and may be inactive. |
| Edge auth | [`edgeAuthGate`](../../../../launch/cloudflare/workers/edge-router/src/index.ts) explicitly returns `null` for every request; it is a no-op stub. |
| Signed edge asset URLs | The worker creates HMAC query parameters, but signature validation is only future pseudocode in the same file. |
| Agents/strategy/event/route indexes | Only Lead Caravan asset-index drift is strict inside `Repo Indexes`; Agents and strategy checks are report-oriented, event drift is `continue-on-error`, and route-index checking is unwired. |
| Provider consent guard | Executable root command and tests exist, but no current workflow invocation was found. |
| CRM evidence and telephony gates | Important manual evidence remains outside a single blocking CI job. |
| Local Git hook | This checkout has no `.githooks/pre-commit`; `core.hooksPath` points to `/mnt/a/WA-AAS/.githooks`, outside this checkout, so local hook enforcement is external/unverified. |
| `useStableLoadingGate` and `CreativeWorkspaceContentGate` | These coordinate loading/error presentation. They do not authorize access or protect a trust boundary and are excluded from enforcement counts. |
| `*Gateway*` classes | Cloudflare, Mailgun, Sezzle, automation, and other “Gateway” names are transport abstractions, not gates, unless a separate policy mechanism is listed above. |

## Refresh procedure

Run the narrow inventory commands from repository root:

```bash
rg --files .github/workflows
rg -n "^name:|^    name:" .github/workflows/*.yml
rg -n "requiredChecks|deployPromotionChecks" .github/required-checks.json
rg --files -g '!node_modules/**' -g '!**/dist/**' -g '!**/build/**' \
  | rg -i '(^|/)[^/]*(gate|guard|guardrail)[^/]*$'
rg -n -g '!**/node_modules/**' -g '!**/dist/**' -g '!**/build/**' \
  '\b[A-Za-z0-9_]*(Gate|Guard)[A-Za-z0-9_]*\b' \
  apps services libraries scripts launch design_system .github
bun run quality:scripts:inventory
bun run repo:run quality:github-actions:required-checks
```

Then reconcile candidates against:

- the current workflow trigger, `if`, `continue-on-error`, and environment;
- the package alias and actual implementation;
- the caller that consumes the decision;
- a test or source invariant;
- the companion
  [Repository Guard Index](./REPO_GUARD_INDEX_2026-07-24.md).

Do not promote a row from advisory, conditional, declared, or external status
without matching source or live control-plane evidence.
