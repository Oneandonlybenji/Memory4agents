# Shell final burn-down triage — Group 1 (P0 Current Owner Checklists)

Agent: triage 1 of 5. Read-only wave. No checkbox flipped, no product code touched.
Repo checkout: `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/44ea73db.../27e223f6...`
Date: 2026-07-27

## RUNTIME CAVEAT — READ FIRST (invalidates the brief's bucket-B premise)

The brief says "Containers ARE up right now" and treats that as licence for bucket B.
Verified today with `docker inspect`:

| container | status | `/workspace` bind source (checkout hash) |
| --- | --- | --- |
| `wa-aas-app-shell` | Up 34 hours, `:3000` | `.../Ubuntu/f03bf72e2b1b248e2bf4c819a5e9b9fc206043c61ae20a7da8bd66e4000b930a` |
| `wa-aas-backend` | Up 16 min (healthy), `:8080` | `.../Ubuntu/f7cc69fdff6d4c0399ab0ba6fd2955b4b1baf1af88ffec6ceefac5254604f975` |
| `wa-aas-postgres` | Up 46 h (healthy) | volume (checkout-independent) |
| **this checkout** | — | `.../Ubuntu/44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322` |

Neither the shell container nor the backend container serves THIS checkout's code.
Corroborating probes: `GET http://127.0.0.1:3000/` → `404`; `GET /launchpad` → `307`;
`GET http://127.0.0.1:8080/backend/session/check` → `401` (backend alive, unauthenticated).

### The `:3000` reuse trap (verified in the config, not inferred from prose)

`scripts/testing/playwright.app-shell.config.ts`:
- `:5` `const SHELL_PORT = 3000;` → `:6` `baseURL = resolveE2EBaseURL("http://127.0.0.1:3000")`
- `:8` `const reuseExistingServer = !process.env.CI;`
- `:10-25` webServers are `exec bun run turbo run dev --filter=app-shell-app | chat-app | project-management-app` — i.e. they DO start from **this** checkout.

So the suite is checkout-correct **only if `:3000` is free**. Right now the stale
`wa-aas-app-shell` container holds `:3000`, and `reuseExistingServer` is true locally, so
`bun run test:e2e:app-shell` would **silently reuse the stale container** and produce evidence for
the `f03bf72e` build while looking green. Any implementer given an e2e row must first stop/re-point
the container **or** set `WA_AAS_E2E_BASE_URL` + shell port to a free port. This trap applies to
every B/ci row below.

Consequence for every B row, each tagged in its note:

- **B/ci = checkout-independent** — provable today *after* clearing the `:3000` reuse trap. Postgres
  row/count evidence, Playwright suites that self-start dev servers from this checkout, app-local
  component/unit proof.
- **B/cs = checkout-sensitive** — NOT provable today. Anything read off the running `:3000`
  container: loading screenshots, proxy/route-state headers, `/api/registry` shape, `/workspace/*`
  denial rendering, `quality:app-shell-data --require-runtime --base-url http://127.0.0.1:3000`.

**#1 cross-wave unblocker (out of scope for this read-only wave): re-point/recreate
`wa-aas-app-shell` (and ideally `wa-aas-backend`) at the `44ea73db...` checkout, or free `:3000`.**
Until then, waves 2-5 will each independently assign browser-proof work that cannot produce valid
evidence. This also disproves — with a *different* stale hash than recorded —
`APP_LOADING_EXPERIENCE_STRATEGY_EXECUTION_CHECKLIST_2026-06-30.md:33-34` (recorded stale mount
`ea900374...`; actual `f03bf72e...`). Those rows stay open; the disproof is fresh evidence.

## Counting convention

Rows counted are **line-start** `` `- [ ]` `` (matches the RYG generator and the brief's counts).
Exception: `APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md` has 47 line-start open rows plus
**3 indented** sub-rows (lines 186-188, the 2026-07-18 CRM document-load pass). Those 3 are triaged
below and marked `(indented)`, and are excluded from the line-start totals, so the conductor's diff
reconciles to 50.

### Consistency rule applied to F

`F` = flippable **today** with cited evidence, no command rerun required. Per
`APP_SHELL_FINISH_WORKING_CHECKLIST.md:117`, evidence recorded under the retired
`apps/app-shell-next` path does **not** count as current proof — so rows whose only support is an
old-path test run are **A** ("rerun/repoint the existing app-local test"), not F.

## Bucket totals for Group 1

| file | open | A | B | C | D | E | F |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| APP_SHELL_FINISH_WORKING_CHECKLIST.md | 24 | 0 | 4 | 19 | 0 | 1 | 0 |
| APP_SHELL_NEXT_WORKING_CHECKLIST.md | 8 | 5 | 0 | 0 | 0 | 3 | 0 |
| APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md | 60 | 18 | 7 | 31 | 0 | 2 | 2 |
| APP_SHELL_V0_1_..._HUMAN_BLOCKERS_CHECKLIST.md | 8 | 1 | 1 | 5 | 0 | 0 | 1 |
| APP_LOADING_EXPERIENCE_CHECKLIST.md | 59 | 26 | 16 | 0 | 2 | 2 | 13 |
| APP_LOADING_EXPERIENCE_STRATEGY_EXECUTION_..._2026-06-30.md | 45 | 7 | 33 | 0 | 0 | 1 | 4 |
| onboarding-completeness-checklist-2026-06-03.md | 35 | 24 | 5 | 0 | 0 | 0 | 6 |
| user-profile-page-benchmark-checklist.md | 37 | 18 | 0 | 0 | 0 | 5 | 14 |
| .agents/Scrolls/.../APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md | 47 | 0 | 4 | 2 | 41 | 0 | 0 |
| **total (line-start)** | **323** | **99** | **70** | **57** | **43** | **14** | **40** |
| + 3 indented (data-gap L186-188) | 3 | 1 | 2 | 0 | 0 | 0 | 0 |
| **grand total** | **326** | **100** | **72** | **57** | **43** | **14** | **40** |

---

## .agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_SHELL_FINISH_WORKING_CHECKLIST.md

24 open. A=0 B=4 C=19 D=0 E=1 F=0. Almost entirely deploy/human proof.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| L17 2026-06-11 refresh: rerun or update the active `.agents/apps/Shellscrolls` App Shell checklist f | E | this checklist file only | Row asks to strip retired `apps/app-shell-next` assumptions; that dir no longer exists on disk. Retiring/rewording the row IS the action. Doc-only. |
| L45 Prove direct URL denial for unpaid, suspended, inactive, unentitled, and cross-tenant sessions a | B/cs | `apps/app-shell-app/src/app/proxy.ts`, `proxy.test.ts` | Decision matrix already unit-proven; needs integrated runtime on THIS checkout. |
| L46 Prove backend object/API denial for cross-tenant access, not only route-level proxy denial | B/cs | `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/**` | Needs backend from this checkout; `:8080` is `f7cc69fd`. |
| L56 If checkout is in scope, prove pricing, checkout entry, order lookup, checkout success, billing s | C | — | Provider billing. DRIFT: row says "out of scope 2026-06-06" but H3 (2026-07-01, newer) says checkout stays visible and payment-flow smoke IS required. Reconcile before assigning. |
| L58 If checkout is in scope, prove provider webhook signature validation, idempotency, replay tolera | C | — | Provider webhooks; H3 explicitly defers webhook automation. E candidate after reconcile. |
| L63 Populate staging/production secret stores with app/API hosts, origins, database, SSH, Caddy, aut | C | — | Secrets store. |
| L72 Rerun the production build wrapper twice in a clean environment | C | — | Failed on SSH probe to `root@173.255.234.61`; needs a reachable host. |
| L77-L86 (10 rows) P0 Production-User Smoke: tester identity … capture screenshots/request IDs/logs | C ×10 | — | Manual first-user smoke on the public HTTPS host. All human-blocked. |
| L98 Confirm secure cookie settings, CORS, CSRF, proxy origin, backend origin, request origin, and fo | C | — | "across local, staging, and production" — staging/prod make it human. |
| L106 Prove GitHub sync/action state when `projects.github.enabled` is configured | C | — | Needs GitHub credentials + configured repos/workflow IDs. |
| L110 Prove a production-user delivery workflow round trip beyond seeded or mocked state | C | — | Real first-user. |
| L118 Authenticated runtime data gate has passing evidence for session, profile, onboarding activity | B/cs | `scripts/quality/check-app-shell-data-readiness.mjs` | Gate exists and passes static; `--require-runtime --base-url :3000` would prove the wrong checkout. |
| L135 Entitlement, direct URL denial, and cross-tenant denial are proven against live/integrated runt | B/cs | `apps/app-shell-app/src/app/proxy.ts` | Same blocker as L45/L46. |
| L138 Production/staging env, deploy, secret, security, and accessibility gates are signed off | C | — | Signoff. |
| L139 Manual first-user smoke evidence is captured on the public HTTPS host | C | — | Human. |

A-row file footprint: none.

---

## .agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_SHELL_NEXT_WORKING_CHECKLIST.md

8 open. A=5 B=0 C=0 D=0 E=3 F=0. Small, high-yield A file.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| L33 Keep App Shell as the only owner of authentication, session cookies, email verification, MFA sta | A | `apps/app-shell-app/src/app/route-contract.ts`, `src/app-shell/routes.test.ts` | Add a focused ownership assertion test enumerating auth/session/onboarding/billing/registry ownership; prove with `bun test apps/app-shell-app/src/app-shell/routes.test.ts`. |
| L34 Confirm downstream apps do not implement parallel login, checkout, billing portal, subscription | A | `apps/app-shell-app/src/app/route-contract.test.ts` | Static guard test asserting no sibling app mounts `api/auth/*`, checkout, or billing-portal routes. |
| L35 Confirm the shell is the canonical entry path for `/launchpad`, `/workspace`, `/profile`, `/team | A | `apps/app-shell-app/src/app/route-contract.ts` + `.test.ts` | Assert each listed path is declared shell-owned in the route contract. |
| L36 Confirm cross-app navigation and app access gating are resolved in the shell only | A | `apps/app-shell-app/src/lib/workspaceRegistry.ts`, `src/app/proxy.ts` | `quality:shell` cross-app guard exists; needs an explicit assertion tying nav/gating to shell-only resolution. |
| L44 Confirm pricing, checkout entry, order lookup, and checkout success routing use App Shell code p | E | — | Row's own note says "intentionally out of scope"; H3 (newer) says checkout visible. Superseded text — reconcile against H3. |
| L68 Complete the outstanding page audit from `design_system/base/checklists/app-pages/apps/app-shell | E | — | **Target file does not exist.** `find design_system/base/checklists -name 'app-shell*'` returns nothing. Dead generated path. |
| L69 Resolve the remaining Biome lint backlog, especially `noNonNullAssertion`, a11y button types, `! | A | `apps/app-shell-app/src/app/**` (29 warnings at last run) | Prove with `bun run --cwd apps/app-shell-app/src/app lint`. Broad footprint — dedicated lane, do not interleave. |
| L70 Smoke-test `apps/app-shell-app/68. Controller` in a browser, not just build output | E | — | **Garbled/stale path.** `ls apps/app-shell-app` has no `68. Controller`; real surface is `src/app/components/controller/docs/standalone`. Retire or rewrite. |

A-row file footprint: `apps/app-shell-app/src/app/route-contract.ts`, `.../route-contract.test.ts`,
`apps/app-shell-app/src/app-shell/routes.test.ts`, `apps/app-shell-app/src/lib/workspaceRegistry.ts`,
`apps/app-shell-app/src/app/proxy.ts` (read-only for L36), plus a lint lane over
`apps/app-shell-app/src/app/**`.

---

## .agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md

60 open. A=18 B=7 C=31 D=0 E=2 F=2.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| L48 Human/product blocker H1: decide the first-user app set and remove or hide non-v0.1 apps from st | E | — | H1 **already decided** 2026-07-01 (blockers L11). Follow-through is L79. Split/retire, don't burn down as-is. |
| L50 Setup/smoke blocker S4/S7: confirm direct URLs to non-v0.1 or unpaid routes deny, redirect, or s | B/cs | `apps/app-shell-app/src/app/proxy.ts` | Unit-proven; runtime blocked by mount. |
| L52 Human/product blocker H2: align manual test expectations and deployed public frontend routing to | A | `libraries/platform/app-shell/src/manifest/subapps.json` (`publicRouteOwnership`) | Row names the exact residue: manifest still declares marketing/legal/help on `front-end`. Decide redirect-vs-stub and edit. **HOT FILE.** |
| L59 Setup/smoke blocker S4/S7: confirm sign in, create account, forgot password, reset password, res | C | — | "against the production backend". |
| L62 Human/security blocker H4: decide and verify verified-email, MFA-required, and onboarding-comple | A | `apps/app-shell-app/src/app/account-security-policy.test.ts` (exists) | H4 decided 2026-07-01; policy test + runbook exist but the recorded pass is old-path. Rerun app-local to re-date, then flip. |
| L63 Setup blocker S2/S3: reject production startup when local CSRF bypass, dev-admin, test-account e | A | `services/App-Shell/.../security/SecurityRuntimeStartupValidatorTest` | FINISH L68 `[x]` from a 5m Gradle run. Rerun needs the chat-gateway Gradle runtime (~5m focused, cold backend build much longer) — schedule deliberately. |
| L64 Human/security blocker H4: add or approve fresh-auth/step-up protection before sensitive MFA and | A | `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`, `services/App-Shell/app-shell/.../profile/*` | H4 decided step-up IS required. Shell currently uses current-password confirmation only (`currentPassword` ×6 in ProfilePage). **HOT FILE.** |
| L65 Human/security blocker S8: confirm token-bearing pages use no-store behavior, do not leak tokens | A | `apps/app-shell-app/src/app/auth-token-cache-policy.test.ts` (exists) | FINISH L92/L94 `[x]` under the retired path. Rerun app-local, re-date, flip. |
| L66 Human/security blocker S8: verify auth pages meet baseline accessibility, password-manager, mobi | A | `apps/app-shell-app/src/app/components/auth/AuthPage.accessibility.test.ts` (exists) | FINISH L96 `[x]` under the retired path. Same rerun. |
| L73 Human/product blocker H5: fix frontend/backend workspace ID parity or hide workspace choices the | A | `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingWorkspace.kt`, `apps/app-shell-app/src/app-shell/onboarding/essentials.ts` | **VERIFIED GAP.** Backend `validValues` = chat/crm/projects/finance/creative/sandbox. Frontend offers `legal` (:230) + `game`/`sandbox`/`tech` (:82). Top handoff. |
| L74 Setup/smoke blocker S4/S7: confirm onboarding creates or joins the required organization and wor | B/cs | `apps/app-shell-app/src/lib/auth/micronautSession.ts` | Guard exists (`hasActiveOrganizationWorkspaceContext`); needs runtime. |
| L77 Setup/smoke blocker S4/S7: back launchpad checklist items with real state for team invites, inte | F | `apps/app-shell-app/src/app/launchpad/checklist-state.ts:170-183` | **VERIFIED DONE** from current source. Flippable today. |
| L78 Setup/smoke blocker S4/S7: reconcile first-action events into the same activation source used by | F | `apps/app-shell-app/src/app/launchpad/checklist-state.ts`, `services/App-Shell/.../profile/ProfileService` | Data-gap L129 `[x]` with `profile_onboarding_activity_log` evidence. |
| L79 Human/product blocker H1/H5: add first meaningful action hooks for every v0.1 app shown to the u | A | `apps/finance-app/**`, `apps/customer-success-app/**`, `apps/legal-app/**`, `apps/product-app/**`, `apps/game-app/**` | **VERIFIED GAP:** `rg activateOnboarding\(` finds only chat/crm/projects/creative. H1 approved 10 apps. Targets are sibling apps — outside strict A scope; flag for disjoint assignment. |
| L83 Human/product blocker H3: decide whether real checkout is in v0.1 | E | — | H3 **already decided** 2026-07-01. Retire/replace with the payment-flow-smoke follow-through. |
| L84 Setup/provider blocker S5: if checkout is enabled, verify pricing, checkout entry, order lookup, | C | — | Provider. H3 narrows S5 to checkout-entry/payment proof — still provider-gated. |
| L85 Setup/provider blocker S5: if checkout is enabled, verify provider webhooks use signature valida | C | — | H3 explicitly **defers** webhook automation → also an E candidate after reconcile. |
| L87 Setup/smoke blocker S4/S7: confirm backend authorization denies unpaid, suspended, cross-tenant, | B/cs | `services/App-Shell/app-shell/**` | Backend object-level denial; needs this checkout's backend. |
| L89 Setup/provider blocker S5: test failed, duplicate, out-of-order, canceled, restored, unpaid, and | C | — | Provider states. |
| L93 Setup/smoke blocker S4: confirm `/backend/session/check` and `/backend/profile` succeed from the | C | — | "from the deployed shell". |
| L94 Setup/smoke blocker S4/S7: confirm every v0.1 app opens through the shell with the expected auth | B/cs | `apps/app-shell-app/platform-ops/scripts/e2e/app-shell-master.spec.ts` | H1 widened the set to 10 apps; master spec covers Chat+Projects only. Also needs a working shell runtime. |
| L96 Setup/smoke blocker S1/S7: confirm direct app URLs and back/forward browser behavior on the inte | B/ci | `scripts/testing/playwright.app-shell.config.ts`, `app-shell-master.spec.ts` | Self-starts dev servers from this checkout — runnable once the `:3000` reuse trap is cleared. |
| L97 Setup/smoke blocker S4/S7: remove or prove unavailable all silent mock, offline, lab, seed, fixt | A | `apps/chat-app/src/app/operatingMode.ts`, `apps/project-management-app/src/app/operatingMode.ts`, `scripts/quality/check-app-shell-data-readiness.mjs` | Gate covers Chat/Projects; H1's 10-app set means extending data-boundary checks to newly visible apps. |
| L98 Setup/smoke blocker S4/S7: show explicit degraded or unavailable states when the backend, profil | A | `libraries/platform/app-shell/src/offline/AppRouteStatusNotice.tsx`, `apps/app-shell-app/src/app/workspace/[appId]/page.tsx` | Exists for Chat/Projects/CRM; extend to the H1 app set. |
| L99 Setup/smoke blocker S4/S7: use real backend data for production-user smoke paths, including `?da | B/cs | e2e specs | Needs runtime. |
| L100 Setup blocker S2/S3/S4: verify proxy origin, backend origin, request origin, cookie, CORS, CSRF | C | — | staging + production. |
| L104 Setup blocker S2: treat env examples as contracts only and keep real values in the deployment s | C | — | Secrets store. |
| L105 Setup blocker S2: run env generation/check/doctor commands against the v0.1 production target | C | — | Prod target. FINISH L64 has the local-only analogue `[x]`. |
| L106 Setup blocker S2: confirm production deployment has required app/API host, origin, database, SS | C | — | Secrets store. |
| L107 Setup blocker S2: confirm frontend build and runtime do not receive backend-only or provider-se | C | — | Prod target. FINISH L66 has the local analogue `[x]`. |
| L108 Setup blocker S2/S3: confirm secret rotation steps are current for auth, integration, webhook, | C | — | Secrets store. |
| L109 Human/ops blocker S3: require production environment approval rules before auto-deploying from | C | — | Ops policy. |
| L110 Setup/ops blocker S3: verify HTTPS, public hostnames, process supervision, health checks, and r | C | — | Public host. |
| L118 2026-06-11 refresh: rerun `bun run --cwd apps/app-shell-app/src/app lint`, `check-types`, `test | A | `apps/app-shell-app/src/app` | Pure app-local check rerun; the `game`/`sandbox` build-plan drift it waited on is resolved (data-gap :11). Cheapest row in the group. |
| L119 Setup blocker S1/S3: rerun the production build wrapper twice in a clean environment | C | — | Same as FINISH L72. |
| L122 Setup blocker S1: make `bun run test:e2e:app-shell` pass against the integrated v0.1 route map | B/ci | `scripts/testing/playwright.app-shell.config.ts` | Config self-hosts dev servers from this checkout; clear the `:3000` reuse trap first. |
| L124 Setup/product blocker H1/H3/S4/S7: add one automated launch gate that exercises shell, backend | A | `scripts/quality/check-app-shell-data-readiness.mjs` | Gate exists; row wants it extended post-H1/H3. **HOT FILE.** |
| L143-L151 (9 rows) Human/smoke blocker S7 manual first-user signoff | C ×9 | — | All human. |
| L155 Expand browser/device smoke coverage for all standard app launch paths | C | — | Manual device smoke. |
| L156 Add admin reset/resume controls for onboarding and activation support | A | `apps/app-shell-app/src/app/api/admin/**`, `services/App-Shell/.../profile/ProfileController.kt` | Same row as onboarding-completeness L202. |
| L157 Build a first-week activation dashboard covering signup, verification, onboarding, app entry, f | A | `apps/app-shell-app/src/app/api/admin/**` + an admin page | Backend summary endpoint already exists. Same as onboarding L165. |
| L158 Add welcome, reminder, drop-off, and recovery messaging tied to real onboarding state | A | `services/App-Shell/app-shell/.../TransactionalEmailService` | Same as onboarding L174/L176/L178. |
| L159 Improve entitlement-blocker UX with clear plan, payment, seat, and support paths | A | `apps/app-shell-app/src/app/components/backend/ProfilePage.appHub.ts`, `ProfilePage.tsx` | `seat` = 0 hits in ProfilePage. **HOT FILE.** |
| L160 Add passkey or stronger account-security options after the password/MFA baseline is stable | A | `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`, auth surface | `passkey` = 0 hits. Same as user-profile L16. **HOT FILE.** |
| L161 Complete page-level tokenization, visual, responsive, and accessibility audits for remaining sh | A | `apps/app-shell-app/src/app/**` | Pairs with the NEXT L69 lint lane and the design-tokens skill. |
| L162 Expand manual app smoke coverage beyond the v0.1 app set | C | — | Manual. |
| L166-L171 (6 rows) P2 Interesting To Have Later | C ×6 | — | Product-scope decisions, not blockers. Park rather than burn down. |

A-row file footprint (for disjointness):
`libraries/platform/app-shell/src/manifest/subapps.json` (L52) — HOT;
`services/App-Shell/.../profile/OnboardingWorkspace.kt` + `apps/app-shell-app/src/app-shell/onboarding/essentials.ts` (L73);
`apps/app-shell-app/src/app/components/backend/ProfilePage.tsx` (L64, L159, L160) — HOT;
`apps/app-shell-app/src/app/account-security-policy.test.ts`, `auth-token-cache-policy.test.ts`,
`components/auth/AuthPage.accessibility.test.ts` (L62, L65, L66 — rerun only);
`services/App-Shell/.../security/SecurityRuntimeStartupValidatorTest` (L63 — Gradle);
`apps/{finance,customer-success,legal,product,game}-app/**` (L79);
`scripts/quality/check-app-shell-data-readiness.mjs` (L97, L124) — HOT;
`libraries/platform/app-shell/src/offline/AppRouteStatusNotice.tsx` + `apps/app-shell-app/src/app/workspace/[appId]/page.tsx` (L98);
`apps/app-shell-app/src/app/api/admin/**` (L156, L157);
`services/App-Shell/.../TransactionalEmailService` (L158);
`apps/app-shell-app/src/app/**` (L118 checks, L161 audits).

---

## .agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_SHELL_V0_1_PRODUCTION_USER_HUMAN_BLOCKERS_CHECKLIST.md

8 open. A=1 B=1 C=5 D=0 E=0 F=1. Named "human blockers" and mostly lives up to it.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| L23 S1 - Provide an integrated shell e2e target for `playwright.app-shell.config.ts` | B/ci | `scripts/testing/playwright.app-shell.config.ts`, `apps/app-shell-app/platform-ops/scripts/testing/playwright.app-shell.config.ts` | Config (`:10-25`) self-starts App Shell + Chat + Projects from this checkout. Must clear the `:3000` reuse trap first. Highest-value B in the group. |
| L24 S2 - Populate the production/staging secret store and run env generation/check/doctor commands | C | — | Secrets store. |
| L25 S3 - Confirm deploy controls. Verify production approval rules, HTTPS hostnames, process superv | C | — | Public host + ops. |
| L26 S4 - Provide real backend runtime evidence … from the deployed shell | C | — | "deployed shell" = public host. (A local variant would be B/cs.) |
| L27 S5 - Provide billing/provider evidence if checkout is in scope | C | — | Provider billing. |
| L28 S6 - Provide observability/support/rollback signoff | F | `services/App-Shell/platform/observability/app-shell-v0_1-ops.test.ts`, `apps/app-shell-app/src/lib/observability/shellOperationalEvents.ts`, `.../components/backend/TeamSecurityPanel.tsx` | All six S6 sub-rows in the v0.1 checklist (L128-L139) are already `[x]` with cited current-path evidence. Duplicate rollup — flip with citation or retire. |
| L29 S7 - Run manual first-user smoke on the public HTTPS host | C | — | Human. |
| L30 S8 - Complete security and accessibility review | A | `apps/app-shell-app/src/app/auth-token-cache-policy.test.ts`, `.../components/auth/AuthPage.accessibility.test.ts`, `.../account-security-policy.test.ts` | Same three files as v0.1 L62/L65/L66 — one rerun batch closes all four rows. |

A-row file footprint: the three shell test files above (rerun/repoint only; no product edit expected).

---

## .agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_LOADING_EXPERIENCE_CHECKLIST.md

59 open. A=26 B=16 C=0 D=2 E=2 F=13. **Zero human blockers — highest-leverage file in the group.**

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| L40 Capture desktop loading screenshots for `/chat`, `/crm`, `/projects`, `/success`, `/finance`, `/ | B/cs | e2e specs under `apps/app-shell-app/platform-ops/scripts/e2e/` | 11 routes; needs a shell serving this checkout. |
| L41 Capture mobile loading screenshots for the same workspace routes | B/cs | same | |
| L42 Prove each workspace route resolves out of loading into loaded content, empty state, stale/offli | B/cs | same | |
| L43 Capture refresh/back/forward behavior for at least Chat, Projects, Finance, Product, Legal, Tool | B/cs | `app-shell-master.spec.ts` | |
| L44 Confirm no protected workspace route leaves a blank page while app code, route data, or shell se | B/cs | same | |
| L45 Confirm denied, unpaid, admin-only, or unsupported routes render access or unavailable states in | B/cs | `apps/app-shell-app/src/app/workspace/[appId]/page.tsx` | |
| L49 Add or identify a browser smoke path that intentionally delays route data and asserts the loadin | A | new spec under `apps/app-shell-app/platform-ops/scripts/e2e/` | Authoring the route-delay interception is a code edit; the run is B/cs. |
| L50 Add or identify a browser smoke path that forces a route-data failure and asserts retry/error st | A | same | Same split. |
| L51 Prove slow-loading copy appears for a route that exceeds the app's expected loading threshold | B/cs | `libraries/platform/app-shell/src/components/route-loading-support.tsx` | Slow/stalled copy exists (18 matches); needs runtime. |
| L52 Prove stalled-loading copy or retry/reload appears when a route exceeds the stalled threshold | B/cs | same | |
| L53 Prove stale/offline continuity is labeled as saved or offline data and not as completed live sta | F | `libraries/platform/app-shell/src/offline/AppRouteStatusNotice.tsx` | Data-gap L122 `[x]`: renders "Offline copy" of saved workspace data. Source-provable today. |
| L54 Confirm unsupported-offline apps, especially Tools and Tech, do not show offline continuity as i | A | `libraries/platform/app-shell/src/manifest/subapps.json` (offlinePolicy), `AppRouteStatusNotice.tsx` | Needs an explicit unsupported-offline branch/assertion. |
| L58 Confirm loading UI reserves stable dimensions and does not cause obvious layout shift (desktop) | B/cs | `libraries/platform/app-shell/src/style/workspace-loading.css` | CLS needs a browser. |
| L59 …same on mobile | B/cs | same | |
| L60 Confirm loading text does not overflow buttons, cards, panels, stage rows, or sidebars at mobile | B/cs | same | |
| L61 Confirm loader motion is reduced-motion aware | F | `workspace-loading.css`, `loader-slots.css` | Source-checkable; `workspace-patterns.test.ts` already asserts loader CSS contracts. Cite the `prefers-reduced-motion` block. |
| L62 Confirm loader animations use transform/opacity rather than expensive layout-changing properties | F | same | Source-checkable via CSS grep + assertion. |
| L63 Confirm focus is not trapped inside loading UI | B/ci | `workspace-subapp-loading.tsx` | Component-level; provable with a jsdom/component test from this checkout. |
| L64 Confirm route loaders expose clear status semantics or readable status text for assistive techno | F | `workspace-subapp-loading.tsx`, `apps/front-end/src/app/loading.next.tsx` | Strategy-exec L17 records `role="status"`/`aria-busy` on the public loader; assert the same for workspace loaders. |
| L65 Confirm loading skeletons do not look like clickable controls when controls are not ready | A | `workspace-loading-card.tsx`, `workspace-loading.css` | Concrete component/CSS change (`pointer-events`, `aria-hidden`). |
| L69 Chat: verify opening chat, workspace boot, and conversations loading copy match actual route sta | A | `apps/chat-app/src/app/loading.tsx` + chat route loaders | Copy audit = source edit. |
| L70 CRM: audit route loading variants and remove copy that implies live backend truth for mock-backe | A | `apps/crm-app/**` route loaders | Sibling app. |
| L71 Projects: preserve the current route-loading pattern for project, task, team, schedule, workload | F | `apps/project-management-app/src/app/**` loaders | "Preserve" — `check:app-loaders` already guards it (13 surfaces green 2026-07-16). |
| L72 Customer Success: verify lifecycle-specific loading profiles cover overview, accounts, onboardin | A | `apps/customer-success-app/**` | |
| L73 Finance: verify dashboard, reports, cash flow, vendors, approvals, taxes, and bank-account loadi | A | `apps/finance-app/**` | |
| L74 Creative: audit builder, campaign, sales, and runtime provider loading copy for mock/seeded hone | A | `apps/creative-app/**` | |
| L75 Product: verify catalog, SKU, inventory, fulfillment, reviews, offers, tracking, and schema load | A | `apps/product-app/**` | |
| L76 Legal: add route loading profiles for contracts, compliance, IP, litigation, matters, documents, | A | `apps/legal-app/legal_components/loading.tsx`, `apps/legal-app/src/app/LegalRouteLoadingState.tsx` | **VERIFIED GAP:** `apps/legal-app/src/app/loading.tsx` does not exist; loader lives at `legal_components/loading.tsx`. Also named in Closeout L184. |
| L77 Tools: verify route metadata based loaders escalate into unavailable/error states when runtime i | A | `apps/app-shell-app/src/app/tools/**` | **In-scope shell edit.** |
| L78 Tech: verify diagnostics/reference route loaders use Tech-specific route metadata and do not inh | A | `apps/tech-app/**` | |
| L82 Cross-check `libraries/platform/app-shell/src/manifest/subapps.json` maturity fields against loa | A | `libraries/platform/app-shell/src/manifest/subapps.json` | **HOT FILE.** Pure source cross-check + copy fixes. |
| L83 Confirm seeded, mock, read-model, lab, and offline fallback modes are not described as live back | A | per-app loaders + `subapps.json` | Rolls up L70/L74/L75. |
| L84 Confirm app loading copy names what is preparing, not what is already proven loaded | A | per-app loaders | |
| L85 Confirm route-level copy avoids internal implementation names unless they help support/debug use | A | per-app loaders | |
| L86 Confirm loading copy never exposes secrets, tenant IDs, raw backend errors, provider credentials | F | loader components | Source-greppable; loaders take static copy, not backend error bodies. |
| L90 Review `WorkspaceSubAppLoading` default items and stages for clarity across all protected apps | F | `libraries/platform/app-shell/src/components/workspace-subapp-loading.tsx` | "Review" row — closable by a recorded source review + existing `workspace-subapp-loading.test.ts`. |
| L91 Review `WorkspaceShellLoadingLayout` sidebar/header skeleton count and responsive behavior | F | `workspace-shell-loading.tsx` | Same. |
| L92 Review `WorkspaceRouteLoadingPanel`, `WorkspaceRouteLoadingState`, and `WorkspaceRouteLoadingScr | F | `route-loading-panels.tsx`, `route-loading-state.tsx` | All three files exist. |
| L93 Review `route-loading-support.tsx` slow/stalled/retry labels and make sure app-provided labels o | F | `route-loading-support.tsx` | 18 slow/stalled matches; override behaviour source-verifiable. |
| L94 Review `route-data-state.tsx` for loading, slow-loading, stale, empty, error, and degraded state | F | `libraries/platform/app-shell/src/**/route-data-state.tsx` | `workspace-patterns.test.ts` already checks this file. |
| L95 Review `workspace-loading.css` and `loader-slots.css` for tokenized colors, stable dimensions, r | F | both CSS files | Source review; note hashed token names (`--app-css-030b4058...`) worth a drift check. |
| L96 Add or intentionally decline app-specific tone selectors for `success`, `legal`, and `product` i | A | `libraries/platform/app-shell/src/style/workspace-loading.css` | **VERIFIED GAP:** `[data-tone]` exists for `chat` (:332), `crm` (:340), `finance` (:344); no `success`/`legal`/`product`. Small, self-contained. |
| L100 Decide whether public frontend, auth, checkout, and public preview loading should be part of th | E | — | Scope decision, not work. Duplicate of strategy-exec L79. |
| L101 If included, add a public loading index for `/`, `/login`, `/sign-in`, `/create-account`, `/che | E | — | Conditional on L100. |
| L102 Confirm public startup loading does not show protected workspace chrome before authentication a | A | `apps/app-shell-app/src/app/loading.tsx`, `apps/front-end/src/app/loading.next.tsx`, `loading.test.ts` | Source-provable; `loading.tsx` renders `PublicStartupLoading` — add the assertion. |
| L129 Refresh the generated checklist RYG index after the full verifier can complete | D | `bun run checklists:refresh` → `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md` | **Owner-script row; do not hand-flip.** Row records the script hanging >10 min twice, while `shell.final.md:41` claims a clean run 2026-07-26. Resolve — this script gates 41 D rows elsewhere. |
| L134 Add a machine-readable app loading registry with `appId`, `basePath`, `appLoadingFile`, `routeL | A | new registry JSON + `scripts/repo/check-app-loaders.mjs` | Surface list is currently hardcoded in the script. |
| L135 Add an audit script that fails when a registered protected workspace app lacks `src/app/loading | A | `scripts/repo/check-app-loaders.mjs` | Partially present (13 surfaces); needs registry-driven completeness. **HOT FILE** with L134/L139. |
| L136 Add an audit script that fails when protected workspace loaders do not use `WorkspaceSubAppLoad | F | `scripts/repo/check-app-loaders.mjs` | Effectively done — L137 (`[x]`) covers loader + explicit namespace. Near-duplicate row. |
| L139 Add an audit script that fails when app route loaders bypass shared App Shell route loading com | A | `scripts/repo/check-app-loaders.mjs` | Genuinely new check (route loaders, not app loaders). |
| L140 Add Playwright coverage that delays route data and captures loading plus resolved screenshots | A | new e2e spec | Authoring A, running B/cs. Pairs with L49/L50. |
| L141 Add Playwright coverage for denied and unsupported route loading behavior | A | new e2e spec | Pairs with L45. |
| L179 Closeout: Source contract tests pass | B/ci | `apps/app-shell-app/src/app/loading.test.ts`, `src/app-shell/workspace-patterns.test.ts` | Both files exist; historic blocker was a Bun 1.3.14 segfault — **RE-TEST, likely stale (4 weeks old).** |
| L180 Closeout: Loading index, strategy, and checklist are current | D | `.agents/knowledge-base/Scrolls/indexes/LOADING_ANIMATION_INDEX.md` via `bun run index:check:write` | Generated/checked by owner script. |
| L181 Closeout: Browser-throttled loading screenshots are captured for every protected workspace app | B/cs | — | Rollup of L40-L42. |
| L182 Closeout: Every tested route resolves out of loading into an allowed terminal state | B/cs | — | Rollup of L42. |
| L183 Closeout: Slow and stalled route states have retry/reload or offline continuity behavior | B/cs | — | Rollup of L51/L52. |
| L184 Closeout: Legal route loading profile gap is closed | A | `apps/legal-app/**` | Rollup of L76. |
| L185 Closeout: Mock/seeded/read-model copy honesty audit is complete for CRM, Creative, Product, Fin | A | sibling app loaders | Rollup of L70/L72/L73/L74/L75. |

A-row file footprint:
`libraries/platform/app-shell/src/style/workspace-loading.css` (L96, L65) — owned by this group;
`libraries/platform/app-shell/src/manifest/subapps.json` (L82, L54) — HOT, also claimed by v0.1 L52;
`libraries/platform/app-shell/src/components/workspace-loading-card.tsx` (L65);
`scripts/repo/check-app-loaders.mjs` (L134, L135, L139) — HOT;
`apps/app-shell-app/src/app/tools/**` (L77); `apps/app-shell-app/src/app/loading.tsx` + `loading.test.ts` (L102);
new e2e specs under `apps/app-shell-app/platform-ops/scripts/e2e/` (L49, L50, L140, L141);
sibling-app loaders: `apps/chat-app`, `apps/crm-app`, `apps/customer-success-app`, `apps/finance-app`,
`apps/creative-app`, `apps/product-app`, `apps/legal-app`, `apps/tech-app` (L69-L78, L83-L85, L184, L185).

---

## .agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_LOADING_EXPERIENCE_STRATEGY_EXECUTION_CHECKLIST_2026-06-30.md

45 open. A=7 B=33 C=0 D=0 E=1 F=4. Execution twin of the previous file; heavily duplicative.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| L27 Phase 1: Re-run focused source tests after the Bun test runner stops segfaulting | B/ci | `apps/app-shell-app/src/app/loading.test.ts`, `src/app-shell/workspace-patterns.test.ts`, `src/app-shell/routes.test.ts` | Blocker recorded 2026-06-30 — **retest first, likely stale.** Cheap; unblocks Phase 1 closeout. |
| L32 Phase 2: Recreate or clear the stale `wa-aas-app-shell` container so `/workspace` points at this | B/ci | `launch/compose.yaml` | Agent-doable in principle but a **mutating runtime action** — out of scope for this read-only wave. #1 unblocker for 50+ B/cs rows across the group. |
| L33 Phase 2: Confirm `docker inspect … wa-aas-app-shell` shows the current checkout | B/ci | — | **RAN TODAY, FAILS.** Actual mount `f03bf72e...`; the row's recorded stale hash `ea900374...` is itself out of date. Stays open; cite the fresh disproof. |
| L34 Phase 2: Confirm `wa-aas-app-shell` is no longer restarting | F | — | **VERIFIED TODAY:** `docker ps` → `Up 34 hours`, not restarting. Flippable now, independent of the mount question. |
| L35 Phase 2: Resolve or explicitly waive the `bun run dev:doctor` Whop SDK install failure | A | `package.json` / `dev:doctor` script deps | Dependency or waiver edit. |
| L36 Phase 2: Start the all-app route set from this checkout with `bun run dev:all-apps` | B/ci | — | Runnable from this checkout **without** touching containers (bind to non-3000 ports). Real path to Phase 3 evidence that bypasses the stale container. |
| L37 Phase 2: Record the runtime URL catalog after recovery with `bun run dev:urls` | B/ci | — | Follows L36. |
| L41-L52 (12 rows) Phase 3: Capture desktop initial loading screenshot for `/`, `/chat`, `/crm`, `/pr | B/ci ×12 | e2e specs | B/ci **only** via the L36 path; B/cs if pointed at `:3000`. Route the conductor down L36. |
| L54 Phase 3: Capture mobile initial loading screenshots for the same 13 route surfaces | B/ci | same | |
| L55 Phase 3: Prove each route exits loading into content, empty, denied, stale/offline, retry/error, | B/ci | same | |
| L56 Phase 3: Record console and network failures for each browser proof run | B/ci | same | |
| L57 Phase 3: Confirm loading UI is not blank, not overlapped, and has readable app-specific copy at | B/ci | same | |
| L61 Phase 4: Add or identify a browser smoke path that intentionally delays route data | A | new e2e spec | Duplicate of standing L49 — dedupe. |
| L62 Phase 4: Add or identify a route-data failure path that replaces loading with retry/error state | A | new e2e spec | Duplicate of standing L50. |
| L63 Phase 4: Prove `WorkspaceRouteLoadingSupport` exposes stalled copy and reload action | F | `libraries/platform/app-shell/src/components/route-loading-support.tsx` | Source-provable (18 slow/stalled matches + reload action). |
| L64 Phase 4: Prove at least one route-owned retry callback renders a retry action | F | `route-loading-state.tsx` + one consuming app route | Source-provable with a cited call site. |
| L65 Phase 4: Confirm stale/offline state copy does not imply fresh live data | B/ci | `AppRouteStatusNotice.tsx` | Source half is F (standing L53); runtime half is B. |
| L66 Phase 4: Record which app surfaces still lack slow/stalled/error proof after the representative | A | this checklist + `.agents/knowledge-base/Scrolls/apps/Shellscrolls/docs/APP_LOADING_EXPERIENCE_INDEX.md` | Doc/index edit derived from the pass. |
| L70 Phase 5: Decide whether `success`, `legal`, and `product` need explicit `workspace-loading.css` t | A | `libraries/platform/app-shell/src/style/workspace-loading.css` | Duplicate of standing L96 — **assign once**. |
| L71 Phase 5: Add or queue deeper Legal route loading profiles | A | `apps/legal-app/**` | Duplicate of standing L76. |
| L72 Phase 5: Audit CRM loading copy against actual data maturity | B/cs | `apps/crm-app/**` | Audit half duplicates standing L70 (A); only the confirmation is runtime. |
| L73 Phase 5: Audit Creative loading copy against mock/seed/provider maturity | B/cs | `apps/creative-app/**` | Duplicate of standing L74. |
| L74 Phase 5: Audit Product loading copy against catalog/inventory/backend maturity | B/cs | `apps/product-app/**` | Duplicate of standing L75. |
| L75 Phase 5: Audit Finance loading copy against report/read-model/backend maturity | B/cs | `apps/finance-app/**` | Duplicate of standing L73. |
| L76 Phase 5: Audit Customer Success loading copy against lifecycle/read-model/backend maturity | B/cs | `apps/customer-success-app/**` | Duplicate of standing L72. |
| L77 Phase 5: Keep Game loading copy honest about experimental/deferred frontend status until browser | B/cs | `apps/game-app/**` | |
| L78 Phase 5: Prove Tools/Sandbox and Tech unsupported/internal routes escalate to unavailable or err | B/cs | `apps/app-shell-app/src/app/tools/**`, `src/app/sandbox/**`, `apps/tech-app/**` | Duplicate of standing L77/L78. |
| L79 Phase 5: Decide whether public/auth/checkout loading needs a separate Frontend-owned proof matri | E | — | Duplicate of standing L100. Scope decision. |
| L107 Closeout: Source loader guard remains green for 13 surfaces | F | `scripts/repo/check-app-loaders.mjs`, `package.json:120` | `bun run check:app-loaders` is wired and last passed 23 expectations 2026-07-16. Rerun and flip. |
| L108 Closeout: Stale Docker mount is cleared and app-shell serves from this checkout | B/ci | `launch/compose.yaml` | Mirrors L32/L33. **The gating row for the whole B/cs population.** |
| L109 Closeout: Desktop and mobile loading proof exists for all 13 surfaces | B/ci | e2e specs | Rollup of Phase 3. |
| L110 Closeout: Every route exits loading into an intentional terminal state | B/ci | e2e specs | Rollup of L55. |
| L111 Closeout: Slow/stalled/error behavior is proven or explicitly queued per app | B/ci | e2e specs | Rollup of Phase 4. |
| L112 Closeout: App-specific copy and tone decisions are recorded | A | `workspace-loading.css` + this checklist | Rollup of L70/L66. |

A-row file footprint: same as the standing loading checklist (this file is largely duplicative).
Only unique target: the `dev:doctor` Whop SDK dependency (L35).

---

## .agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/onboarding-completeness-checklist-2026-06-03.md

35 open. A=24 B=5 C=0 D=0 E=0 F=6. **Best A-density file in the group** — every row names a concrete
gap with a source path. The checklist's own "Repo sources checked" list still uses retired
`apps/app-shell-next` paths; current paths verified below.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| L55 Frontend and backend allowed workspace IDs match | A | `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingWorkspace.kt`, `apps/app-shell-app/src/app-shell/onboarding/essentials.ts` | **VERIFIED:** backend `validValues` = chat/crm/projects/finance/creative/sandbox; frontend offers `legal` (:230) + `game`/`tech`/`sandbox` (:82). H5 approved 1:1 parity. TOP HANDOFF. |
| L57 The selected starting workspace is opened directly after onboarding when appropriate | A | `apps/app-shell-app/src/app/components/OnboardingPage.tsx` | H5 **decided** completion returns to launchpad, so the recorded "gap" is now approved behaviour. Reword the row or implement the deep-link variant; either is a concrete edit. |
| L74 The current UI posts step progress to `/backend/profile/onboarding/progress` | A | `apps/app-shell-app/src/app/components/OnboardingPage.tsx`; endpoint `services/App-Shell/.../profile/ProfileController.kt:82` | **VERIFIED:** endpoint exists, **zero** frontend callers (`rg 'onboarding/progress'` hits only the controller + generated sitemap). Wire it or delete it from the completion model. TOP HANDOFF. |
| L77 Launchpad checklist completion is backed by real progress/activity state for first task and inte | F | `apps/app-shell-app/src/app/launchpad/checklist-state.ts:170-183` | **VERIFIED DONE.** Backed by `/backend/team/overview`, `/backend/chat/settings/integrations`, `/backend/profile/onboarding/activity`. |
| L93 Finance has a first-action activation hook | A | `apps/finance-app/**`, helper `apps/app-shell-app/src/app-shell/onboarding/activateOnboarding.ts` | **VERIFIED GAP:** no `activateOnboarding("finance"…)` anywhere. |
| L95 Customer Success has a first-action activation hook | A | `apps/customer-success-app/**` | **VERIFIED GAP.** |
| L97 Legal has a first-action activation hook | A | `apps/legal-app/**` | **VERIFIED GAP.** |
| L99 Product has a first-action activation hook | A | `apps/product-app/**` | **VERIFIED GAP.** |
| L101 First-action events and backend activation state are reconciled in one dashboard/checklist sour | F | `checklist-state.ts`, `services/App-Shell/.../profile/ProfileService` | Data-gap L129 `[x]`: launchpad + support lookup + analytics all read `profile_onboarding_activity_log`. |
| L118 Launchpad checklist shows real completion for team invites | F | `checklist-state.ts:91-103` (`hasBackendTeamSetup`) | **VERIFIED DONE:** real members + non-revoked/non-expired invites from `/backend/team/overview`, not `profile.inviteEmails`. |
| L120 Launchpad checklist shows real completion for integrations | F | `checklist-state.ts:110-112` | **VERIFIED DONE:** `hasConnectedIntegration` over `/backend/chat/settings/integrations`. |
| L122 Launchpad checklist shows real completion for first workspace entry | F | `checklist-state.ts:42-48, 177-181` | **VERIFIED DONE:** `firstTaskComplete` sourced from `backend-onboarding-activity`. |
| L133 Convert onboarding-saved `inviteEmails` into a prefilled Team invite workflow | A | `apps/app-shell-app/src/app/components/backend/TeamPage.tsx`, `src/app-shell/onboarding/essentials.ts` | Self-contained shell feature. |
| L135 Seat/permission blockers are surfaced in onboarding follow-up | A | `apps/app-shell-app/src/app/components/LaunchpadPage.tsx`, `ProfilePage.appHub.ts` | `canInviteSeats` exists in entitlements; `seat` = 0 hits in ProfilePage. |
| L144 Every recommended first-task destination consumes `onboarding`, `goal`, and `task` query params | A | `apps/app-shell-app/src/app-shell/onboarding/OnboardingMilestoneLink.tsx` + each app's first-task page | Shell already emits the params. |
| L146 Every first-run empty state has one primary next action tied to the activation event | A | sibling app empty states | Pairs with L93-L99. |
| L148 Empty-state behavior is covered by browser smoke tests for the onboarding return path | A | new e2e spec | Authoring A, run B/ci. |
| L163 D1/D7 retention signals are implemented | A | `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/**` | New `d1_returned` / `d7_returned` events. |
| L165 Activation funnel metrics are visible in a product/admin surface | A | `apps/app-shell-app/src/app/api/admin/**` + an admin page | Backend summary endpoint exists. Same as v0.1 L157. |
| L167 Client and backend event names are normalized | A | `apps/app-shell-app/src/app/observability/platform-events.ts`, backend profile event catalog | `shell.onboarding.*` vs `onboarding.activated`. |
| L174 Welcome email or in-app welcome message is tied to onboarding state | A | `services/App-Shell/.../TransactionalEmailService` | |
| L176 Drop-off reminders are tied to deferred or draft-saved onboarding | A | same | |
| L178 Post-activation education is sequenced by selected workspace and first action | A | same | |
| L189 Onboarding and Launchpad explain entitlement blockers for the selected workspace | A | `LaunchpadPage.tsx`, `checklist-state.ts` | Pairs with L135. |
| L200 Support/admin can inspect a user's onboarding step state without querying raw tables | F | `apps/app-shell-app/src/app/components/backend/TeamSecurityPanel.tsx`, `/backend/organization-admin/support-lookup` | Data-gap L215 `[x]` + v0.1 L136 `[x]`. Duplicate. |
| L202 Admin can manually reset or resume onboarding for a user | A | `apps/app-shell-app/src/app/api/admin/**`, backend profile controller | Same as v0.1 L156. |
| L207 Unit tests cover allowed workspace parity between frontend shell app IDs and backend `Onboardin | A | `apps/app-shell-app/src/app-shell/onboarding/essentials.test.ts` | Pairs directly with L55; the test file already exists. Very cheap. |
| L208 Unit tests cover `profile_completed` versus `activated` routing behavior | A | `essentials.test.ts` / `LaunchpadPage.onboarding.test.ts` | |
| L209 Unit tests cover defer/resume behavior and ensure defer does not set `onboarded = true` | A | `essentials.test.ts` | |
| L210 Unit tests cover team invite prefill or conversion once implemented | A | `essentials.test.ts` | Gated on L133. |
| L211 Browser smoke test covers checkout/order context into onboarding | B/ci | new e2e spec | |
| L212 Browser smoke test covers onboarding completion into Launchpad with recommended workspace highl | B/ci | new e2e spec | |
| L213 Browser smoke test covers first-task click and backend activation | B/ci | new e2e spec | |
| L214 Browser smoke test covers a deferred user returning to onboarding from Launchpad | B/ci | new e2e spec | |
| L215 Browser smoke test covers mobile layout for onboarding, Launchpad setup checklist, and post-onb | B/ci | new e2e spec | |

A-row file footprint:
`services/App-Shell/.../profile/OnboardingWorkspace.kt` (L55);
`apps/app-shell-app/src/app-shell/onboarding/essentials.ts` + `essentials.test.ts` (L55, L133, L207-L210);
`apps/app-shell-app/src/app/components/OnboardingPage.tsx` (L57, L74) — HOT;
`apps/app-shell-app/src/app/components/backend/TeamPage.tsx` (L133);
`apps/app-shell-app/src/app/components/LaunchpadPage.tsx` + `launchpad/checklist-state.ts` (L135, L189) — HOT;
`apps/app-shell-app/src/app-shell/onboarding/OnboardingMilestoneLink.tsx` (L144);
`apps/app-shell-app/src/app/observability/platform-events.ts` (L167);
`apps/app-shell-app/src/app/api/admin/**` (L165, L202);
`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/**` (L163, L174-L178, L202);
sibling apps `apps/{finance,customer-success,legal,product}-app/**` (L93-L99, L146).

---

## .agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/user-profile-page-benchmark-checklist.md

37 open (0/37). A=18 B=0 C=0 D=0 E=5 F=14.
Evidence base: `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx` (**5938 lines**),
`ProfilePage.appHub.ts` (566), `ProfilePage.layout.test.ts`, `ProfilePage.appHub.test.ts`,
entry `apps/app-shell-app/src/app/profile/page.tsx` (90 lines). Grep counts cited per row.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| L7 `account`: Keep editable personal identity fields together: preferred name, avatar/photo, primary | A | `ProfilePage.tsx` | Mostly present (avatar 5, phone 26, timeZone 16, language 14, bio 18, joined 12) but **`jobTitle` = 0 hits**. Add the missing field → then F. |
| L8 `account`: Distinguish self-managed profile fields from org-managed company fields and link to th | A | `ProfilePage.tsx`, `CompanySettingsPanel.tsx` | `readOnly`/`viewOnly` = 0 hits; 64 `disabled` — exactly the "ambiguous disabled inputs" the row warns against. |
| L9 `account`: Support a real avatar/photo flow rather than initials-only fallback | F | `ProfilePage.tsx` (avatar ×5) | Confirm it is an upload flow, not initials, then flip. |
| L10 `account` and `apps`: Show profile completeness or setup-health status for missing identity field | A | `ProfilePage.appHub.ts` (models `gap`), `ProfilePage.tsx` | **`completeness` = 0 hits.** Extend appHub readiness to identity completeness. |
| L13 `account`: Make email verification state prominent beside the primary email and keep resend veri | F | `ProfilePage.tsx` (emailVerified ×8, resend ×11) | Present; confirm inline placement then flip. |
| L14 `account`: Keep password change gated by current-password re-auth and explain minimum password/s | F | `ProfilePage.tsx` (currentPassword ×6), `account-security-policy.test.ts` | Present and policy-documented. |
| L15 `account`: Expose session visibility with device, browser, IP/location, last-seen detail, per-se | F | `ProfilePage.tsx` (sessions ×17, revoke ×7, signOutOther ×4) | Present; verify device/IP/last-seen columns. |
| L16 `account`: Offer MFA as a ladder of trust controls: email code, authenticator app, recovery code | A | `ProfilePage.tsx` | recoveryCodes ×10 present; **`passkey` = 0 hits** → "stronger methods" half missing. Same as v0.1 L160. |
| L17 `account`: Explain deactivation versus permanent deletion, required confirmations, ownership blo | F | `ProfilePage.tsx` (deactivat ×29, delete ×27, confirm ×28) | Present. |
| L20 `notifications`: Separate notification channels, content preview, do-not-disturb scheduling, and | F | `ProfilePage.tsx` (doNotDisturb ×4), section :181 | Verify channel/preview/timing split. |
| L21 `appearance`: Keep theme, density, font, accent, animation, and system-follow behavior in one co | F | `ProfilePage.tsx` (density ×5, accent ×30), section :182 | Present. |
| L22 `privacy`: Separate presence and visibility controls from data collection and third-party sharin | A | `ProfilePage.tsx` (:183) | Section exists; the *separation* requirement needs restructure/verification. |
| L23 `communications`: Keep message-composition, media-handling, and retention behavior distinct from | F | `ProfilePage.tsx` (:185) | Section exists and is distinct from `notifications`. |
| L24 `account` and `notifications`: Make locale, time zone, and notification timing defaults predicta | A | `ProfilePage.tsx` | `locale` only 2 hits vs `timeZone` 16 — locale handling is thin. |
| L25 `apps`: Keep app-specific preference dependencies visible from the app hub so users can see whic | F | `ProfilePage.appHub.ts` | The hub is explicitly a remediation surface with gap modelling. |
| L28 `account`: Show current organization, workspace, role, and key permissions without sending the u | F | `ProfilePage.tsx` (organizationName ×5, workspaceName ×4, role ×50, permission ×27) | Present. |
| L29 `account` and `team`: Support multi-org or multi-workspace context switching with clear ownershi | A | `AccountSwitcherContainer.tsx`, `ProfilePage.tsx` | Switcher exists; ownership-boundary clarity for invites/notifications/billing missing. |
| L30 `contacts` and `billing`: Clarify when another person owns billing or project-contact data and w | A | `ProfilePage.tsx` (:186, :187) | `readOnly`/`viewOnly` = 0 hits → view-only explanation absent. |
| L31 `account`: Make guest, member, admin, owner, and restricted-role differences visible anywhere th | A | `ProfilePage.tsx` | Roles referenced (50) but editability-difference messaging unverified/absent. |
| L34 `integrations`: Show per-provider connection state, credential presence, owner scope, sync healt | A | `ProfileIntegrationsWorkspace.tsx` | **`syncHealth` = 0, `lastSync` = 0 hits.** Sync health + last status missing. |
| L35 `integrations`: Make reconnect, re-auth, revoke, and credential rotation first-class flows | A | `ProfileIntegrationsWorkspace.tsx` | `reconnect` = 1 hit only; rotation not modelled. |
| L36 `integrations` and `notifications`: Allow sync frequency and integration-driven notification con | A | `ProfileIntegrationsWorkspace.tsx` | Not present. |
| L37 `apps`: Keep downstream-app blockers explicit when profile data, contact ownership, or missing i | F | `ProfilePage.appHub.ts` | App cards already model readiness/gaps. |
| L40 `billing`: Separate personal identity editing from organization billing data, payment method, in | F | `ProfilePage.tsx` (invoice ×22, paymentMethod ×32), `PaymentProviderSettingsPanel.tsx` | Separate `billing` section (:187). |
| L41 `billing`: Make plan or tier visibility obvious and state who can manage billing versus who only | A | `ProfilePage.tsx` (planTier ×16) | Tier visible; manage-vs-read-only absent (`readOnly` = 0). |
| L42 `billing`: Explain downgrade or cancel semantics clearly, including immediate feature impact, re | A | `ProfilePage.tsx` (downgrade ×3, cancel ×28) | Thin on downgrade semantics. |
| L43 `account`: Prevent destructive account deletion when billing, technical-contact, or managed-acco | A | `ProfilePage.tsx`, backend profile controller | Ownership-reassignment blocker not evidenced. |
| L46 All sections: Show clear save confirmation, section-specific success/error copy, and last-update | A | `ProfilePage.tsx`, `profileErrorMessage.ts` | **`lastUpdated` = 0 hits** → provenance detail missing. |
| L47 All mutable fields: Validate inline, preserve unsaved edits, and explain dependency failures suc | A | `ProfilePage.tsx` | **`aria-invalid` = 0 and `role="alert"` = 0 hits across 5938 lines**, while `AuthPage.accessibility.test.ts` already asserts both for auth pages. Strong, cheap, verifiable. |
| L48 All sections: Provide section-specific loading, empty, and degraded states for sessions, invoice | A | `ProfilePage.tsx` | `degraded` = 1, `unavailable` = 11, `Loading` = 14, `empty` = 15 across 9 sections → uneven; likely a generic banner in places. |
| L49 All destructive or permissioned mutations: Require explicit confirmation and reflect whether the | F | `ProfilePage.tsx` (confirm ×28) | Confirmation present; "audited/reversible/org-blocked" labelling is the delta. |
| L50 `apps` and all settings sections: Preserve one-click remediation links from blocker states back | F | `ProfilePage.appHub.ts` | The hub's stated purpose. |
| L53 Frontend entry remains `apps/app-shell-next/src/app/profile/page.tsx`, and the checklist continu | E | — | **STALE PATH.** Real entry is `apps/app-shell-app/src/app/profile/page.tsx` (verified). All 9 sections verified at `ProfilePage.tsx:179-187`. Rewrite the row's path; do not flip. |
| L54 Profile identity and onboarding-backed account fields remain owned by `/backend/profile` in `ser | E | — | Substantively true but part of the same stale-path block; reconcile as a unit. |
| L55 Personal notification, privacy, appearance, communications, and security preference state remain | E | — | Same. |
| L56 Route ownership stays aligned with `services/App-Shell/app-shell/ROUTE_AUDIT.md` | E | `services/App-Shell/app-shell/ROUTE_AUDIT.md` | Same; verify the audit still lists both surfaces. |
| L57 Future profile improvements continue to respect repo boundaries: no cross-app imports, no new ro | E | — | **STALE PATH** (`apps/app-shell-next`) and a standing rule, not a task. Retire. |

A-row file footprint: **`apps/app-shell-app/src/app/components/backend/ProfilePage.tsx` (5938 lines)
dominates this entire checklist**, plus `ProfilePage.appHub.ts`, `ProfileIntegrationsWorkspace.tsx`,
`AccountSwitcherContainer.tsx`, `CompanySettingsPanel.tsx`, `PaymentProviderSettingsPanel.tsx`,
`profileErrorMessage.ts`. **Conductor warning: give ProfilePage.tsx to ONE implementer.** It is also
claimed by v0.1 L64 (step-up auth), L159 (entitlement-blocker UX), and L160 (passkey) — serialize.

---

## .agents/Scrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md

47 line-start open (+3 indented). Line-start: A=0 B=4 C=2 D=41 E=0 F=0. Indented: A=1 B=2.
**41 of 47 line-start rows (87%) are D**, inside
`<!-- checklist-refresh:verification-follow-up:start -->` … `:end -->` (lines 231-275).

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| L90 A single automated launch gate proves auth, onboarding, registry, app entry, real data, local wo | B/cs | `scripts/quality/check-app-shell-data-readiness.mjs` | Static gate exits `0`; needs an authenticated `--require-runtime` pass from THIS checkout's shell. |
| L140 Confirm visible app registry access is enforced by backend-derived claims, not only frontend hi | B/cs | `apps/app-shell-app/src/lib/workspaceRegistry.ts`, `src/app/proxy.ts` | Local matrix covered by tests; live cross-tenant object/API denial outstanding. |
| L143 Confirm provider/backend entitlement state updates if checkout is enabled | C | — | Provider. |
| L168 Gate entitlement and direct URL denial | B/cs | `check-app-shell-data-readiness.mjs`, `proxy.test.ts` | Local decision matrix green; live host/provider proof outstanding. |
| L183 CRM: replace or hide mock-backed CRM surfaces; prove core boot, contacts, companies, documents, | B/cs | `apps/crm-app/**`, shell CRM routes | CRM promoted into v0.1; needs authenticated integrated runtime. |
| L186 (indented) 2026-07-18 CRM document-load pass: cover document list/detail loading with a focused | A | `apps/crm-app/src/features/documents/**` + a focused test | "focused regression test in the exact checkout" — pure code work, no runtime. Best A row in this file. |
| L187 (indented) 2026-07-18 CRM document-load pass: prove authenticated document list/detail API resp | B/cs | CRM backend routes | "against the exact checkout's backend" — explicitly blocked by the mount. |
| L188 (indented) 2026-07-18 CRM document-load pass: prove browser-visible `/crm/documents` list and o | B/cs | — | Same. NOTE: L185 (`[x]`) recorded the mount as `59a2b3d0...`; today it is `f03bf72e...` — the container has been re-pointed twice and never at a working checkout. |
| L189 Projects: replace or hide seeded project models; prove project state, summary, artifacts, GitHu | C | — | Residual gap is GitHub (`projects.github.enabled` + credentials) and a production-user delivery round trip. |
| L234-L274 (41 rows) `Recheck verifier Unknown/Missing for line NN: …` | D ×41 | `bun run checklists:refresh`; parent rows in this same file | **DO NOT HAND-FLIP** (shell.final.md Proof Rules :165). Diagnosis: most read `Missing path: backend/session/check` / `backend/profile` / `backend/app-domains` — the verifier resolves those as **file** paths but they are **URL** paths. Owner action = edit each parent row's evidence text to cite real repo files (e.g. `apps/app-shell-app/src/lib/auth/micronautSession.ts`, `services/App-Shell/app-shell/.../profile/ProfileController.kt`) instead of URL strings, then re-run `checklists:refresh`. **Risk:** `APP_LOADING_EXPERIENCE_CHECKLIST.md:129-130` records the refresh hanging >10 min twice, while `shell.final.md:41` claims it ran clean 2026-07-26. Resolve before promising these 41 rows. |

A-row file footprint: `apps/crm-app/src/features/documents/**` + a focused test (L186 only).

---

### Handoff

Top 8 A/B/F rows by value and confidence. All verified today against the filesystem.

1. **F — `onboarding-completeness:77/118/120/122` + `APP_SHELL_V0_1:77` (5 rows, one citation batch).**
   Target: `apps/app-shell-app/src/app/launchpad/checklist-state.ts` (:42-48, :91-103, :110-112, :170-183).
   Launchpad checklist completion **is** backed by `/backend/team/overview`,
   `/backend/chat/settings/integrations`, and `/backend/profile/onboarding/activity`. Five open rows
   still claim it is hardcoded. Flippable today; zero code change.

2. **A — frontend/backend onboarding workspace parity** (`onboarding:55`, `V0_1:73`, `onboarding:207`).
   Targets: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingWorkspace.kt`,
   `apps/app-shell-app/src/app-shell/onboarding/essentials.ts` (:82, :230),
   `apps/app-shell-app/src/app-shell/onboarding/essentials.test.ts`.
   Backend keeps only chat/crm/projects/finance/creative/sandbox; frontend offers legal/game/tech.
   H5 approved 1:1 parity. Closes 3 rows. Backend-builder then frontend-builder, test with it.

3. **A — wire or delete `/backend/profile/onboarding/progress`** (`onboarding:74`).
   Targets: `apps/app-shell-app/src/app/components/OnboardingPage.tsx`; endpoint
   `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/ProfileController.kt:82`.
   Endpoint has **zero** frontend callers. Decide wire-vs-remove; either closes the row.

4. **A — first-action activation hooks for Finance / Customer Success / Legal / Product**
   (`onboarding:93/95/97/99`, `V0_1:79`). Targets: `apps/finance-app/**`,
   `apps/customer-success-app/**`, `apps/legal-app/**`, `apps/product-app/**`; helper
   `apps/app-shell-app/src/app-shell/onboarding/activateOnboarding.ts`.
   `rg activateOnboarding\(` finds only chat/crm/projects/creative. Closes 5 rows across 4 disjoint
   app dirs → parallelizable to 4 implementers.

5. **A — loading tone selectors for `success`, `legal`, `product`**
   (`APP_LOADING:96`, strategy-exec `:70`, strategy-exec `:112`).
   Target: `libraries/platform/app-shell/src/style/workspace-loading.css`
   (`[data-tone="chat"]`:332, `"crm"`:340, `"finance"`:344 — the three named tones absent).
   Single file, no runtime. Closes 3 duplicate rows.

6. **A — ProfilePage inline validation + error semantics** (`user-profile:47`, feeds `:46`, `:48`).
   Target: `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`.
   `aria-invalid` = 0 and `role="alert"` = 0 across 5938 lines, while
   `AuthPage.accessibility.test.ts` already asserts both for auth pages. Add + lock with a test.
   **Serialize ProfilePage.tsx** — also claimed by `V0_1:64`, `:159`, `:160`.

7. **B/ci — run `bun run test:e2e:app-shell` from this checkout, AFTER freeing `:3000`**
   (`HUMAN_BLOCKERS S1:23`, `V0_1:122`, `V0_1:96`, `APP_LOADING:179`, strategy-exec `:27`).
   Targets: `scripts/testing/playwright.app-shell.config.ts` (`:5` SHELL_PORT=3000, `:8`
   `reuseExistingServer = !CI`, `:10-25` `turbo run dev --filter=app-shell-app|chat-app|project-management-app`),
   `apps/app-shell-app/platform-ops/scripts/e2e/app-shell-{master,route-state}.spec.ts`.
   The config self-starts dev servers from THIS checkout — but with the stale container holding
   `:3000` and `reuseExistingServer` true, a naive run silently proves the `f03bf72e` build. Stop or
   re-point the container, or override `WA_AAS_E2E_BASE_URL` + port, first. Also re-test the recorded
   Bun-1.3.14 segfault on `loading.test.ts` / `workspace-patterns.test.ts` — 4 weeks old, likely stale.

8. **F — `strategy-exec:34` "confirm `wa-aas-app-shell` is no longer restarting"**, plus
   **A — `V0_1:118` app-local check rerun.**
   `docker ps` today: `wa-aas-app-shell  Up 34 hours`, not restarting → `:34` flippable now with
   today's evidence, independent of the mount question (`:33` stays open and is now disproven with a
   *different* hash, `f03bf72e...`, not the recorded `ea900374...`).
   `V0_1:118` = `bun run --cwd apps/app-shell-app/src/app lint|check-types|test|build`; the
   `game`/`sandbox` build-plan drift it waited on is resolved (data-gap :11). Cheapest row in the group.

### Cross-wave notes for the conductor

- **Do not assign B/cs work to waves 2-5** until `wa-aas-app-shell` is re-pointed at `44ea73db...`
  or `:3000` is freed. The container-independent alternative is `bun run dev:all-apps` from this
  checkout (strategy-exec `:36`) — route browser proof through that.
- **HOT FILES — exactly one implementer each:**
  `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx` (≈21 rows across 2 checklists);
  `libraries/platform/app-shell/src/manifest/subapps.json` (v0.1 `:52` + loading `:82`, `:54`);
  `scripts/quality/check-app-shell-data-readiness.mjs` (v0.1 `:97`, `:124`, data-gap `:90`, `:168`);
  `scripts/repo/check-app-loaders.mjs` (loading `:134`, `:135`, `:139`);
  `apps/app-shell-app/src/app/launchpad/checklist-state.ts` + `components/LaunchpadPage.tsx`;
  `apps/app-shell-app/src/app/components/OnboardingPage.tsx`;
  `apps/app-shell-app/src/app/proxy.ts` (read-mostly here; certain to recur in other waves).
- **Owned by this group, safe as disjoint assignments:**
  `libraries/platform/app-shell/src/style/workspace-loading.css`;
  `services/App-Shell/.../profile/OnboardingWorkspace.kt`;
  `apps/app-shell-app/src/app-shell/onboarding/essentials.ts` + `essentials.test.ts`;
  `apps/{finance,customer-success,legal,product}-app/**` activation hooks;
  `apps/app-shell-app/src/app/tools/**`.
- **Stale-path drift to fix rather than burn down:** `apps/app-shell-next` (gone) still appears in
  `user-profile:53/57`, `FINISH:17`, and the onboarding checklist's source list;
  `apps/crm-tool` → `apps/crm-app`; `apps/project-management` → `apps/project-management-app`;
  `design_system/base/checklists/app-pages/apps/app-shell-app.md` does not exist;
  `apps/app-shell-app/68. Controller` does not exist.
- **Decision drift:** FINISH `:56/:58` and NEXT `:44` say checkout is out of scope (2026-06-06);
  H3 (2026-07-01, newer) says checkout stays visible with manual fulfillment and payment-flow smoke
  required. Reconcile before any checkout row is assigned.
- **Generated-lane risk:** 43 D rows in this group depend on `bun run checklists:refresh` /
  `bun run index:check:write`. One source says the refresh hangs >10 min and never writes; another
  says it ran clean 2026-07-26. Verify the script before promising those rows to anyone.
- **Duplication:** the two loading checklists overlap on ~14 rows (L49/L61, L50/L62, L76/L71,
  L96/L70, L70-L75 vs Phase 5 audits, L100/L79). Assign each pair once and mark the twin.
