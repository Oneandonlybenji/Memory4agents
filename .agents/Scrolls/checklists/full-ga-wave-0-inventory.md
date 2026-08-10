<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# Full GA Wave 0 Inventory

Started: 2026-05-22

This file records the first evidence pass for Wave 0 of [full-ga-production-waves.md](full-ga-production-waves.md). It is a planning reference, not a substitute for the owning app/service docs.

## Evidence Read

- `repo.manifest.json`
- `boundaries.yml`
- `module-catalog.yml`
- `platform/app-registry/apps.yml`
- `platform/app-registry/navigation.yml`
- `platform/app-registry/feature-flags.yml`
- `platform/app-registry/permissions.yml`
- App route contracts and production-readiness docs where present

## Baseline Gates

| Gate | Result | Evidence |
| --- | --- | --- |
| `bun run repo:validate` | PASS | `repo validation passed (26 catalog entries).` |
| `bun run env:check` | PASS | `Env contract validation passed. 3 workspace example files checked.` |
| `bun run quality:crm-launch` | PASS | CRM readiness tests, CRM/app-shell types, and app-shell build passed. |
| `bun run check:projects-launch-readiness` | PASS | Projects lint, types, build, and tests passed. Biome reported 10 hook dependency warnings in `apps/project-management/src/app/store/ProjectContext.tsx`, but the gate exited successfully. |

## Registry Defaults

`platform/app-registry` currently defines 11 shell-visible workspaces: `admin`, `chat`, `crm`, `success`, `finance`, `projects`, `creative`, `product`, `legal`, `tech`, and `sandbox`.

| Registry Area | Current State | Full GA Note |
| --- | --- | --- |
| Workspace entries | All 11 entries have `enabled: true`. | Access still depends on permissions, but Wave 1 should decide whether Tech/Sandbox defaults stay enabled. |
| Feature flags | All 11 route flags default to `true`. | Production-safe defaults are not fully proven until non-GA workspaces are explicitly permissioned or default-off. |
| Permissions | Every workspace has a required permission. | Standard-user permissions were audited on 2026-05-22; admin, Tech, and Sandbox stay hidden unless explicitly granted. |
| Navigation | Admin, Workspaces, and Operations groups are present. | Operations routes need Full GA policy confirmation before standard-user exposure. |

## Route Contract Summary

Classification mapping for this pass:

- `ready`: GA candidate.
- `preview`: staged/beta candidate.
- `hidden`: deferred or direct-link-only route.
- `internal`: admin/internal/experimental route.
- Missing `routeReadiness`: no remaining canonical route gap in the current inventory.

| App | Owner Status | Canonical Routes | Readiness Entries | State Counts | Data Policies | Fallback |
| --- | --- | ---: | ---: | --- | --- | --- |
| `app-shell-next` | promoted | 87 | 87 | ready 44, preview 28, internal 15 | backend 48, internal-external 39 | disabled 87 |
| `chat` | transitional | 1 | 1 | ready 1 | backend 1 | disabled 1 |
| `crm` | promoted | 21 | 21 | ready 11, hidden 10 | backend 21 | disabled 21 |
| `customer-success` | transitional | 7 | 7 | preview 6, hidden 1 | bridge 7 | onboarding-only 7 |
| `finance` | transitional | 31 | 31 | ready 5, preview 23, hidden 3 | backend 28, seeded 3 | disabled 31 |
| `projects` | transitional | 29 | 29 | ready 2, preview 17, hidden 4, internal 6 | backend 29 | disabled 29 |
| `creative` | transitional | 70 | 70 | ready 14, preview 29, hidden 27 | bridge 70 | disabled 70 |
| `product` | transitional | 22 | 22 | preview 15, hidden 7 | bridge 19, seeded 3 | disabled 22 |
| `legal` | transitional | 7 | 7 | preview 1, hidden 6 | seeded 7 | disabled 7 |
| `tech` | transitional | 36 | 36 | preview 5, internal 31 | internal-external 36 | disabled 36 |
| `sandbox` | transitional | 173 | 173 | preview 2, internal 171 | internal-external 2, seeded 171 | disabled 173 |

Totals from route contracts:

- Canonical routes: 484.
- Routes with readiness metadata: 484.
- Initial desktop smoke candidates from readiness metadata: 203 `ready` or `preview` routes.
- Internal/deferred routes from readiness metadata: 281 `hidden` or `internal` routes.
- App shell route classification gap: closed. `apps/app-shell-next/src/app/route-contract.test.ts` now checks the contract against file-system routes and readiness coverage.

## Initial Desktop Smoke Definition

Use `bun scripts/quality/full-ga-route-smoke-list.mjs --json` as the concrete readiness-derived smoke candidate source.

- Smoke every route with `routeReadiness.state` of `ready` or `preview`.
- Do not include `hidden` routes in standard smoke except redirect/direct-link assertions.
- Do not include `internal` routes in standard-user smoke; cover them with admin/permission tests.
- Include `app-shell-next` `ready` and `preview` routes now that the app shell route contract has route-level readiness entries.
- Use `--kind page` for browser/Playwright page smoke routes.
- Use the full list for API/asset contract and health smoke planning.

Current candidate counts by app:

| App | Desktop Smoke Candidate Count | Notes |
| --- | ---: | --- |
| `app-shell-next` | 72 | 44 ready shell/auth/workspace routes and 28 preview checkout/chat-plugin/frontend-builder routes. |
| `chat` | 1 | Ready backend route. |
| `crm` | 11 | Ready backend routes. |
| `customer-success` | 6 | Preview bridge routes, not GA-ready. |
| `finance` | 28 | 5 ready, 23 preview. Hidden seeded routes excluded. |
| `projects` | 19 | 2 ready, 17 preview. Internal/hidden routes excluded. |
| `creative` | 43 | Bridge-backed ready/preview routes. |
| `product` | 15 | Bridge/seeded preview routes. |
| `legal` | 1 | Seeded preview route. |
| `tech` | 5 | Admin-only internal engineering preview routes. |
| `sandbox` | 2 | Minimal shell entry preview routes. |

## Initial Mobile Smoke Definition

Use `bun scripts/quality/full-ga-mobile-smoke-list.mjs --json` from `services/project-management/platform-ops` as the concrete mobile smoke candidate source.

Mobile smoke is scoped to readiness-derived page routes for apps with explicit mobile or responsive validation needs:

| App | Mobile Smoke Candidate Count | Evidence |
| --- | ---: | --- |
| `app-shell-next` | 42 | Shell auth, workspace, and admin surfaces contain mobile navigation and responsive viewport code. |
| `crm` | 11 | CRM has mobile navigation and route readiness tests around mobile utility/primary workspace items. |
| `finance` | 28 | Finance README links a desktop and mobile QA checklist for route validation. |
| `projects` | 19 | Projects layout contains mobile sidebar/navigation behavior and launch readiness covers route smoke entrypoints. |

Current mobile candidate total: 100 page routes, all emitted with concrete sample paths, app-relative paths, and a Pixel 7 viewport label.

## API Route Ownership Inventory

Use `bun scripts/quality/full-ga-api-ownership-list.mjs --json` from `services/project-management/platform-ops` as the current Next API read/write ownership source.

The inventory scans 56 Next API route handlers, extracts exported HTTP methods, classifies each route as read, write, or read-write, and maps each handler to an owning app, service, package, or platform boundary with a contract path.

| App | API Route Count | Current Wave 0 Meaning |
| --- | ---: | --- |
| `apps/app-shell-next` | 44 | Admin, registry, identity/session, checkout, CSP, and hosted chat-plugin APIs are mapped to shell, platform, service, or Chat owners. |
| `apps/chat-app` | 2 | Backend proxy and OpenAI tools routes are mapped to Chat app/shared Chat contract ownership. |
| `apps/tech` | 5 | Mock/internal and Resend proxy API routes are mapped to Tech ownership and remain internal. |
| `apps/sandbox` | 5 | Mock/experimental and Resend proxy API routes are mapped to Sandbox ownership and remain experimental. |

Access classification:

| Access Kind | Route Handler Count |
| --- | ---: |
| read | 25 |
| write | 16 |
| read-write | 15 |

Owner summary:

| Owner | Route Handler Count | Notes |
| --- | ---: | --- |
| `app-registry-platform` | 1 | Registry read API. |
| `app-shell-next` | 5 | Shell-owned admin local/aggregate APIs. |
| `app-shell-sdk` | 1 | Route state read API. |
| `app-shell-service` | 6 | Login and checkout proxy write APIs; checkout routes require provider credentials. |
| `chat-app` | 21 | Hosted chat-plugin APIs plus Chat app backend/tool routes. |
| `identity` | 2 | Identity session and admin identity runtime reads. |
| `notifications` | 1 | Admin notification runtime read. |
| `organizations` | 1 | Admin organization runtime read. |
| `security-platform` | 1 | CSP report write API. |
| `webhooks` | 4 | Webhook deliveries, destinations, retry policy, and retry writes. |
| `workflows` | 3 | Workflow runs, triggers, and rerun writes. |
| `tech` | 5 | Internal mock/credentialed APIs. |
| `sandbox` | 5 | Experimental mock/credentialed APIs. |

Production status summary:

| Status | Route Handler Count | Meaning |
| --- | ---: | --- |
| `contract-owned` | 36 | Mapped to a live app/service/package/platform contract boundary. |
| `admin-local` | 4 | Shell-owned admin local state/read APIs. |
| `admin-aggregate` | 1 | Shell admin health API aggregating service runtime snapshots. |
| `credential-required` | 5 | Checkout provider proxy APIs that need staging/production provider credentials. |
| `internal-mock` | 4 | Tech internal mock routes that must remain permissioned. |
| `internal-credentialed` | 1 | Tech Resend proxy requiring `RESEND_API_KEY`. |
| `experimental-mock` | 4 | Sandbox experimental mock routes that must remain permissioned. |
| `experimental-credentialed` | 1 | Sandbox Resend proxy requiring `RESEND_API_KEY`. |

Next API read/write ownership is complete for the current filesystem inventory. Non-Next backend controller ownership is tracked in the next section.

## Backend Controller Ownership Inventory

Use `bun scripts/quality/full-ga-backend-controller-list.mjs --json` from `services/project-management/platform-ops` as the current Micronaut backend controller ownership source.

The inventory scans App Shell and Chat Gateway Kotlin controller files, extracts `/backend/*` route methods, classifies each method as read or write, and maps each controller path to an owning app, service, package, or platform contract.

Implementation source counts:

| Implementation Service | Controller Route Count |
| --- | ---: |
| `app-shell-service` | 119 |
| `chat-app` | 270 |

Access classification:

| Access Kind | Controller Route Count |
| --- | ---: |
| read | 131 |
| write | 258 |

Production status summary:

| Status | Controller Route Count | Meaning |
| --- | ---: | --- |
| `contract-owned` | 329 | Mapped to a live app/service/package/platform contract boundary. |
| `credential-required` | 53 | Provider-backed integration, checkout, or webhook path needing staging/production credentials. |
| `internal-only` | 4 | Tech/Sandbox controller paths that must remain internal/permissioned. |
| `local-only` | 3 | Development mail controller paths that must not be standard GA surfaces. |

Owner summary:

| Owner | Controller Route Count |
| --- | ---: |
| `crm-tool` | 140 |
| `chat-app` | 88 |
| `identity` | 32 |
| `creative-app` | 28 |
| `app-shell-service` | 26 |
| `project-management` | 17 |
| `organizations` | 16 |
| `workflows` | 14 |
| `finance-app` | 12 |
| `workflows-platform` | 3 |
| `customer-success` | 2 |
| `legal-app` | 2 |
| `observability-platform` | 2 |
| `product-app` | 2 |
| `sandbox` | 2 |
| `tech` | 2 |
| `app-registry-platform` | 1 |

Backend controller ownership is complete for the current App Shell and Chat Gateway controller inventory. Contract-test definitions for each live endpoint remain a later Wave 0/Wave 1-3 task.

## Contract Test Target Matrix

Use `bun scripts/quality/full-ga-contract-test-matrix.mjs --json` from `services/project-management/platform-ops` as the current contract-test target source.

The matrix combines:

- 56 Next API handler ownership entries.
- 389 Micronaut backend controller ownership entries.
- 280 risky route-level fallback entries that require replacement, local-only containment, or removal from GA exposure.

Matrix kind counts:

| Matrix Kind | Entry Count |
| --- | ---: |
| `next-api` | 56 |
| `backend-controller` | 389 |
| `fallback-replacement` | 280 |

Required test type counts:

| Required Test Type | Entry Count |
| --- | ---: |
| `backend-contract` | 370 |
| `provider-contract` | 60 |
| `permission-contract` | 15 |
| `replacement-contract` | 65 |
| `route-gating-contract` | 44 |
| `local-only-contract` | 171 |

All 725 matrix entries currently have an owner, required test type, and existing target path. The matrix defines the target; individual Wave 1-3 implementation still needs to add or deepen owner-specific assertions where the target currently points at a contract package or runbook instead of a full executable test suite.

## Route-Level Fallback And Data-Policy Inventory

Use `bun scripts/quality/full-ga-fallback-inventory.mjs --json` from `services/project-management/platform-ops` as the current route-level fallback and data-policy decision source.

The inventory reads every app route contract and assigns each route a decision:

- `keep`: acceptable as classified, with backend fallback disabled or explicitly internal/external ownership.
- `local-only`: seeded Sandbox or fallback behavior must stay local/dev or explicitly experimental and permissioned.
- `replace`: seeded or bridge-backed production candidate must be replaced with owned backend APIs before GA exposure.
- `remove`: hidden/internal seeded or bridge-backed route must stay out of GA navigation until replaced.

Decision counts:

| Decision | Route Count |
| --- | ---: |
| `keep` | 204 |
| `local-only` | 171 |
| `replace` | 65 |
| `remove` | 44 |

Policy marker counts:

| Policy Marker | Route Count |
| --- | ---: |
| `backend` | 127 |
| `bridge` | 96 |
| `internal-external` | 77 |
| `seeded` | 184 |

Per-app route-level decisions:

| App | Total | Keep | Local Only | Replace | Remove | GA Blockers |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `app-shell-next` | 87 | 87 | 0 | 0 | 0 | 0 |
| `chat` | 1 | 1 | 0 | 0 | 0 | 0 |
| `crm` | 21 | 21 | 0 | 0 | 0 | 0 |
| `customer-success` | 7 | 0 | 0 | 6 | 1 | 0 |
| `finance` | 31 | 28 | 0 | 0 | 3 | 0 |
| `projects` | 29 | 29 | 0 | 0 | 0 | 0 |
| `creative` | 70 | 0 | 0 | 43 | 27 | 14 |
| `product` | 22 | 0 | 0 | 15 | 7 | 3 |
| `legal` | 7 | 0 | 0 | 1 | 6 | 1 |
| `tech` | 36 | 36 | 0 | 0 | 0 | 0 |
| `sandbox` | 173 | 2 | 171 | 0 | 0 | 0 |

Route-level fallback decisions are complete for the current route contract inventory. Source-level fixture/mock/offline marker coverage outside route contracts is tracked in the next section.

## Source-Level Fallback Marker Audit

Use `bun scripts/quality/full-ga-source-fallback-audit.mjs --json` from `services/project-management/platform-ops` as the current source-level fallback marker classification source.

The audit scans production source roots for `seed`, `seeded`, `bridge`, `fixture`, `mock`, and `offline` markers, excluding test files and generated dependency/build folders. It classifies each matching file as `keep`, `local-only`, `replace`, or `remove`.

Decision counts:

| Decision | File Count |
| --- | ---: |
| `keep` | 39 |
| `local-only` | 84 |
| `replace` | 86 |
| `remove` | 74 |

App/service bucket counts:

| Bucket | File Count |
| --- | ---: |
| `app-shell-next` | 20 |
| `app-shell-service` | 11 |
| `chat-app` | 34 |
| `chat-app-service` | 3 |
| `creative-app` | 78 |
| `crm-tool` | 80 |
| `customer-success` | 3 |
| `finance-app` | 25 |
| `legal-app` | 4 |
| `product-app` | 5 |
| `project-management` | 20 |

All 283 matching files currently have a source-level decision and action note. This is a file-level production relevance audit; Wave 1-3 implementation still needs to remove, replace, or harden the paths classified as `replace` or `remove`.

## Staging Checklist Draft

Use this as the initial Wave 0 staging checklist:

- [ ] Deployed staging URL recorded.
- [ ] Commit SHA recorded.
- [ ] Environment source recorded.
- [ ] Required credentials/providers present or explicitly blocked.
- [ ] Migration state recorded.
- [ ] Seed source recorded.
- [ ] Route registry snapshot recorded.
- [ ] Standard-user permission bundle recorded.
- [ ] Admin/internal permission bundle recorded.
- [ ] Desktop route smoke entrypoints recorded.
- [ ] Mobile smoke entrypoints recorded where app docs require mobile coverage.
- [ ] Backend contract test scope recorded.
- [ ] Telemetry sink and alert destination recorded.
- [ ] Rollback owner and runbook links recorded.

## Wave 0 Blockers

No remaining Wave 0 inventory blockers are currently known. Wave 1 can start while Wave 2-4 app hardening uses the generated inventories as source references.

## 2026-05-22 Progress Update

- Added route readiness metadata for every `app-shell-next` canonical route.
- Added missing app-shell workspace/admin API routes to the app-shell route contract.
- Added app-shell route-contract tests that compare the contract to file-system app routes and verify readiness, admin, workspace, chat-plugin, and checkout classifications.
- Verified `bun test apps/app-shell-next/src/app/route-contract.test.ts`.
- Verified `bun run --cwd apps/app-shell-next check-types`.
- Verified `bun run repo:validate`.
- Ran `bun run --cwd apps/app-shell-next lint`; it exited successfully with existing warnings, including `next.config.ts` parameter mutation, public script style warnings, and admin route import-type/style warnings.
- Removed implicit `platform.admin` from missing identity permission headers. Missing headers now resolve to an empty permission set.
- Added identity and registry tests proving standard workspace permissions do not expose `admin`, `tech`, or `sandbox`.
- Verified `bun test services/identity/src/index.test.ts packages/libraries/platform/app-shell-sdk/src/index.test.ts apps/app-shell-next/src/lib/workspaceRegistry.test.ts`.
- Added `scripts/quality/full-ga-route-smoke-list.mjs` to derive the concrete smoke candidate list from route readiness contracts.
- Added tests for the Full GA smoke list source, including dynamic sample paths and app-relative Playwright paths.
- Current smoke source counts: 203 ready/preview candidates, including 173 browser page routes from `--kind page`.
- Verified `bun test services/project-management/platform-ops/scripts/quality/full-ga-route-smoke-list.test.ts`.
- Added `scripts/quality/full-ga-api-ownership-list.mjs` to derive the Next API read/write ownership inventory from route handlers.
- Added tests proving all 56 Next API route handlers have owners, contract boundaries, method-derived read/write classification, service ownership for admin service APIs, Chat/platform ownership, and internal/experimental Resend credential status.
- Current API ownership source counts: 56 handlers, including 25 read, 16 write, and 15 read-write handlers.
- Verified `bun test services/project-management/platform-ops/scripts/quality/full-ga-api-ownership-list.test.ts`.
- Added `scripts/quality/full-ga-fallback-inventory.mjs` to derive route-level fallback/data-policy decisions from app route contracts.
- Added tests proving all 484 route readiness entries have `keep`, `local-only`, `replace`, or `remove` decisions, including bridge-backed, seeded, hidden, and Sandbox local-only cases.
- Current route-level fallback source counts: 204 keep, 171 local-only, 65 replace, 44 remove, and 18 GA blockers.
- Verified `bun test services/project-management/platform-ops/scripts/quality/full-ga-fallback-inventory.test.ts`.
- Added `scripts/quality/full-ga-backend-controller-list.mjs` to derive Micronaut `/backend/*` read/write ownership from App Shell and Chat Gateway controllers.
- Added tests proving all 389 backend controller routes have owners, contract boundaries, read/write classification, product-domain ownership, CRM/Chat ownership, provider credential status, and Tech/Sandbox/dev local-only classification.
- Current backend controller source counts: 389 routes, including 131 read and 258 write methods.
- Verified `bun test services/project-management/platform-ops/scripts/quality/full-ga-backend-controller-list.test.ts`.
- Added `scripts/quality/full-ga-contract-test-matrix.mjs` to combine Next API, backend controller, and risky fallback inventories into required contract-test targets.
- Added tests proving all 725 matrix entries have owners, required test types, existing target paths, provider contract classification, replacement/gating classification, and owner/kind filtering.
- Current contract matrix counts: 56 Next API entries, 389 backend controller entries, and 280 fallback replacement/gating/local-only entries.
- Verified `bun test services/project-management/platform-ops/scripts/quality/full-ga-contract-test-matrix.test.ts`.
- Added `scripts/quality/full-ga-mobile-smoke-list.mjs` to derive mobile smoke candidates for App Shell, CRM, Finance, and Projects from the route readiness smoke source.
- Added tests proving the mobile list contains 100 page routes, preserves concrete and app-relative paths, scopes to the four mobile-required apps, and supports app filtering.
- Verified `bun test services/project-management/platform-ops/scripts/quality/full-ga-mobile-smoke-list.test.ts`.
- Added `scripts/quality/full-ga-source-fallback-audit.mjs` to classify production source files with seed, bridge, fixture, mock, or offline markers.
- Added tests proving all 283 matching source files have `keep`, `local-only`, `replace`, or `remove` decisions, seeded production bootstrap paths are replace-marked, guarded lab/offline runtimes are local-only, CRM non-GA mock markers are remove-marked, and filters work.
- Verified `bun test services/project-management/platform-ops/scripts/quality/full-ga-source-fallback-audit.test.ts`.
