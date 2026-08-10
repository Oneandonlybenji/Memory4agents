# Business Logic Review — app-shell-app (platform runtime)

Scope owner: platform runtime of `apps/app-shell-app` — `platform/`, `platform-ops/`, `contracts/`, `model-inventory/`.
Excludes `src/`, `shell_pages/`, `shell_components/`, `sandbox-apps/` (other agents). Read-only review.
Date: 2026-06-26.

## Scope & Coverage

Real source counts (excl. node_modules/.turbo/.next): platform 440, platform-ops 87, contracts 96, model-inventory 27.

`platform/` is a set of workspace sub-packages, not one flat tree. The logic-bearing core is concentrated in a small number of packages; the bulk of the file count is UI:

| Package | src files | Character | Coverage |
| --- | --- | --- | --- |
| platform/app-shell | 133 | **Core runtime**: events, manifest/registry, routes, offline policy, contracts glue, settings, tracking | Read-deep (every logic file) |
| platform/workspace-ui | 180 | Product React components fed by a **mock data layer** | Characterized via sub-agent + spot checks |
| platform/public-ui | 68 | Landing-page renderers, near-pure presentation | Characterized via sub-agent |
| platform/static-server | 28 | Backend fetch glue, lab-mode, current-user | Read key files (lib/api, backend-query, lab-mode, backendOrigin) |
| platform/control-plane-services | 8 | Identity/orgs/webhooks/workflows **in-memory mocks** | Read all |
| platform/realtime | 6 | Ably client wrapper + event envelope | Read all |
| platform/checkout-core | 4 | Headless checkout amount resolution | Read core |
| platform/contracts | 8 | Control-plane / route / feature-flag / tenant contracts | Read all logic files |
| platform/app-shell-sdk | 3 | Thin SDK barrel | Skimmed |
| platform-ops/scripts | 87 | CI/QA/db/enrichment ops scripts | Characterized via sub-agent + grep |
| model-inventory | 27 | Contract generator + heuristic schema reconciliation | Characterized via sub-agent |
| contracts/<domain> | 96 | Per-domain TS contract declarations | Sampled (platform/* read; others are type decls) |

**Honest coverage statement:** I read every logic-bearing file in app-shell core, control-plane-services, realtime, the platform contracts, static-server hot paths, and checkout-core directly. workspace-ui (180), public-ui (68), platform-ops (87) and model-inventory (27) were characterized via focused sub-agent sweeps plus my own grep confirmation of the specific findings cited below; I did not read all ~360 files in those four subtrees. `contracts/<domain>/*` outside `contracts/platform` are overwhelmingly type/interface declarations and generated JSON with no runtime logic — stated as such, not manufactured into findings.

## Business Logic Map

**App registry / hosting.** `platform/app-shell/src/manifest/subapps.ts` is the source of truth: it loads `subapps.json` into a typed `ShellSubAppManifest[]` (id, platformAppId, basePath, port, authPolicy, offlinePolicy, maturity, backendCapabilities). `SHELL_WORKSPACE_APP_MANIFEST` filters to non-public, shell-visible apps. `routes.ts` derives `SHELL_APPS`, route prefixes, proxy matchers (`SHELL_PROXY_MATCHERS`, `BACKEND_PROXY_MATCHERS`), and lookups (`getShellAppById`, `getShellAppByRoute`), plus maturity sort/recommendation logic. `INTERNAL_ONLY_SHELL_APP_IDS` and `PRIMARY_CUSTOMER_SHELL_APP_IDS` partition the catalog.

**Eventing.** `platform/app-shell/src/platform-events/runtime.ts` is the client-side platform-event bus. It validates against the shared catalog (`@wa-aas/content-tracking/event-catalog`: `isPlatformEventAppId`, `isPlatformEventAllowedForOrigin`, `validatePlatformEventMetadata`), sanitizes URLs/metadata for telemetry (sensitive-param redaction), gates persistence by operating mode (`shouldStorePlatformEventMetadata`), and POSTs to `/backend/platform-events` with CSRF header + `credentials:include`. `bootstrapPlatformEventStrategy` patches `history.pushState/replaceState` to emit `app.route.changed`. `catalog-drift.test.ts` enforces that app-local event constants (chat, creative) stay in lockstep with the central catalog — a real drift guard.

**Identity / permissions.** `platform/control-plane-services/src/identity.ts` `resolveIdentitySession` reads trusted headers (`x-wa-aas-user-id`, `x-wa-aas-user-name`, `x-wa-aas-permissions`) and falls back to a `local-operator` identity. Command/permission gating lives in `commands/shellCommandContract.ts` (`resolveShellCommandAvailability` disables commands when the required permission isn't in context, and downgrades mutating commands to read-only). Route auth is resolved in `offline/routePolicy.ts` (`resolveProtectedAppRoute` → live / re_auth_required / backend_unavailable), consumed by the excluded `src/app/proxy.ts`.

**Contracts / validation.** `contracts/platform/control-plane.ts` (`summarizeOverallStatus`, operator response envelopes), `route-contracts.ts` (path normalization, dynamic-route match/apply, `resolveRouteRedirect`, `getRouteContractIntegrityIssues`), `feature-flags.ts`, `tenant.ts` (`SYSTEM_ORGANIZATION_ID` sentinel kept in lockstep with a Flyway seed). Shell-side contracts: `commands/`, `integrations/`, `notifications/` provide ranking, scope matching, dedupe, and status→notification derivation. All have unit tests.

**Runtime config resolution.** `backendOrigin.ts` (origin normalization + proxy-mode resolution from env), `static-server/lib/api.ts` (`resolveBackendApiPath`, CSRF + offline-mutation blocking), `static-server/backend-query.ts` (typed react-query backend wrappers), `operating-mode/shared.ts` (release-control profiles: labs/production × alpha/beta → feature flags + SLA tiers), `bootstrap/subApp.ts` (sub-app lifecycle bootstrap → telemetry suppression in labs/testing), `lab-mode.ts` (lab-mode/seed-data request resolution + admin gate).

**Integrations.** Realtime via Ably (`platform/realtime` — dynamic import, auth-callback token fetch). Tracking providers (google/meta/posthog/dom/social) under `app-shell/src/tracking`. Checkout via `checkout-core` (server-clamped amounts). Control-plane services for orgs/webhooks/workflows.

**Ops & inventory.** `platform-ops/scripts` = CI/QA/db/enrichment tooling (boundary checks, schema-pack validation, Docker bootstrap, CRM enrichment planning). `model-inventory` = ts-morph contract generator with heuristic model↔table reconciliation and a CI freshness/drift gate.

## Findings

### High

**H1 — Control-plane "services" are in-memory mocks presented through production-grade contracts.**
`platform/control-plane-services/src/identity.ts:39-73`, `organizations.ts:24-83`, `webhooks.ts:25-93`, `workflows.ts:24-87`.
Each module hardcodes data (`local-operator`, `Local Workspace`, one webhook to `https://example.invalid`, one permanently-`failed` "Daily readiness" run whose `lastError` is literally `"Waiting on live backend integration."`) yet ships an elaborate `ControlPlaneServiceSummary` declaring readiness, observability dashboards, rate-limit/access/secret-handling policy files, and `contractVersion: "2026-05-21"`. `getIdentityRuntimeSnapshot`/`getWebhooksRuntimeSnapshot`/etc. surface these to the operator admin pages (consumers in excluded `shell_pages/`). Impact: the admin control plane reports healthy/degraded service state and "MVP" capabilities that have no backing runtime — an operator cannot distinguish mock from live. The status (`identity`/`organizations` = `healthy`) actively misrepresents that these resolve real data.

**H2 — Mutating control-plane functions mutate module-level arrays (non-persistent, not concurrency-safe).**
`webhooks.ts:99-141` (`registerWebhookDestination`, `deleteWebhookDestination`, `retryWebhookDelivery`, `updateWebhookRetryPolicy` mutating `let retryPolicy`), `workflows.ts:93-127` (`createWorkflowRun`, `retryWorkflowRun`, `registerWorkflowTrigger`). In a Next.js server runtime these arrays are per-process, reset on restart, and shared across all requests/tenants in a worker. Impact: operator "register/retry" actions appear to succeed but silently lose state on redeploy and have no tenant isolation. If presented as real admin mutations this is a correctness + multi-tenant-leak risk.

**H3 — `resolveIdentitySession` trusts inbound headers with a permissive fallback; permissions/featureFlags never populated.**
`platform/control-plane-services/src/identity.ts:30-37`. Subject/displayName/permissions come straight from `x-wa-aas-*` request headers; absence yields a named `local-operator` session, and `featureFlags` is hardcoded `{}` always. Two impacts: (a) **security-suspected** — if the edge proxy does not strip these headers from client-origin requests, a caller can spoof `x-wa-aas-permissions`; verification of inbound stripping lives in the excluded `src/app/proxy.ts` and must be confirmed. (b) **functional gap** — because `featureFlags` is never filled and `permissions` defaults to empty, any permission-gated shell command (`shellCommandContract.resolveShellCommandAvailability`) is disabled by default unless a gateway injects the header. Verified empty-default; security half is suspected pending proxy review.

**H4 — Hardcoded mock data layer in workspace-ui is presented as live app data.**
`platform/workspace-ui/src/lib/airtable.ts:4-261` (mock SocialPosts/PaidAds/LandingPages/EmailLists/Contacts), `lib/users.ts:15-64` (hardcoded users), `lib/taskSync.ts:302-345` (`sampleTasks`). Managers (`LandingPagesManager`, `PaidAdsManager`, `SocialPostsManager`, etc.) write through this mock layer, not a backend. The file's own comment (lines 263-264) says production flows "should call backend-owned APIs instead." `KpiDashboard.tsx:23` fabricates `tasksToday: Math.floor(Math.random()*5)+1` per render. Impact: these surfaces render fabricated data with no "demo/mock" signposting in the UI; create/update actions are no-ops against any real store. (Verified the airtable mock, users, and KpiDashboard random directly.)

### Medium

**M1 — `getRouteContractIntegrityIssues` validates only `legacyRedirects`, not `compatRedirects`.**
`contracts/platform/src/route-contracts.ts:134-158`. The integrity check resolves `legacyRedirects` targets against canonical paths but never iterates `compatRedirects` (also part of `AppRouteContract`). Impact: a compat redirect pointing at a non-canonical/dead path passes the integrity gate undetected, producing a redirect to a 404.

**M2 — Stubbed Ably API key in workspace-ui realtime context.**
`platform/workspace-ui/src/contexts/AblyContext.tsx:43` `const apiKey = 'YOUR_ABLY_API_KEY';`. The context self-disables when it sees the placeholder (`:45`), so realtime in this UI package is dead-by-construction. Note this is **separate from** the correct, injected-token Ably client in `platform/realtime/src/client.ts` (which uses an `authCallback`/token-request pattern and is fine). Impact: workspace-ui realtime never connects; also a footgun if someone hardcodes a real key here instead of using the token flow.

**M3 — `model-inventory` drift detection is heuristic name/column matching, not ground truth.**
`model-inventory/contract-generator/reconcile.ts:88-131` (0.5 field-match threshold; backed/drifted/unbacked classification excluding ubiquitous columns). This is correctly documented as a "review signal, not ground truth" in the package README and is well-tested, so it's not a defect — but consumers/gates that treat `backed` as authoritative could under- or over-report drift. Flagged so downstream readers don't over-trust the label.

### Low

**L1 — Empty-default operating mode and cohort lean permissive/optimistic.**
`operating-mode/shared.ts:175-206` defaults unresolved operating mode to `production` and cohort to `beta`; `bootstrap/subApp.ts:135-142` mirrors this. Safe-by-default for telemetry suppression (labs is opt-in), but means an unset/garbage cookie silently yields the production SLA profile. Low impact (profiles are advisory metadata here), noted for completeness.

**L2 — TODO landmine: lander analytics read-surface blocked on backend.**
`platform/public-ui/src/CreativeLanderAnalytics.tsx:25` — a per-project pixel-performance read surface is stubbed out, blocked because the backend endpoint aggregates by org/workspace only (no `landerId` grouping). Tracked, not yet built; the surface is absent rather than fake.

**L3 — `pm/index.ts` lists ~20 unbuilt component tabs as comment placeholders.**
`platform/workspace-ui/src/pm/index.ts:11-35` enumerates ResourcesTab/BudgetsTab/TimeLogsTab/etc. as "should be created" comments. Harmless (they're comments), but signals a half-built PM surface in this UI package.

### Non-findings (verified, not manufactured)

- `platform/realtime` client, `checkout-core` (server-clamped custom amounts, `:88-`), `static-server/lib/api.ts` CSRF + offline-mutation gating, `backendOrigin.ts` origin/protocol validation, and the `commands`/`integrations`/`notifications`/`route-contracts` contract logic are sound and unit-tested. No issues.
- `platform-ops/scripts`: enrichment "not implemented" providers (`shared/crm-enrichment-utils.mjs:24-86`) are properly feature-gated (validation forbids unimplemented providers at `launchStatus:"current"`), and the only hardcoded credentials are explicit local-dev DB passwords (`scripts/.../ports.mjs`). No production-secret leakage, no dead imports.
- `contracts/<domain>/*` outside `contracts/platform` are type/interface declarations — no runtime logic to review.

## Gaps & Risks

- **Cross-boundary (excluded but load-bearing):** `resolveProtectedAppRoute` (offline/routePolicy.ts) and `resolveIdentitySession` are consumed by `src/app/proxy.ts` (out of scope). Two things must be verified there: (a) inbound `x-wa-aas-*` header stripping (H3 security half), and (b) the `localDevelopmentAllowed`/`degradedAccessAllowed` flag in `resolveProtectedAppRoute:101-140` — if it can be true in production it bypasses the session gate. Recommend the shell-core agent confirm.
- **Mock-vs-real ambiguity is the dominant theme.** The control plane (H1/H2) and workspace-ui data layer (H4) both wear production-grade contracts/labels over hardcoded data. The platform's own `ShellAppStatus` ("live"/"seeded"/"mock") vocabulary exists precisely to signal this, yet the control-plane service summaries report `healthy` and the workspace-ui surfaces carry no in-UI mock signpost. Highest-leverage fix: make mock-backed surfaces self-declare, or gate them to labs mode.
- **Dependency on external catalog:** the event bus's safety rests entirely on `@wa-aas/content-tracking/event-catalog` (out of scope). The `catalog-drift.test.ts` guard only covers chat + creative app events — other apps' event constants are not drift-checked here.

## Summary

The app-shell platform runtime splits cleanly into a small, genuinely solid core (eventing with telemetry redaction + catalog validation, the sub-app manifest/route registry, offline route policy, CSRF/backend-fetch glue, checkout amount clamping, and well-tested command/integration/notification/route contracts) and a much larger periphery (workspace-ui, public-ui) that is presentational and, critically, fed by hardcoded mock data dressed as live data. The recurring risk is not broken logic but **mock-presented-as-real**: the operator control plane and the workspace UI both ship production-grade contracts, status labels, and observability metadata over in-memory/hardcoded backings, with no signpost distinguishing them from live services. Identity resolution additionally trusts inbound headers and never populates permissions/feature flags, leaving permission-gated commands off-by-default and a spoofing question to settle in the (excluded) proxy.

Top 3 findings:
1. **H1 (High)** — `platform/control-plane-services/src/{identity,organizations,webhooks,workflows}.ts` expose hardcoded in-memory data through production-grade `ControlPlaneServiceSummary` contracts (`identity.ts:39`, `workflows.ts:30` "Waiting on live backend integration"), misrepresenting mock state as healthy services on the operator admin plane.
2. **H3 (High)** — `identity.ts:30-37` trusts `x-wa-aas-*` headers with a permissive `local-operator` fallback and always-empty `permissions`/`featureFlags`; permission-gated commands are off-by-default and inbound header-stripping must be verified in the excluded proxy.
3. **H4 (High)** — `platform/workspace-ui/src/lib/airtable.ts:4-261` (+ `users.ts`, `KpiDashboard.tsx:23` `Math.random`) render fabricated data through write-through mock managers with no in-UI mock signposting.
