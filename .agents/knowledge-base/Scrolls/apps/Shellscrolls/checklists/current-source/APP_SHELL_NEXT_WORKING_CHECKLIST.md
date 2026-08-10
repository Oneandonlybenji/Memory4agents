# App Shell Next Working Checklist

Last reviewed: 2026-06-06

Path reconciliation (2026-08-03, path-reconciliation lane): this whole document was captured against the pre-rename path `apps/app-shell-next`, since renamed to `apps/app-shell-app` (`apps/app-shell-next` does not exist today — `ls apps/` shows only `apps/app-shell-app`). The `Goal` and `## Inputs` paths below are re-pointed to the current, verified-existing location because they describe present-tense scope. Every dated `[x]` evidence row and the `## Verification Snapshot` log below are left as dated historical evidence of commands run 2026-06-02/2026-06-06 against the old path — not re-run in this pass, not relabeled as current proof. Open `[ ]` rows are annotated individually where they cite a path.

Goal: make `apps/app-shell-app/src/app` the working production shell for auth, onboarding, app registry, workspace routing, billing entry, entitlement enforcement, shared UI standards, and shell-proxied app access.

Current status: local v0.1 App Shell static data gate and focused route-map evidence are green for the approved first-user app set, Chat plus Projects. Projects summary now exposes `source:"postgres-projects"` in refreshed local backend/shell probes, but the authenticated runtime data gate remains open because the current compose backend exits at Flyway startup on migration `116` checksum mismatch. Production/provider/manual proof remains open and must not be inferred from local gates.

## Inputs

- `apps/app-shell-app/src/app/package.json`
- `design_system/checklists/runtime-source/apps/app-shell-app.md` (path also lost a `base/` segment and gained the rename; verified current path, was `design_system/base/checklists/runtime-source/apps/app-shell-next.md`)
- `design_system/checklists/app-tokenization/apps/app-shell-app.md` (same `base/`-drop + rename; was `design_system/base/checklists/app-tokenization/apps/app-shell-next.md`)
- `tool/landing-page-design-system-inventory/checklists/app-pages/apps/app-shell-next.md` (real current filename — this one genuinely was not renamed; do not "fix")
- `apps/app-shell-app/platform-ops/scripts/*`
- `apps/app-shell-app/src/app/route-contract.ts`
- `apps/app-shell-app/src/app/proxy.ts`
- `libraries/platform/public-ui/src/routes.ts`

## P0 Working Baseline

- [x] Confirm the current scoped App Shell lint gate passes.
  Current evidence 2026-06-06: `bun run --cwd apps/app-shell-next/src/app lint --max-diagnostics=120` exits `0`; the unqualified lint backlog still has findings and remains cleanup work.
- [x] Confirm `bun run --cwd apps/app-shell-next/src/app check-types` passes.
- [x] Confirm `bun run --cwd apps/app-shell-next/src/app test` passes.
- [x] Confirm `bun run --cwd apps/app-shell-next/src/app build` passes.
- [x] Confirm `bun run shell:healthcheck` passes against the intended local stack.
- [x] Confirm focused `bun run test:e2e:app-shell` route-map proof passes against the local integrated v0.1 surface.
  Current evidence 2026-06-06: `WA_AAS_E2E_NO_WEBSERVER=1 bun run test:e2e:app-shell --project=desktop-chrome --grep 'walks the integrated v0.1 shell route map with backend-backed data' --max-failures=1` passed through the root script surface. Full unfiltered public/deployed-route proof remains release confidence work, not evidence to infer production signoff.

## P0 Shell Ownership

- [ ] Keep App Shell as the only owner of authentication, session cookies, email verification, MFA state, onboarding gates, billing entry, checkout success routing, entitlement claims, and app registry navigation.
- [ ] Confirm downstream apps do not implement parallel login, checkout, billing portal, subscription state, or entitlement systems.
- [ ] Confirm the shell is the canonical entry path for `/launchpad`, `/workspace`, `/profile`, `/team`, `/tools`, `/onboarding`, and auth-related flows.
- [ ] Confirm cross-app navigation and app access gating are resolved in the shell only.

## Route And API Integrity

- [x] Review active page routes under `apps/app-shell-next/src/app` and confirm they belong in the shell.
- [x] Review mounted shell API routes under `apps/app-shell-next/src/app/api` and document ownership, auth requirements, and read/write behavior.
- [x] Run the Full GA ownership helpers and confirm shell route, API, and fallback ownership are accurate.
- [x] Confirm canonical public routes remain owned by `front-end` and are only proxy-rewritten through App Shell.
- [ ] Confirm pricing, checkout entry, order lookup, and checkout success routing use App Shell code paths under `src/lib/products.ts`, `src/lib/orders.ts`, and `src/app/api/*/checkout/route.ts`.
  Current v0.1 status: intentionally out of scope. The canonical public `cart`, `checkout`, and `checkout/success` routes are owned by `front-end`, but the live public implementation in `apps/front-end/src/app/_components/CheckoutPages.tsx` now hides self-serve checkout and routes users to account setup for account confirmation plus admin-granted workspace activation. Keep this unchecked until provider-backed checkout is reintroduced and proven through App Shell-owned product/order/provider routes.

### API Inventory Snapshot

- Mounted API ownership entries reported by `full-ga-api-ownership-list.mjs --app app-shell-next --json`: `56`.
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
- Admin route reconciliation:
  - Legacy admin handlers are now mounted as real App Router endpoints under `src/app/api/admin/**/route.ts`; the build output emits them under `.next/server/app/api/admin/**/route.js`.
  - Full GA fallback/API ownership inventory now reports `20` admin API entries. The helper exits successfully; `9` supporting service owner-path entries still point at service stubs that need separate ownership cleanup and are not treated as route mount mismatches.

## Design System And Page Audit

- [x] Clear design-token raw-value debt tracked by `bun run quality:design-tokens`.
- [ ] Complete the outstanding page audit from `tool/landing-page-design-system-inventory/checklists/app-pages/apps/app-shell-next.md`.
- [ ] Resolve the remaining Biome lint backlog, especially `noNonNullAssertion`, a11y button types, `!important`, array-index keys, and ARIA misuse.
- [ ] Smoke-test `apps/app-shell-next/68. Controller` in a browser, not just build output.
  Path reconciliation (2026-08-03, path-reconciliation lane): the literal `68. Controller` directory does not exist under `apps/app-shell-app` (verified — nothing under `apps/app-shell-app` starts with `68`). That content now lives at `apps/app-shell-app/src/app/components/controller/` and `apps/app-shell-app/src/app/components/ControllerApp.tsx` (both verified present on disk). The smoke-test itself remains genuinely open — not run in this pass.

## Runtime And Operations

- [x] Confirm CI restores Bun, Turbo, and Next cache paths needed by `app-shell-next`.
- [x] Confirm `quality:shell` passes once repo-level boundary drift is corrected.
- [x] Confirm local dev guidance clearly distinguishes standalone shell runtime from the integrated shell + public frontend surface.

## Verification Snapshot

- `2026-06-02`: `bun run --cwd apps/app-shell-next/src/app check-types` passed after fixing broken relative imports in `src/app/components/controller/docs/standalone/app/page.tsx` and `layout.tsx`.
- `2026-06-02`: `timeout 120 bun run --cwd apps/app-shell-next/src/app build` passed after switching `src/style/index.css` to package-export CSS imports and fixing the standalone controller docs paths.
- `2026-06-02`: `timeout 90 bun run --cwd apps/app-shell-next/src/app test` passed after fixing the hanging directory walk in `src/app/shellTokenUsage.test.ts`, aligning the route contract with the exposed standalone controller docs route, and adding missing backend provider-catalog ids for `facebook` and `instagram`.
- `2026-06-02`: `bun run shell:healthcheck` passed against a live local `bun run --cwd apps/app-shell-next/src/app start` server once the process was started outside the sandbox. The sandbox itself cannot bind `127.0.0.1:3010`, so local runtime gates that require listening sockets need an unsandboxed run here.
- `2026-06-02`: active app routes verified from `src/app`: `/`, `/launchpad`, `/onboarding`, `/profile`, `/team`, `/tools`, `/tools/front-end`, `/tools/front-end/imports`, `/tools/front-end/previews/[id]`, `/tools/front-end/templates`, `/tools/workflow-builder`, `/workspace`, `/workspace/[appId]`, plus shell API and `robots.txt` routes.
- `2026-06-02`: the old `bun run --cwd apps/app-shell-next/src/app lint` failure with 170 errors and 62 warnings is superseded by the current `2026-06-06` passing lint run below.
- `2026-06-02`: `quality:shell` passes end-to-end after boundary, cross-app, manifest, CSS ownership, and route-generation guard fixes.
- `2026-06-02`: `bun run quality:design-tokens` passed after updating `apps/app-shell-next/model-inventory/src/audit-design-tokenization.ts` to the current repo layout and clearing the remaining concrete debt files.
- `2026-06-02`: `env WA_AAS_E2E_BASE_URL=http://127.0.0.1:3010 node_modules/.bin/playwright test -c scripts/testing/playwright.app-shell.config.ts` still fails when pointed at standalone App Shell only. The concrete failures are:
  - unauthenticated launchpad coverage redirects to `/login?returnTo=%2Flaunchpad`, but the standalone shell runtime does not own `/login`; the proxy expects the public `front-end` app to render that canonical auth page.
  - public screenshot coverage gets `404` on `/about`, `/pricing`, `/privacy`, `/cookies`, `/terms`, `/security`, `/contact`, and `/help` when run against standalone App Shell without the public frontend surface.
  - `src/app/proxy.ts` is behaving as designed here: canonical public routes are rewritten to the separate `front-end` app via `isPublicFrontEndCanonicalPath`, so the corrective action is to run the integrated stack or provide a deployed base URL, not to duplicate those routes inside App Shell.
- `2026-06-06`: the Full GA ownership helper chain is accurate enough to check off. `full-ga-route-smoke-list.mjs --app app-shell-next --json` reports `59` smoke entries, `full-ga-fallback-inventory.mjs --app app-shell-next --json` reports `74` contract-level entries, and `full-ga-api-ownership-list.mjs --app app-shell-next --json` reports `56` API ownership entries including `20` admin API entries. The helper exits successfully; `9` supporting owner-path entries still point at service stubs and remain ownership cleanup work outside the mounted-route reconciliation.
- `2026-06-02`: pricing/checkout ownership audit showed a cross-app gap rather than a missing shell route. Public route ownership is correct in principle: `apps/front-end/src/app/(marketing)/pricing/page.tsx`, `apps/front-end/src/app/(commerce)/cart/page.tsx`, and `apps/front-end/src/app/(commerce)/checkout/page.tsx` own the canonical public routes, while App Shell owns `src/lib/products.ts`, `src/lib/orders.ts`, `src/lib/checkoutProvider.ts`, and `src/app/api/*/checkout/route.ts`.
- `2026-06-06`: v0.1 checkout decision is admin-granted workspace activation after account confirmation, not self-serve public checkout. `apps/front-end/src/app/_components/CheckoutPages.tsx` now routes cart, checkout, and success surfaces to `/create-account` and documents the admin-granted path; `apps/front-end/src/app/checkout-v0-access.test.ts` asserts the old fake public checkout path stays hidden. Provider-backed checkout/order proof remains open future scope.
- `2026-06-02`: CI cache restoration is verified. `.github/workflows/ci.yml` and `.github/workflows/project-management-ci.yml` both restore `~/.bun/install/cache`, `node_modules`, `.turbo/cache`, and `apps/*/.next/cache`, and `apps/app-shell-next/platform-ops/scripts/quality/check-build-time-plan.mjs` explicitly asserts those cache entries remain present in the workflow definitions.
- `2026-06-06`: `apps/app-shell-next/scrolls/checklists/APP_SHELL_FINISH_WORKING_CHECKLIST.md` keeps the authenticated runtime data gate open. Projects summary source is now proven as `source:"postgres-projects"`, but the current compose backend exits at Micronaut/Flyway startup on migration `116` checksum mismatch (`applied 875401175`, `resolved -94163599`) after `docker compose -f launch/compose.yaml up -d backend`. Historical runtime passes remain useful background, but not current gate evidence.
- `2026-06-06`: focused root `bun run test:e2e:app-shell` route-map proof passed via `WA_AAS_E2E_NO_WEBSERVER=1 bun run test:e2e:app-shell --project=desktop-chrome --grep 'walks the integrated v0.1 shell route map with backend-backed data' --max-failures=1`, covering backend-backed launchpad/profile/team data, Chat and Projects workspace gates, `/backend/chat/bootstrap`, `/backend/projects`, and direct `/chat` plus `/projects` shell routes.
- `2026-06-06`: `bun run quality:app-shell-data --json` exited `0` for the static launch gate, and `bun run quality:shell` exited `0` after reconciling generated metadata ignores, current Tech/Sandbox migration-debt counts, manifest auth/backend owner values, and Projects `createSubAppNextConfig` defaults.
- `2026-06-06`: `bun run --cwd apps/app-shell-next/src/app lint --max-diagnostics=120` exits `0` with `29` warnings after making the workflow builder drag/drop canvas a labeled semantic `section`. The old broad lint failure is superseded, while warnings remain future cleanup.
