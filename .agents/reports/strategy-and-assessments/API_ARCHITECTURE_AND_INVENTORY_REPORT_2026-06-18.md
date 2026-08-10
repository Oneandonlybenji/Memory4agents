# WA-AAS API Architecture and Inventory Report

> Date: 2026-06-18
> Scope: repo-wide source scan of API controllers, Next route handlers, frontend API clients, contract packages, integration env surfaces, and existing API inventory tooling.
> Runtime proof: not run. This report is source-derived; it does not prove live auth, tenancy, provider webhook signatures, or database behavior.

## Executive Summary

WA-AAS is backend-first. The canonical product API surface is the Kotlin/Micronaut `/backend/**` tree, with most route ownership concentrated in `services/App-Shell/app-shell` and `services/chat/chat-gateway`. Next.js `app/api/**` routes are mostly facades: auth handoff, admin/control-plane helpers, checkout proxying, chat-plugin hosting, and same-origin backend proxies for subapps.

The strongest API discipline is in the shared TypeScript contracts under `apps/app-shell-app/contracts/**` and in the existing Full GA inventory scripts under `apps/app-shell-app/platform-ops/scripts/quality/`. Creative and Finance have the most complete route-contract matrices; Product, Legal, and Customer Success have smaller contracts; Projects and Game expose endpoint constants but not the same full route-contract coverage.

The integration posture is also backend-mediated. Provider credentials and webhook URLs are centralized in `launch/env/registry.mjs`, and provider-facing controllers live mostly under `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/**`. Frontend code generally calls backend routes through `fetchBackendData` / `fetchBackendApi`, which preserves same-origin cookies and CSRF behavior instead of putting secrets in browsers.

The main problem is drift in the inventory/documentation layer. `apps/backend-sitemap.md` is effectively absent/uninitialized, while `check-backend-sitemap.mjs --json` found 572 implemented routes missing from the sitemap. The default `full-ga-api-ownership-list.mjs --json` currently fails because it expects `apps/sandbox/src/app/api`, which does not exist in this checkout. The Full GA backend inventory is useful but only scans the two primary roots, so smaller services such as Game, Tech, Product, Legal, and Customer Success are outside that canonical count.

## Inventory Snapshot

| Surface | Source-derived count | Notes |
| --- | ---: | --- |
| Service-side `/backend/**` controller files | 95 | `rg -l '@Controller\("/backend' services ...` across Kotlin services, excluding tests/build output. |
| Service-side HTTP method annotations | 647 | Parsed from all matching service controllers: `Get=214`, `Post=321`, `Put=62`, `Patch=2`, `Delete=48`. |
| Full GA backend inventory entries | 573 | `full-ga-backend-controller-list.mjs --json`; scans `services/App-Shell/app-shell` and `services/chat/chat-gateway`. |
| Next route files under `apps/**/src/app/**/route*` | 85 | Source files excluding `.next`, `node_modules`, `dist`, and `build`. |
| Scoped Full GA Next API inventory entries | 70 | `full-ga-api-ownership-list.mjs --app app-shell-app,chat,tech --json`. The unscoped command fails on a stale sandbox path. |
| Rich typed API route contracts | 101 | Creative 56, Finance 36, Product 4, Legal 3, Customer Success 2. |
| Integration env keys | 93 | `INTEGRATION_*` keys in `launch/env/registry.mjs`. |

Controller concentration by service:

| Service root | Controller files |
| --- | ---: |
| `services/chat/chat-gateway` | 52 |
| `services/App-Shell/app-shell` | 34 |
| `services/tech/tech-service` | 3 |
| `services/game/game-service` | 3 |
| `services/product/product-service` | 1 |
| `services/legal/legal-service` | 1 |
| `services/customer-success/customer-success-service` | 1 |

Full GA backend ownership summary:

| Dimension | Count summary |
| --- | --- |
| Access | write 389, read 184 |
| Implementation service | chat-app 410, app-shell-service 163 |
| Top owners | crm-tool 161, chat-app 114, app-shell-service 65, creative-app 65, project-management 47, identity 37, finance-app 36 |
| Production status | contract-owned 463, credential-required 71, needs-review 34, local-only 3, internal-only 2 |
| Missing owner path entries | 84 |

Scoped Next API ownership summary:

| Dimension | Count summary |
| --- | --- |
| Access | write 28, read 26, read-write 16 |
| App roots | app-shell-app 59, tech 9, chat 2 |
| Top owners | chat-app 21, app-shell-service 16, app-shell-app 10, tech 9, webhooks 4, workflows 3 |
| Production status | contract-owned 45, internal-mock 8, credential-required 6, needs-review 5, admin-local 4, admin-aggregate 1, internal-credentialed 1 |
| Missing owner path entries | 9 |

## What We Are Doing With APIs

### 1. Backend product APIs live under `/backend/**`

The backend route tree is the real product API boundary. `AppDomainApiService.kt` describes product domains and advertised mounts such as `/backend/chat`, `/backend/crm`, `/backend/customer-success`, `/backend/projects`, `/backend/finance`, `/backend/creative`, `/backend/product`, `/backend/legal`, `/backend/tech`, `/backend/domain-management`, and `/backend/sandbox`.

The App Shell backend owns platform and shell-service APIs: auth/session/profile, team and company settings, organization billing/admin, assets/artifacts, finance, front-end public/preview surfaces, tracking, memory, scheduled jobs, service runs, events, and integration health.

The chat gateway owns the larger operational app API set: chat runtime, attachments, notifications, tools, CRM read/write/documents/webhooks, projects, creative, orders/checkout, email, telephony, and most external provider controllers.

The smaller service modules establish or mirror narrow domain mounts: `game-service` under `/backend/game`, `tech-service` under `/backend/tech`, `product-service` under `/backend/product`, `legal-service` under `/backend/legal`, and `customer-success-service` under `/backend/customer-success`.

### 2. Next APIs are mostly facades, proxies, or admin APIs

`apps/app-shell-app/src/app/api/**` contains admin Cloudflare routes, admin service panels, auth routes, checkout provider proxies, chat-plugin endpoints for OpenAI/Claude/Gemini, registry/session helpers, and CSP reporting.

`apps/chat-app/src/app/api/backend/[...backendPath]/route.next.ts` is a same-origin chat backend facade. Its route policy explicitly allowlists methods and backend paths before proxying. The code comments state that the facade enforces method, allowlist, and CSRF, while authentication and authorization remain backend responsibilities.

`apps/tech-app/src/app/api/backend-proxy/[...path]/route.next.ts` and `apps/game-app/src/app/api/backend-proxy/[...path]/route.next.ts` provide subapp backend proxy patterns. The shared static-server helper maps browser `/backend/**` calls through `window.__WA_AAS_BACKEND_API_BASE_PATH__` when a subapp needs a base-path proxy.

### 3. Frontend API clients mostly use shared helpers and contract constants

The frontend pattern is to call `/backend/**` through `fetchBackendData` or `fetchBackendApi`, not raw provider URLs. That gives the app shared cookie handling, default JSON accept headers, CSRF headers on unsafe methods, and offline-mutation blocking.

Strong examples:

- Finance: `apps/finance-app/src/features/finance/api.ts` uses `FINANCE_API_ENDPOINTS`.
- Creative: `apps/creative-app/src/app/data/creative-runtime/write-api.ts` uses `CREATIVE_API_ENDPOINTS`.
- CRM: CRM feature APIs use `fetchBackendData` across records, webhooks, outreach, Twilio, Infobip, documents, service integrations, and research.
- App Shell settings: team, preferences, integrations, company, billing, and account APIs call App Shell backend routes through the shared helper.
- Game/controller: `controllerGameApi.ts` calls `/backend/session/check` and `/backend/game/**` via shared backend query helpers.

### 4. Contracts are present but uneven by domain

The contract packages are the best API source of truth for several domains:

| Domain | Contract status |
| --- | --- |
| Creative | Strong. 56 route contracts across read/write/disabled routes with route templates and auth policies. |
| Finance | Strong. 36 route contracts across read/write/ingestion/production/preview/alert route groups. |
| Product | Small but explicit. 4 route contracts. |
| Legal | Small but explicit. 3 route contracts. |
| Customer Success | Small read-only route contract set. 2 route contracts. |
| Projects | Endpoint constants and required source metadata, but not a full route-contract array like Creative/Finance. |
| Game | Rich TypeScript model contracts and endpoint constants, but not the same API route-contract matrix. |
| CRM | Endpoint constants for overview/review/documents, but the implemented CRM route surface is much larger than the exposed contract layer. |
| Chat | Chat contracts focus on events/data/tool-runs plus tests for chat route patterns; the chat facade allowlist is the strongest route gate. |

### 5. Provider integrations are backend-centered

The repo has a broad integration surface: Ably, Mailgun, Twilio, Bland AI, WhatsApp, Google Ads, Meta Ads, TikTok Ads, YouTube, iMessage, Telegram, Square, Authorize.Net, Paddle, Sezzle, LinkedIn, X, OpenAI, Claude, Gemini, Airtable, Infobip, Slack, Discord, Teams, Messenger, Whop, and Google Calendar.

The important pattern is that provider credentials and webhooks are modeled as backend/runtime concerns:

- `launch/env/registry.mjs` carries 93 `INTEGRATION_*` keys and environment-specific webhook URL examples.
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/**` contains most provider controllers.
- Payment checkout routes in Next proxy to backend checkout APIs rather than exposing provider credentials to the browser.
- CRM and Chat frontend flows call backend routes such as `/backend/twilio/**`, `/backend/infobip/**`, `/backend/google-calendar/**`, `/backend/chat/settings/**`, and `/backend/integrations/health`.

## Gaps and Risks

1. The backend sitemap is not serving as a source of truth.

   `check-backend-sitemap.mjs` is wired as `quality:endpoints`, but `apps/backend-sitemap.md` is not populated in this checkout. The JSON check reported 572 implemented routes and 0 documented routes. That means a new engineer cannot trust the sitemap lane today.

2. The default Next API ownership inventory is stale.

   `full-ga-api-ownership-list.mjs --json` fails because it tries to scan `apps/sandbox/src/app/api`. The scoped run for `app-shell-app,chat,tech` works and produced 70 entries, but the default command should either skip missing roots or update the sandbox root.

3. Full GA inventory does not cover the whole backend repo.

   `full-ga-backend-controller-list.mjs` intentionally scans only `services/App-Shell/app-shell` and `services/chat/chat-gateway`. It misses controller files in `services/game/game-service`, `services/tech/tech-service`, `services/product/product-service`, `services/legal/legal-service`, and `services/customer-success/customer-success-service`.

4. Owner metadata has stale paths.

   The Full GA backend inventory reported 84 entries with missing owner paths. The scoped Next API inventory reported 9. This does not mean the routes are broken, but it means owner metadata still points at some old or aspirational service boundaries.

5. Contract coverage is uneven.

   Creative and Finance are in good shape. CRM, Projects, Game, Tech, Chat, and platform/admin surfaces need the same level of explicit route-contract matrices if the repo wants a uniform API governance story.

6. Some sensitive/admin Next API routes default to `needs-review`.

   The scoped Next inventory includes 5 `needs-review` entries, especially around admin Cloudflare route management. These should have explicit owners, auth expectations, and contract tests before being treated as production-ready.

7. This audit did not prove live behavior.

   Source scans can tell us routes exist and where ownership metadata points. They do not prove session enforcement, tenant isolation, provider webhook signatures, CSRF behavior in production, or database write correctness. Those need runtime probes.

## Recommended Next Work

1. Generate and commit the backend sitemap, or retire the sitemap check.

   Run `check-backend-sitemap.mjs --write` after deciding whether the sitemap should include all service controllers or only Full GA roots. Then wire `quality:endpoints --fail-on-drift` only after the generated file is present.

2. Fix the default Next API ownership script.

   Update `API_ROUTE_ROOTS` to point at the current sandbox route root, or make missing route roots non-fatal with a visible warning.

3. Extend the backend controller inventory to all service roots.

   The Full GA backend script should either be renamed to make the scope obvious or gain an `--all-services` mode that includes Game, Tech, Product, Legal, and Customer Success.

4. Repair owner path drift.

   Update owner rules to the current canonical locations, especially old service paths that no longer match the repo. Treat `missingOwnerPaths.length > 0` as a CI warning first, then as a failure once cleaned.

5. Promote route contracts for under-covered domains.

   Add route-contract arrays for CRM, Projects, Game, Chat, Tech, and platform/admin surfaces. Reuse the Creative/Finance pattern: endpoint constants, route templates, method, auth policy, data policy, telemetry events, and production state.

6. Add runtime API proof suites by class of route.

   Suggested proof classes: authenticated read route, authenticated write route, public/auth route, provider webhook route with bad and valid signature/token, same-origin Next facade route, and subapp backend-proxy route. Keep local proof separate from staging/live proof.

7. Keep external provider APIs server-side.

   The current architecture is directionally right: provider keys in env/runtime, webhooks pointed at `/backend/**`, frontends calling backend helpers. Preserve that rule as new integrations are added.

## Evidence Commands

These commands were run from repo root on 2026-06-18:

```bash
rg -l '@Controller\("/backend' services -g '*.kt' -g '!**/src/test/**' -g '!**/build/**' -g '!**/.gradle/**' | wc -l
rg -l '@Controller\("/backend' services -g '*.kt' -g '!**/src/test/**' -g '!**/build/**' -g '!**/.gradle/**' | awk -F/ '{print $1"/"$2"/"$3}' | sort | uniq -c | sort -nr
bun --no-install -e '<all-service controller/method parser>'
bun --no-install apps/app-shell-app/platform-ops/scripts/quality/full-ga-backend-controller-list.mjs --json
bun --no-install apps/app-shell-app/platform-ops/scripts/quality/full-ga-api-ownership-list.mjs --app app-shell-app,chat,tech --json
bun --no-install apps/app-shell-app/platform-ops/scripts/quality/check-backend-sitemap.mjs --json
rg --files apps -g 'route.ts' -g 'route.next.ts' -g '!**/.next/**' -g '!**/node_modules/**' -g '!**/dist/**' -g '!**/build/**' | rg '/src/app/.*/route(\.next)?\.ts$' | wc -l
bun --no-install -e '<contract route-count importer>'
bun --no-install -e '<launch/env/registry.mjs INTEGRATION_* counter>'
```

Key source files and directories inspected:

- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/**`
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/**`
- `services/game/game-service/src/main/kotlin/chat/gateway/game/**`
- `services/tech/tech-service/src/main/kotlin/chat/gateway/tech/**`
- `services/product/product-service/src/main/kotlin/chat/gateway/product/**`
- `services/legal/legal-service/src/main/kotlin/chat/gateway/legal/**`
- `services/customer-success/customer-success-service/src/main/kotlin/chat/gateway/customersuccess/**`
- `apps/app-shell-app/src/app/api/**`
- `apps/chat-app/src/app/api/**`
- `apps/tech-app/src/app/api/**`
- `apps/app-shell-app/contracts/**`
- `apps/app-shell-app/platform/static-server/src/lib/api.ts`
- `apps/app-shell-app/platform/static-server/src/server.ts`
- `apps/chat-app/src/app/api/backend/route-policy.ts`
- `apps/chat-app/src/app/api/backend/proxy.ts`
- `launch/env/registry.mjs`
- `apps/app-shell-app/platform-ops/scripts/quality/*api*`
- `apps/app-shell-app/platform-ops/scripts/quality/check-backend-sitemap.mjs`
