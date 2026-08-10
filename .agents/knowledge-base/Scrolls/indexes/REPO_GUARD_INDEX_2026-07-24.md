# Repository Guard Index

Date: 2026-07-24

Status: source-backed repository inventory

Companion:
[Repository Gate Index](./REPO_GATE_INDEX_2026-07-24.md)

Work record:
[Repo Gates And Guards Index Checklist](../../../Scrolls/checklists/repo-gates-and-guards-index-2026-07-24.md)

## Purpose

This is the repository-wide index of explicit guards: mechanisms that validate
an invariant, constrain scope, reject unsafe input or state, prevent an
unauthorized transition, or contain a failed operation.

A gate is the decision point; a guard is the mechanism enforcing the decision.
The same implementation can appear in both indexes when that distinction is
useful. For example, “may this outbound send proceed?” is a gate, while the
service that checks suppression, approval, queue, audit, and provider coverage
is the guard.

## Proof boundary and reconciliation method

This is a source-only inventory for the 2026-07-24 checkout. It does not claim
that external branch protection, environment reviewers, provider permissions,
cloud variables, deployed configuration, or public runtime behavior are
currently active.

The survey combined the 27 GitHub workflow files, the generated
[repository script index](../../../reports/data-exports/repo-script-index.json),
all first-party source roots, package command aliases, direct callers, and
proof tests. A path-name scan found 41 candidates containing `gate`, `guard`,
or `guardrail`. Every candidate was reconciled rather than counted blindly:

- transport `Gateway` interfaces and clients are not guards;
- `useStableLoadingGate` is UX timing, not authorization or safety;
- tests are proof, not independent guards;
- generated/mirrored declarations are not separate owners;
- ordinary inline conditions and TypeScript type predicates are out of scope;
- policy catalogs are labeled declarative unless an executable checker consumes
  them.

## Status vocabulary

| Status | Meaning |
| --- | --- |
| Runtime fail-closed | Unsafe, missing, unknown, or invalid state is denied. |
| Runtime conditional | Enforced only in a named environment, mode, route, feature, or provider path. |
| CI-blocking | A non-zero result fails the checked-in job when the workflow selects it. |
| Local executable | A real check exists, but no current workflow invocation was found. |
| Diagnostic | Detects or classifies a problem without itself denying the operation. |
| Declarative/manual | Records required evidence or policy, but relies on review or another owner to enforce it. |
| Stub/gap | Named as a guard or gate but explicitly incomplete or bypassing. |
| External/unverified | Enforcement lives outside this source checkout. |

## Core authorization, session, and mutation guards

| Guard | Protected invariant | Owner and consumers | Status |
| --- | --- | --- | --- |
| App Shell proxy session and entitlement guard | Session-gated shell routes require a valid session; app routes follow auth/offline policy; custom tools require entitlement | [`proxy.ts`](../../../../apps/app-shell-app/src/app/proxy.ts) | Runtime fail-closed for missing/rejected session |
| Backend session resolver family | Protected controllers resolve `@SessionTokenValue`, require an authenticated session, and then apply domain access policy | [`SessionTokenValue.kt`](../../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/auth/SessionTokenValue.kt), [`AuthenticatedSessionResolver.kt`](../../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/auth/AuthenticatedSessionResolver.kt), endpoint inventory | Runtime fail-closed; use the Security workflow inventories for complete endpoint coverage |
| Shell write-action guard | Disables writes during session check, unknown state by default, reauth, backend outage, or degraded/read-only mode | [`routeStateBoundary.tsx`](../../../../apps/app-shell-app/platform/app-shell/src/offline/routeStateBoundary.tsx) | Runtime fail-closed; 15 non-test consumers in Creative, CRM, Finance, and Projects |
| Chat tenant role guard | Requires a ready tenant context and sufficient scoped role for 10 operations | [`roleGates.ts`](../../../../apps/chat-app/src/features/tenancy/roleGates.ts) | Runtime fail-closed |
| Chat billing send guard | Converts plan/access/offline state into all-send and paid-channel blocks | [`billing/gate.ts`](../../../../apps/chat-app/src/features/billing/gate.ts), Chat composer/billing surfaces | Runtime UI guard; backend outbound guard is authoritative |
| CRM manager route guard | Restricts manager surfaces to manager/admin/owner | [`ManagerRouteGate.tsx`](../../../../apps/crm-app/src/features/manager/pages/ManagerRouteGate.tsx) | Runtime UI guard |
| CRM rollout route guard | In production, admits internal/cohort/full subjects and specially constrains public signing | [`crm-rollout.ts`](../../../../apps/crm-app/src/app/crm-rollout.ts), [`crm-route-manifest.ts`](../../../../apps/crm-app/src/app/crm-route-manifest.ts) | Runtime conditional |
| Finance route/permission guard | Applies scoped finance permissions and produces render/redirect/unavailable without a redirect loop | [`route-visibility.ts`](../../../../apps/finance-app/src/app/route-visibility.ts), [`route-access.ts`](../../../../apps/finance-app/src/app/route-access.ts) | Runtime UI guard |
| Onboarding payment guard | Requires a matching paid order or active paid plan; rejects service failures, unreadable responses, missing orders, and mismatches | [`onboarding/page.tsx`](../../../../apps/app-shell-app/src/app/onboarding/page.tsx) | Runtime fail-closed |
| Projects workflow test-run guard | Requires write permission, a bounded target, dry-run preview, explicit confirmation, and no concurrent request | [`workflow-test-run-model.ts`](../../../../apps/project-management-app/src/app/project_mangement_components/workflows/workflow-test-run-model.ts), test-run panel | Runtime fail-closed UI mutation guard |
| Creative diff-review guard | Prevents apply until the user confirms the exact previewed change-set | [`diff-preview.tsx`](../../../../apps/creative-app/src/app/features/projects-directory/diff-preview.tsx) | Runtime/manual UI mutation guard |
| Design-system authoring guard | Disables repository-backed design-authoring writes outside development unless explicitly enabled | [`authoring-guard.server.ts`](../../../../apps/project-management-app/src/app/lib/design-system/authoring-guard.server.ts) | Runtime conditional; production returns 403 |
| Guarded Drizzle push | Refuses schema push without `PROJECTS_ALLOW_DB_PUSH=1`; force requires a second explicit flag | [`guarded-drizzle-push.mjs`](../../../../apps/project-management-app/scripts/guarded-drizzle-push.mjs) | Local runtime fail-closed |

Frontend route guards improve UX and reduce accidental actions; they are not a
replacement for backend session, permission, tenant, and data-scope checks.

## Request, network, path, and side-effect guards

| Guard | Protected invariant | Owner and coverage | Status |
| --- | --- | --- | --- |
| CSRF protection filter | Unsafe authenticated backend mutations require an allowed browser origin and matching valid CSRF header/cookie/session token | [`CsrfProtectionFilter.kt`](../../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/csrf/CsrfProtectionFilter.kt), [`CsrfProtectionConfiguration.kt`](../../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/csrf/CsrfProtectionConfiguration.kt) | Runtime fail-closed; enabled by default |
| Production security startup validator | Production refuses weak/local signing secrets, insecure session cookie, disabled CSRF, localhost bypass, dev-admin elevation, missing integration encryption, unsafe rate-limit storage, missing webhook verification/secrets, and unsafe finance integration settings | [`SecurityRuntimeStartupValidator.kt`](../../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/security/SecurityRuntimeStartupValidator.kt) | Runtime fail-closed at startup |
| Experience consent guard | Nothing leaves before a decision; “necessary only” strips identity/attribution/payload; analytics consent permits full envelopes | [`consent.ts`](../../../../apps/app-shell-app/platform/experience-sdk/src/consent.ts) | Runtime fail-closed for undecided consent |
| CRM webhook endpoint guard | Requires HTTPS, rejects credentials/local hosts/unsafe literal IPs, resolves DNS, and rejects local/link/site/multicast/metadata/documentation/ULA destinations | [`CrmWebhookEndpointGuard.kt`](../../../../services/crm/crm-service/crm/webhooks/CrmWebhookEndpointGuard.kt) | Runtime fail-closed SSRF guard; used by chat, CRM integrations, enrichment, and webhook runtime |
| CRM research document path guard | Requires relative/root-contained real paths, blocks symlink escape, restricts type/extension and size, and verifies manifest size/SHA | [`CrmResearchDocumentCatalog.kt`](../../../../services/crm/crm-service/crm/research/CrmResearchDocumentCatalog.kt) | Runtime fail-closed |
| Outreach outbound guard service | Requires provider/action coverage, content/target, queue/suppression/audit, and approval for high-risk/first-touch/channel cases; records the decision and throws when suppressed | [`OutreachOutboundGuardService.kt`](../../../../services/crm/crm-service/outreach/OutreachOutboundGuardService.kt) | Runtime fail-closed before provider sends |
| Outreach bridge contract | Verifies provider bridges call the outbound guard before sending | [`OutreachProviderBridgeGuardContractTest.kt`](../../../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/outreach/OutreachProviderBridgeGuardContractTest.kt) | Proof for Mailgun, Twilio SMS/WhatsApp, Messenger, LinkedIn, X, Telegram, Slack, Teams, Discord, and iMessage bridge coverage |
| Frontend outreach queue guard | Applies suppression, budget, local-time-window, manager-override, approval, queue, and audit rules to planned actions | [`outreachIdentityOrchestration.ts`](../../../../apps/chat-app/src/app/logic/outreachIdentityOrchestration.ts) | Runtime product guard; backend service remains authoritative |
| Lander pixel traffic guard | Rejects honeypot submissions, likely bots, and visitor/session/anonymous/IP rate-limit excess | [`LanderPixelTrafficGuard.kt`](../../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/tracking/LanderPixelTrafficGuard.kt), tracking service | Runtime fail-closed |
| Automation executable-policy guard | Requires executable webhook HTTPS, allowlisted MCP tool names, and output fields for audited AI steps | [`CrmAutomationRuntime.kt`](../../../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmAutomationRuntime.kt) | Runtime validation |
| Delete-path guard | Restricts deletion to explicit allowlist roots and verifies normalized and canonical real-path containment | [`delete-path-guard.mjs`](../../../../apps/app-shell-app/platform-ops/scripts/shared/delete-path-guard.mjs) | Local runtime fail-closed |
| Finance ingestion guard | Refuses non-local sample fixtures, missing explicit source/token, missing endpoint, or missing source file before snapshot replacement | [`finance-snapshot-ingest.yml`](../../../../.github/workflows/finance-snapshot-ingest.yml), scheduled ingestion runner | Manual workflow and runtime fail-closed |

## Repository structure and drift guards

The App Shell guard suite is a set of distinct invariants aggregated by
`bun run quality:shell` in
[`package.json`](../../../../package.json) and wired into primary CI.

| Guard script | Invariant |
| --- | --- |
| [`check-app-shell-boundaries.mjs`](../../../../services/App-Shell/app-shell-guards/check-app-shell-boundaries.mjs) | App Shell/subapp import and ownership boundaries remain valid |
| [`check-cross-app-dependencies.mjs`](../../../../services/App-Shell/app-shell-guards/check-cross-app-dependencies.mjs) | Apps do not acquire forbidden cross-app dependencies |
| [`check-css-ownership.mjs`](../../../../services/App-Shell/app-shell-guards/check-css-ownership.mjs) | CSS ownership remains within the declared surface |
| [`check-subapp-manifest.mjs`](../../../../services/App-Shell/app-shell-guards/check-subapp-manifest.mjs) | Subapp manifests satisfy required structure and relationships |
| [`check-route-generation.mjs`](../../../../services/App-Shell/app-shell-guards/check-route-generation.mjs) | Generated route output matches the route source |
| [`check-app-command-registry.mjs`](../../../../services/App-Shell/app-shell-guards/check-app-command-registry.mjs) | Command/app IDs and routes are unique; mutations declare confirmation/idempotency; outputs and admin/game scope are valid |
| [`check-registry-drift.mjs`](../../../../services/App-Shell/app-shell-guards/check-registry-drift.mjs) | Registry projections remain field-aligned; source notes a residual third-backend-projection gap |

Additional repository/CI guard families:

| Guard family | Implementation/wiring | Status |
| --- | --- | --- |
| Repository placement and module boundaries | `check:repo-structure`, app loaders, `quality:boundaries`, Postgres-only app data, repo metadata, app-service/backend boundaries | CI-blocking |
| Script-surface guard | [`check-scripts.mjs`](../../../../apps/app-shell-app/platform-ops/scripts/quality/check-scripts.mjs) validates descriptions, tags, aliases, destructive metadata, and dry-run/confirmation interfaces | CI-blocking |
| Destructive command metadata | [`script-metadata.json`](../../../../scripts/script-metadata.json) records scoped exceptions and explicit destructive-command guardrails | Declarative input consumed by script-surface guard |
| Git hygiene | `quality:git:clean` before/after install, builds, and smoke | CI-blocking |
| Large file/foreign artifact/hand-rolled button guards | root checks in primary CI | CI-blocking |
| UI mirror and vendored token drift | UI drift, CSS layout, motion, tools/site token checks | CI-blocking where wired |
| Provider consent wiring guard | [`provider-consent-guard.mjs`](../../../../apps/app-shell-app/platform-ops/scripts/quality/provider-consent-guard.mjs) checks site/provider initialization and shared consent conditions | Local executable with tests; not found in current workflows |
| Root install guard | [`guard-root-install.mjs`](../../../../apps/app-shell-app/platform-ops/scripts/dev/guard-root-install.mjs) denies repository-root install unless explicitly allowed or targeting App Shell | Runtime via root `preinstall` |
| Port guard | [`port-guard.mjs`](../../../../apps/app-shell-app/platform-ops/scripts/dev/port-guard.mjs) inspects listeners and HTTP health to classify free, healthy, or conflicting ports | Diagnostic/preflight |

## Database and model guards

| Guard | Invariant | Source/wiring | Status |
| --- | --- | --- | --- |
| Migration source guard | Migrations live in the authoritative source and compatibility rules hold | migration doctor via `db:migrations:source-check` | CI-blocking |
| Applied migration edit guard | Already-applied migrations are not silently edited relative to the base SHA | `db:migrations:applied-edit-check` in primary CI | CI-blocking |
| Data-model PR guard | Regenerated schema packs and tracked mirrors match their authoritative sources | [`check-data-model-pr.mjs`](../../../../apps/app-shell-app/platform-ops/scripts/db/check-data-model-pr.mjs) | PR CI-blocking |
| SQL filename guard | Mapping coverage, filename prefixes/exceptions, and pack order stay valid | [`sql-port-app-filename-guard.mjs`](../../../../apps/app-shell-app/platform-ops/scripts/db/sql-port-app-filename-guard.mjs) | CI-blocking |
| SQL ownership drift guard | Exact schema/mirror pairs and trigger ownership stay aligned | [`sql-ownership-drift-guard.mjs`](../../../../apps/app-shell-app/platform-ops/scripts/db/sql-ownership-drift-guard.mjs) with `--strict-triggers` | CI-blocking |
| Contract artifact guard | Contract outputs are present/current and reviewed per-domain budgets do not regress | [`gate.ts`](../../../../apps/app-shell-app/model-inventory/src/contract-generator/gate.ts) | Nightly/dispatch blocking; not pre-merge |
| Backend endpoint classification guard | Every controller endpoint is classified; no stale/unused/expired registry evidence | [`backend-endpoint-access.mjs`](../../../../apps/app-shell-app/platform-ops/scripts/quality/backend-endpoint-access.mjs) | Security workflow-blocking |
| Surface architecture guard | Red-to-Yellow checklist transitions require source adoption evidence or exemption | [`surface-architecture-gate.js`](../../../../services/project-management/project-mangement-service/checklist-refresh/src/surface-architecture-gate.js) | Runtime in checklist refresh |

## Release, deployment, and supply-chain guards

| Guard | Invariant | Source | Status |
| --- | --- | --- | --- |
| Required-check manifest consistency | Declared check names exist in the selected workflow text and branches list `main`/`development` | [`check-github-actions-required-checks.mjs`](../../../../scripts/quality/check-github-actions-required-checks.mjs) | CI-blocking, but does not inspect GitHub settings |
| Workflow lint | Checked-in Actions syntax and expressions pass actionlint | `quality:github-actions` in primary CI | CI-blocking |
| Secret hygiene and encryption | High-confidence/Gitleaks scans pass; committed `*.enc.env` is actually SOPS encrypted | [`security.yml`](../../../../.github/workflows/security.yml), [`secrets-guard.yml`](../../../../.github/workflows/secrets-guard.yml) | Workflow-blocking when selected |
| Dependency and image vulnerability guards | Dependency Review, Bun Audit, OSV, Trivy, CodeQL, Qodana | security/code-quality workflows | Workflow-blocking when selected; merge requirement external/unverified |
| Release provenance guard | Bundle and SBOM are signed/attested; deployment verifies the downloaded bundle | [`ci.yml`](../../../../.github/workflows/ci.yml), deploy/train workflows | Workflow-blocking |
| Release manifest policy guard | Requires valid desired state, pinned digests/release SHA, and image attestations | [`release-policy.yml`](../../../../.github/workflows/release-policy.yml), deploy scripts | Workflow-blocking on matching PRs; not declared in required-check manifest |
| SSH host-key/config guard | Deployment rejects missing configuration or host-key mismatch | development, production, and train workflows | Workflow-blocking |
| Error-budget guard | Stops promotion when the measured budget is exhausted | release policy, train, auto-promote | Conditional; production feature flag may be off |
| Standby health/SLO guard | Stages off-traffic, health-checks, then converges with SLO analysis | train and [`reconcile.yml`](../../../../.github/workflows/reconcile.yml) | Workflow/runtime guard |
| Automatic rollback guard | Failed reconcile apply attempts an edge rollback before reporting failure | [`reconcile.yml`](../../../../.github/workflows/reconcile.yml) | Runtime containment |
| Rollback smoke guard | Post-rollback public `/healthz` and API readiness must return success | [`release-rollback.yml`](../../../../.github/workflows/release-rollback.yml) | Workflow-blocking after flip |
| Backup restore guard | Latest production backup must restore in the weekly DR drill | [`dr-drill.yml`](../../../../.github/workflows/dr-drill.yml) | Scheduled workflow-blocking |

GitHub environment reviewers, required branches/checks, deployment protection,
and provider IAM are external control-plane guards. Their source references are
intent, not live proof.

## Declarative and manual guardrails

| Guardrail | What is recorded | Enforcement status |
| --- | --- | --- |
| Three-system asset gates | License/inspection/optimization/fallback evidence and GLTF, texture, shader, WebGPU budgets | [`asset-quality-gates.json`](../../../../design_system/three-system/asset-quality-gates.json) is schema-checked in CI; asset-by-asset evidence is manual |
| Telephony launch gates | Compliance, E911, caller-ID authority, abuse, tax/address, provider ownership, and lab-trunk blockers | [`TelephonyLaunchGates.kt`](../../../../services/crm/crm-service/telephony/TelephonyLaunchGates.kt); declarative |
| CRM production evidence and kill switches | Test/build/readiness/E2E/smoke/staging evidence plus high-risk feature kill switches | [`crm-production-real-data.ts`](../../../../apps/crm-app/src/app/crm-production-real-data.ts); mixed executable/manual |
| Domain management guardrail models | Contract fields describing provider/domain constraints | [`domain-management.ts`](../../../../apps/app-shell-app/contracts/platform/src/domain-management.ts); model, not independent enforcement |
| Public marketing “guardrails” arrays | User-facing product copy | public UI pages; content, not technical enforcement |
| Daily-work approval text | Suggested scope, sensitive-change, continuation, and closeout approval checkpoints | [`plan-daily-work.js`](../../../../services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js); planning output, not an execution lock |

## Stub, gap, and false-positive ledger

| Candidate | Disposition |
| --- | --- |
| [`edgeAuthGate`](../../../../launch/cloudflare/workers/edge-router/src/index.ts) | **Stub:** always returns `null`, so it protects no route today. |
| Edge signed asset URLs | **Gap:** generation exists; downstream signature/expiry validation is future pseudocode. |
| Local pre-commit hook | **External/unverified:** this checkout has no `.githooks/pre-commit`; Git `core.hooksPath` points to `/mnt/a/WA-AAS/.githooks`. |
| `Repo Indexes` internals | **Mixed:** Lead Caravan asset index is strict; Agents/strategy are report-oriented, event drift is non-blocking, route drift is unwired. |
| `Release Manifest Policy` branch rule | **Unverified:** workflow exists, but the name is absent from the repository required-check manifest and live rules were not queried. |
| Production environment approval | **Unverified:** workflow environment bindings exist; reviewer/bypass configuration was not queried. |
| `CloudflareForSaasGateway`, `MailgunDomainGateway`, `SezzleGatewayClient`, `CrmAutomationSideEffectGateway` | **False positives:** transport/service abstractions, not enforcement guards by name alone. |
| `chat-gateway-overview.json` | **False positive:** monitoring dashboard whose product name contains “gateway.” |
| `useStableLoadingGate` and declarations/mirrors | **Excluded:** UX timing and flicker prevention, not authorization or safety. |
| `CreativeWorkspaceContentGate` | **Excluded:** loading/error/data-provider composition, not a trust-boundary control. |
| Test files containing `Gate`/`Guard` | **Proof only:** they do not add another production guard. |
| Type-guard functions and ordinary `if` checks | **Excluded:** language validation helpers are not indexed unless they own a named policy boundary. |

## Refresh procedure

Run from repository root:

```bash
rg --files -g '!node_modules/**' -g '!**/dist/**' -g '!**/build/**' \
  | rg -i '(^|/)[^/]*(gate|guard|guardrail)[^/]*$'
rg -n -g '!**/node_modules/**' -g '!**/dist/**' -g '!**/build/**' \
  '\b[A-Za-z0-9_]*(Gate|Guard)[A-Za-z0-9_]*\b' \
  apps services libraries scripts launch design_system .github
rg -n "quality:shell|db:sql:naming-guard|db:sql:ownership-guard|security:" \
  package.json launch/package.json scripts/root-command-aliases.json
rg -n "continue-on-error|environment:|if: vars\.|requiredChecks" \
  .github/workflows .github/required-checks.json
bun run quality:scripts:inventory
bun run repo:run quality:github-actions:required-checks
```

For every candidate, follow it to its caller and ask:

1. What invariant does it enforce?
2. Does unsafe or unknown state actually stop the operation?
3. Is it wired in CI/runtime, merely callable, or only declarative?
4. Is its activation controlled by a flag or external configuration?
5. Is there source/test evidence for the enforcement path?
6. Is its decision surface already indexed in the
   [Repository Gate Index](./REPO_GATE_INDEX_2026-07-24.md)?

Preserve the labels `advisory`, `conditional`, `manual`, `stub`, and
`external/unverified` until matching evidence justifies a stronger status.
