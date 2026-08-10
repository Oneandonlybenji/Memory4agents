# App Shell Next Working Checklist

Goal: make `apps/app-shell-next/src/app` the working production shell for auth, onboarding, app registry, workspace routing, billing entry, entitlement enforcement, shared UI standards, and shell-proxied app access.

## Inputs

- `apps/app-shell-next/src/app/package.json`
- `design_system/base/checklists/runtime-source/apps/app-shell-next.md`
- `design_system/base/checklists/app-tokenization/apps/app-shell-next.md`
- `tool/landing-page-design-system-inventory/checklists/app-pages/apps/app-shell-next.md`
- `apps/app-shell-next/platform-ops/scripts/*`
- `apps/app-shell-next/src/app/route-contract.ts`
- `apps/app-shell-next/src/app/proxy.ts`
- `libraries/platform/public-ui/src/routes.ts`

## P0 Working Baseline

- [ ] Confirm `bun run --cwd apps/app-shell-next/src/app lint` passes.
- [x] Confirm `bun run --cwd apps/app-shell-next/src/app check-types` passes.
- [x] Confirm `bun run --cwd apps/app-shell-next/src/app test` passes.
- [x] Confirm `bun run --cwd apps/app-shell-next/src/app build` passes.
- [x] Confirm `bun run shell:healthcheck` passes against the intended local stack.
- [ ] Confirm `bun run test:e2e:app-shell` passes against the intended integrated surface.
  This Playwright suite covers both App Shell routes and canonical public frontend routes rewritten through the shell proxy, so it requires either the full local `front-end` + `app-shell-next` stack or a deployed base URL where the shell can reach the public frontend app.

## P0 Shell Ownership

- [ ] Keep App Shell as the only owner of authentication, session cookies, email verification, MFA state, onboarding gates, billing entry, checkout success routing, entitlement claims, and app registry navigation.
- [ ] Confirm downstream apps do not implement parallel login, checkout, billing portal, subscription state, or entitlement systems.
- [ ] Confirm the shell is the canonical entry path for `/launchpad`, `/workspace`, `/profile`, `/team`, `/tools`, `/onboarding`, and auth-related flows.
- [ ] Confirm cross-app navigation and app access gating are resolved in the shell only.

## Route And API Integrity

- [x] Review active page routes under `apps/app-shell-next/src/app` and confirm they belong in the shell.
- [x] Review mounted shell API routes under `apps/app-shell-next/src/app/api` and document ownership, auth requirements, and read/write behavior.
- [ ] Run the Full GA ownership helpers and confirm shell route, API, and fallback ownership are accurate.
- [x] Confirm canonical public routes remain owned by `front-end` and are only proxy-rewritten through App Shell.
- [ ] Confirm pricing, checkout entry, order lookup, and checkout success routing use App Shell code paths under `src/lib/products.ts`, `src/lib/orders.ts`, and `src/app/api/*/checkout/route.ts`.

### API Inventory Snapshot

- Mounted API handlers currently built under `apps/app-shell-next/.next/server/app/api`: `35`.
- Public read endpoints:
  - `/api/app-route-state` is owned by `app-shell-sdk` and returns route-state flags from cookies/referer only.
  - `/api/identity/session` is owned by `identity` and returns header-derived session state with `Cache-Control: no-store`.
  - `/api/{openai,claude,gemini}/chat-plugin/manifest`, `/api/openai/chat-plugin/openapi`, and tool-catalog `GET` endpoints are public metadata/catalog routes.
- Public write endpoints:
  - `/api/auth/*` mounted routes are POST-only, CSRF/browser-mutation-protected, and proxy to `services/App-Shell/app-shell` with supporting `identity` ownership.
  - `/api/{authorizenet,paddle,sezzle,square,whop}/checkout` are POST-only checkout proxies to `services/App-Shell/app-shell` and remain credential-required.
  - `/api/csp-report` is POST-only and owned by the security platform boundary.
- Session-required endpoints:
  - `/api/registry` requires workspace access context and returns `401`/`403` when the user is unauthenticated or onboarding-gated.
  - `/api/openai/chat-plugin/bootstrap`, chats, chat state/message mutations, and integration runtime/credential routes proxy through `proxyChatBackendRequest`, which returns `401` when no session cookie is present.
- Cleanup risk:
  - The built output does not include the legacy `apps/app-shell-next/src/app/api/admin/*_route.ts` files. They are not mounted Next route handlers in the current App Router build, so the admin API contract in `src/app/route-contract.ts` is ahead of the live API surface.

## Design System And Page Audit

- [x] Clear design-token raw-value debt tracked by `bun run quality:design-tokens`.
- [ ] Complete the outstanding page audit from `tool/landing-page-design-system-inventory/checklists/app-pages/apps/app-shell-next.md`.
- [ ] Resolve the remaining Biome lint backlog, especially `noNonNullAssertion`, a11y button types, `!important`, array-index keys, and ARIA misuse.
- [ ] Smoke-test `apps/app-shell-next/68. Controller` in a browser, not just build output.

## Runtime And Operations

- [ ] Confirm CI restores Bun, Turbo, and Next cache paths needed by `app-shell-next`.
- [ ] Confirm `quality:shell` passes once repo-level boundary drift is corrected.
- [ ] Confirm local dev guidance clearly distinguishes standalone shell runtime from the integrated shell + public frontend surface.

## Verification Snapshot

- `2026-06-02`: `bun run --cwd apps/app-shell-next/src/app check-types` passed after fixing broken relative imports in `src/app/components/controller/docs/standalone/app/page.tsx` and `layout.tsx`.
- `2026-06-02`: `timeout 120 bun run --cwd apps/app-shell-next/src/app build` passed after switching `src/style/index.css` to package-export CSS imports and fixing the standalone controller docs paths.
- `2026-06-02`: `timeout 90 bun run --cwd apps/app-shell-next/src/app test` passed after fixing the hanging directory walk in `src/app/shellTokenUsage.test.ts`, aligning the route contract with the exposed standalone controller docs route, and adding missing backend provider-catalog ids for `facebook` and `instagram`.
- `2026-06-02`: `bun run shell:healthcheck` passed against a live local `bun run --cwd apps/app-shell-next/src/app start` server once the process was started outside the sandbox. The sandbox itself cannot bind `127.0.0.1:3010`, so local runtime gates that require listening sockets need an unsandboxed run here.
- `2026-06-02`: active app routes verified from `src/app`: `/`, `/launchpad`, `/onboarding`, `/profile`, `/team`, `/tools`, `/tools/front-end`, `/tools/front-end/imports`, `/tools/front-end/previews/[id]`, `/tools/front-end/templates`, `/tools/workflow-builder`, `/workspace`, `/workspace/[appId]`, plus shell API and `robots.txt` routes.
- `2026-06-02`: `bun run --cwd apps/app-shell-next/src/app lint` still fails on existing Biome findings. `bun run --cwd apps/app-shell-next/src/app lint:fix` applied safe fixes to 48 files, but `lint` still reports 170 errors and 62 warnings.
- `2026-06-02`: `bun run quality:shell` currently fails on existing repo-level boundary drift outside this app package, including direct `app-shell-next` source references from other apps and cached files.
- `2026-06-02`: `bun run quality:design-tokens` passed after updating `apps/app-shell-next/model-inventory/src/audit-design-tokenization.ts` to the current repo layout and clearing the remaining concrete debt files.
- `2026-06-02`: `env WA_AAS_E2E_BASE_URL=http://127.0.0.1:3010 node_modules/.bin/playwright test -c scripts/testing/playwright.app-shell.config.ts` still fails when pointed at standalone App Shell only. The concrete failures are:
  - unauthenticated launchpad coverage redirects to `/login?returnTo=%2Flaunchpad`, but the standalone shell runtime does not own `/login`; the proxy expects the public `front-end` app to render that canonical auth page.
  - public screenshot coverage gets `404` on `/about`, `/pricing`, `/privacy`, `/cookies`, `/terms`, `/security`, `/contact`, and `/help` when run against standalone App Shell without the public frontend surface.
  - `src/app/proxy.ts` is behaving as designed here: canonical public routes are rewritten to the separate `front-end` app via `isPublicFrontEndCanonicalPath`, so the corrective action is to run the integrated stack or provide a deployed base URL, not to duplicate those routes inside App Shell.
- `2026-06-02`: `bun apps/app-shell-next/platform-ops/scripts/quality/full-ga-api-ownership-list.mjs --app app-shell-next --json` now reports `35` mounted App Shell API handlers after updating the inventory script to scan `route.ts` handlers. That inventory classifies mounted auth routes as `app-shell-service` + `identity`, checkout routes as `app-shell-service` credential-required proxies, `/api/registry` as `app-registry-platform`, `/api/app-route-state` as `app-shell-sdk`, and mounted chat-plugin routes as `chat-app`-owned proxies. The legacy `src/app/api/admin/*_route.ts` files do not appear in the built `.next/server/app/api` output and therefore remain a live-surface mismatch to resolve.
