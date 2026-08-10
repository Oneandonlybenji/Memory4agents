# Human Shell Blockers — App Shell

Generated: 2026-08-01
Moved 2026-08-01 to `.agents/blocker/apps/app-shell/` (was
`.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/`)
Source lane for the rows below: `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/`
Parent index: [shell.final.md](../../../knowledge-base/Scrolls/apps/Shellscrolls/checklists/shell.final.md)
Canonical taxonomy: [APP_SHELL_V0_1_PRODUCTION_USER_HUMAN_BLOCKERS_CHECKLIST.md](../../../knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_SHELL_V0_1_PRODUCTION_USER_HUMAN_BLOCKERS_CHECKLIST.md)

**This doc does not own any rows.** Every box below restates a row that lives in a
source checklist under the lane above — close it there, not here.

Every App Shell row that **cannot be closed by an agent at any fleet size** — it
needs a human decision, an external credential, provider billing, a deployed
HTTPS host, or manual first-user evidence. Ordered by the shell's own lifecycle,
which is also dependency order: **B0 gates everything below it.**

## How this list was built (and what the number really is)

`shell.final.md` reports **197** open rows matching human/provider/deploy
keywords. That is a keyword upper bound, and auditing it found real false
positives:

| | Rows | |
| --- | ---: | --- |
| Keyword-matched in `shell.final.md` | 197 | the headline number |
| Dropped as false positives | −72 | verification narrative ("Confirmed by reading the real files…"), Tailwind colour debt matched on "production", hydration-shard `PORT-CANDIDATE` rows matched on "provider"/"legal" — all of these are agent-doable code work |
| Dropped as mirror duplicates | −6 | `APP_SHELL_NEXT_WORKING_CHECKLIST.md` is counted three times in the index (live + `current-source/` + `src/app/` copies) |
| **Genuinely human-blocked** | **119** | across 22 files |

**Use 119, not 197**, when planning. The 197 figure in `shell.final.md` is
correct for what it measures (a keyword sweep) but overstates the human-blocked
set by ~40%. The swarm capacity plan's ~1273 agent-closable rows is therefore
*conservative* — the true agent-closable count is closer to 1351.

Two caveats on that 1351: the 78 reclassified rows do **not** all join the freely
parallelizable bespoke lane — a large share are hydration-shard rows that are
runtime-gated, so they join the *serialized* lane instead. Treat the split as
approximate. And the mirror-dedupe figure is exact: `APP_SHELL_NEXT_WORKING_CHECKLIST.md`
contributed 9 rows across its 3 counted copies, deduped to 3.

Status legend: 🔴 blocked · 🟡 decided, follow-through open · 🟢 closed

---

## B0 — Environment and secret store 🔴

**Blocks: everything below.** Nothing else on this list can be proven until the
secret store is populated and the env contract passes.

- **Who acts:** repo owner / ops
- **Source:** `APP_SHELL_V0_1_PRODUCTION_USER_HUMAN_BLOCKERS_CHECKLIST.md:24` (S2);
  `APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md:106-110`;
  `APP_SHELL_FINISH_WORKING_CHECKLIST.md:63`

- [ ] Populate the production/staging secret store: app/API hosts, origins, database, SSH, Caddy, auth, webhook, provider, integration, and rotation entries.
- [ ] Register or intentionally exclude the env keys that currently fail the contract test — `FLYWAY_IMAGE`, `POSTGRES_IMAGE`, App Shell gate host/runtime keys, local subapp host keys, Creative/Postgres container keys, `WA_AAS_BACKEND_CLEAR_KSP_STATE`. Until then `bun test scripts/environment/check-env-contract.test.mjs` fails and S2 cannot be signed off.
- [ ] Run env generation/check/doctor against the v0.1 production target.
- [ ] Confirm the frontend build/runtime receives **no** backend-only or provider-secret values.
- [ ] Confirm secret-rotation steps are current for auth, integration, webhook, provider, and deployment credentials.

**Standing rule (already recorded):** env examples are *contracts only*. Real
values live in the deployment secret store, never in a committed file.

## B1 — Deploy controls and the public HTTPS host 🔴

Without a public HTTPS host, B6/B8/B9 are unprovable — a large share of the
remaining blockers are downstream of this one item.

- **Who acts:** repo owner / ops
- **Source:** `…HUMAN_BLOCKERS…:25` (S3); `…PRODUCTION_USER_CHECKLIST.md:111,112,121`

- [ ] Stand up the public HTTPS App Shell host with real hostnames.
- [ ] Require production-environment approval rules before auto-deploying from `main`.
- [ ] Verify process supervision, health checks, and rollback commands.
- [ ] Rerun the production build wrapper twice in a clean environment.
- [ ] Redeploy app-shell to pick up the proxy fix — live deploy, human decision; stops the ECONNREFUSED spam. (`app-shell-launchpad-observability-admin-logs-2026-07-21.md:52`)

## B2 — Account security policy 🟡

- **Who acts:** owner — **decided 2026-07-01**
- **Decision:** verified email required before protected routes; MFA available but opt-in; fresh-auth/step-up required for MFA and account-security changes.
- **Follow-through:** prove it in the integrated smoke (B8).

## B3 — Onboarding and workspace semantics 🟡

- **Who acts:** owner — **decided 2026-07-01**
- **Decision:** the workspace picker offers only workspace IDs the backend honours 1:1; onboarding completion returns the user to the launchpad.
- **Source:** `…PRODUCTION_USER_CHECKLIST.md:52` (H5 follow-through)

- [ ] Audit the frontend picker option list against backend behaviour and remove/align non-parity entries.
- [ ] Prove the onboarding → launchpad flow in the integrated smoke.

## B4 — First-user app set and entitlement path 🟡

- **Who acts:** owner — **H1 and H3 decided 2026-07-01**
- **H1 decision:** all 10 enabled apps (Chat, CRM, Projects, Finance, Creative, Customer Success, Product, Legal, Game as workspace apps; Tech platform-admin gated).
- **H3 decision:** checkout entry points stay visible and collect payment, but **entitlement activation is manual/admin-granted in v0.1** — no automated webhook fulfilment required for launch.
- **Source:** `…PRODUCTION_USER_CHECKLIST.md:48,85`

- [ ] Approve/confirm the first-user v0.1 app set is still current (`APP_SHELL_DATA_FULLY_WORKING…:240`).
- [ ] Decide per surface — promote / park / delete — for A15–A23 sandbox automation/tools pages. (`app-shell-builders-workflows-checklist-2026-07-10.md:8`)
- [ ] Legal App Shell v0.1 visibility: Legal is not in v0.1 — keep disabled until `/backend/legal`, contract actions, and CRM-owned document/signing links exist.

## B5 — Checkout, billing, and provider evidence 🔴

Narrowed by the H3 decision to **checkout-entry/payment proof**; webhook
idempotency/replay automation is deferred past v0.1.

- **Who acts:** owner (provider accounts + billing) then ops
- **Source:** `…HUMAN_BLOCKERS…:27` (S5); `…PRODUCTION_USER_CHECKLIST.md:86,87,91`; `APP_SHELL_FINISH_WORKING_CHECKLIST.md:56,58`
- **Env keys:** all already exist in `launch/env/dev.env.example` → `SQUARE_*`, `AUTHNET_*`, `STRIPE_*`, `SEZZLE_*`, `PADDLE_*`, `WHOP_*`, `LEADCARAVAN_AUTHNET_*`, `LEADCARAVAN_NMI_*`, `LEADCARAVAN_PAYMENT_PROVIDER`

- [ ] Obtain sandbox credentials for the providers actually in v0.1 scope.
- [ ] Verify pricing, checkout entry, order lookup, checkout success, billing state, and entitlement updates through App Shell-owned routes.
- [ ] Verify provider webhooks use signature validation, idempotency, replay tolerance, fast acknowledgement, and failure observability.
- [ ] Test failed, duplicate, out-of-order, canceled, restored, unpaid, and suspended entitlement states through provider/backend evidence.

## B6 — Real backend runtime evidence from the deployed shell 🔴

- **Who acts:** ops (after B1)
- **Source:** `…HUMAN_BLOCKERS…:26` (S4); `…PRODUCTION_USER_CHECKLIST.md:59,95,99,101,102`

- [ ] Confirm `/backend/session/check` and `/backend/profile` succeed from the deployed shell.
- [ ] Confirm sign in, create account, forgot/reset password, resend verification, email verification, MFA verification, and sign out against the production target.
- [ ] Remove or prove unavailable every silent mock, offline, lab, seed, fixture, or bridge success path in production-user flows.
- [ ] Use real backend data for smoke paths, including `?dataSource=backend`.
- [ ] Verify proxy origin, backend origin, request origin, cookie, CORS, CSRF, and forwarded-header behaviour across local, staging, and production.
- [ ] Reject production startup when local CSRF bypass, dev-admin, test-account elevation, weak auth secrets, insecure session cookies, disabled webhook verification, or unencrypted secrets are present.

## B7 — Observability, support lookup, and rollback 🔴

- **Who acts:** ops
- **Source:** `…HUMAN_BLOCKERS…:28` (S6); `APP_SHELL_DATA_FULLY_WORKING…:269,270,272`
- **Env keys:** *new* — see `WA_AAS_ALERT_*` added to `dev.env.example`

- [ ] Confirm structured logging with redaction of cookies, auth headers, tokens, provider secrets, payment data, and private customer payloads.
- [ ] Add alerts for session-proxy failures, auth spikes, webhook failures, entitlement drift, backend 5xx, app-proxy failures, and first-user activation stalls.
- [ ] Provide support lookup for user/org/workspace/entitlement/onboarding/activation state.
- [ ] Rehearse rollback for shell deploy, backend deploy, routing/proxy config, and bad entitlement state.

## B8 — Manual first-user smoke on the public host 🔴

Irreducibly human — a person must sit down and use the product.

- **Who acts:** a human tester (after B1)
- **Source:** `…HUMAN_BLOCKERS…:29` (S7); `…PRODUCTION_USER_CHECKLIST.md:146,153`

- [ ] Complete create-account or sign-in on the public HTTPS host.
- [ ] Record tester identity, environment, build SHA, route map, app set, browser/device.
- [ ] Capture screenshots, request IDs, logs, and backend state evidence for the release record.
- [ ] Cover auth flow, onboarding, entitlement, app entry, refresh/deep-link/back-forward, signout/signin resume, and negative direct-URL cases.

## B9 — Security and accessibility review 🔴

- **Who acts:** owner / reviewer
- **Source:** `…HUMAN_BLOCKERS…:30` (S8)

- [ ] Verify token-bearing pages, no-store behaviour, analytics/log/referrer token safety, password-manager behaviour, mobile layout, focus handling, status messages, and baseline auth-page accessibility.

## B10 — Integrated shell e2e target 🔴

- **Who acts:** ops / platform
- **Source:** `…HUMAN_BLOCKERS…:23` (S1)

- [ ] Provide an integrated e2e target for `playwright.app-shell.config.ts` including the App Shell proxy plus public front-end routes and subapp surfaces.
- **Carry over from `shell.final.md`:** the `:3000` reuse trap and the stale-build guard. A local run silently attaches to the running container unless the port is freed or `WA_AAS_E2E_BASE_URL` is set.

## B11 — Auto-Meet tool provider credentials 🔴

The largest *new* credential ask. The Auto-Meet lane (11 checklists, spec'd
2026-07-30, **0/90 shards started**) is blocked on four external providers that
have **no env keys anywhere in the repo today**. Placeholders are now added — see
the env section below.

- **Who acts:** owner (provider accounts + billing)

### B11.1 Geocoding provider — `01-geocoding-crm-locations-checklist-2026-07-30.md`
- [ ] Choose a geocoding provider and obtain a key; confirm quota/billing tier.
- [ ] Keep provider keys and raw provider responses **outside App Shell code** (backend/API enrichment only).
- [ ] Handle provider statuses: success, no result, quota/billing, denied, invalid request, retryable unknown.
- **Env keys:** `AUTO_MEET_GEOCODING_PROVIDER`, `AUTO_MEET_GEOCODING_API_KEY`, `AUTO_MEET_GEOCODING_BASE_URL`, `AUTO_MEET_GEOCODING_DAILY_QUOTA`

### B11.2 Calendar free/busy provider — `02-calendar-aware-scheduling-checklist-2026-07-30.md` (7 rows, the densest single file)
- [ ] Add a backend/provider facade for free/busy reads with scoped auth and **no provider key exposure in App Shell**.
- [ ] Verify calendar API behaviour with safe sandbox credentials or a documented provider sandbox mode.
- [ ] Preserve manual/local fallback when provider availability is unavailable.
- **Env keys:** `GOOGLE_CALENDAR_*` already exists (chat OAuth). *New:* `AUTO_MEET_CALENDAR_PROVIDER`, `AUTO_MEET_CALENDAR_FREEBUSY_ENABLED`, plus `MS_GRAPH_CALENDAR_*` for the Microsoft path, which had no keys at all.

### B11.3 Route matrix provider — `06-route-day-builder-checklist-2026-07-30.md`
- [ ] Choose a distance/duration matrix provider; confirm documented element limits.
- **Env keys:** `AUTO_MEET_ROUTE_MATRIX_PROVIDER`, `AUTO_MEET_ROUTE_MATRIX_API_KEY`, `AUTO_MEET_ROUTE_MATRIX_MAX_ELEMENTS`

### B11.4 Map provider — `09-map-list-split-view-checklist-2026-07-30.md`
- [ ] Choose a map provider abstraction (after geocoding is ready).
- [ ] Verify provider key/env handling without exposing map credentials in committed code.
- [ ] **If a client-side map is chosen:** add its domain-scoped public token to `shellSafeKeys` in `env/registry.mjs` explicitly, and note that a `*_PUBLIC_TOKEN` name is *not* caught by `frontendForbiddenPatterns` — so the review has to be manual.
- **Env keys:** `AUTO_MEET_MAP_PROVIDER`, `AUTO_MEET_MAP_STYLE_URL`. **No `NEXT_PUBLIC_*` token key was added** — see the note in `dev.env.example`; defining one would pre-commit to a client-side-token architecture for a provider that has not been chosen.

### B11.5 Outreach consent and compliance — `07`/`08`/`03`
- [ ] **Owner decision:** record provider/compliance notes for SMS, email, phone, and social outreach paths.
- [ ] Keep live provider sends out of scope until consent proof is collected; keep draft generation separate from send execution.
- [ ] Keep provider calendar writes separate until calendar-aware scheduling and consent gates are proven.
- **Env keys:** `AUTO_MEET_OUTREACH_SEND_ENABLED=false`, `AUTO_MEET_CONSENT_PROOF_REQUIRED=true` (both default to the safe value)

## B12 — Content, tone, and app-scope decisions 🟡

Small owner decisions that are cheap but currently block their rows.

- **Source:** `APP_LOADING_EXPERIENCE_CHECKLIST.md:74,76,86,96`; `…STRATEGY_EXECUTION…:50,70,71,73`; `APP_SHELL_NEXT_30_DAY_TOOLTIP…:48,55`

- [ ] Decide whether `success`, `legal`, and `product` need explicit `workspace-loading.css` tone selectors or intentionally inherit shared tone.
- [ ] Add or queue deeper Legal route loading profiles (contracts, compliance, IP, litigation, matters, documents, signing handoffs).
- [ ] Audit Creative loading copy against mock/seed/provider maturity.
- [ ] Confirm loading copy never exposes secrets, tenant IDs, raw backend errors, provider credentials, or internal request payloads.
- [ ] Decide post-purchase tooltip policy (no purchase-oriented tips after successful checkout unless they point to activation/retention).

## B13 — Mock-vs-real ownership decision 🔴

Flagged as *"the dominant theme"* by the platform review and genuinely an owner
call, not a code fix.

- **Source:** `APP_SHELL_PLATFORM_CHECKLIST_2026-07-23.md:48,53`; `APP_SHELL_CORE_CHECKLIST_2026-07-23.md:67`

- [ ] **H1 (High):** `platform/control-plane-services/src/{identity,organizations,webhooks,workflows}.ts` expose hardcoded in-memory data through production-grade contracts. Decide: implement, or label as demo and gate out of production.
- [ ] Decide the same for the workspace-ui data layer (H4).
- [ ] Accept or reject the standing constraint that tenancy, billing, workflow, webhook, and integration correctness is **not verifiable from App Shell code alone** — it depends on `/backend/*`.

---

## Env var placeholders added for these blockers

Added to **`launch/env/dev.env.example`** — the committed template that is "the
source of truth for WHICH vars exist in dev". Every key is blank/optional per
that file's convention, so adding them changes no runtime behaviour: a blank key
leaves the integration inert.

**Why there and not `env/registry.mjs`:** `dev.env.example` is a deliberately
separate layer (its own header says it uses the bare names the backend binds, not
the registry's `INTEGRATION_*` deployment-manifest names). Verified empirically —
37 of its 240 keys are absent from `registry.mjs` and no script cross-validates
the two. Adding here therefore **cannot** worsen the already-failing
`check-env-contract.test.mjs` that blocks B0. Confirmed after the edit:
`node scripts/environment/generate-env-contracts.mjs --check` still exits 0.

### The "no provider keys in App Shell" rule is enforced, not aspirational

Checklists `01:8` and `02:8` require provider keys to stay out of App Shell code.
Verified in `env/registry.mjs` + `scripts/environment/env-runtime.mjs` that the
new secret placeholders are **double-blocked** from the shell runtime:

1. The `app-shell` env target is **allowlist-based** — `allowedFileKeys: shellSafeKeys`
   (`registry.mjs:1940`). None of the new keys are in that list, so they never load.
2. `forbiddenPatterns` are **actively deleted** from the loaded env
   (`env-runtime.mjs:127-132`, `delete env[key]`). `AUTO_MEET_GEOCODING_API_KEY`,
   `AUTO_MEET_ROUTE_MATRIX_API_KEY` and `MS_GRAPH_CALENDAR_CLIENT_SECRET` all match
   `/_(API_KEY|SECRET|…)$/` and are stripped even if someone allowlists them.

**Known guard gap (not introduced here):** the pattern list matches `_API_KEY`,
`_API_TOKEN`, `_AUTH_TOKEN`, `_ACCESS_TOKEN`, `_SECRET`, `_SIGNING_KEY`,
`_PRIVATE_KEY`, `_PASSWORD` — but **not a bare `_TOKEN` suffix**. A key named
`NEXT_PUBLIC_FOO_TOKEN` holding a real secret would pass. Worth tightening when
B9's security review runs.

| Block | Keys | Blocker |
| --- | --- | --- |
| Auto-Meet geocoding | `AUTO_MEET_GEOCODING_{PROVIDER,API_KEY,BASE_URL,DAILY_QUOTA}` | B11.1 |
| Auto-Meet calendar | `AUTO_MEET_CALENDAR_{PROVIDER,FREEBUSY_ENABLED}`, `MS_GRAPH_CALENDAR_{TENANT_ID,CLIENT_ID,CLIENT_SECRET,SCOPE}` | B11.2 |
| Auto-Meet route matrix | `AUTO_MEET_ROUTE_MATRIX_{PROVIDER,API_KEY,MAX_ELEMENTS}` | B11.3 |
| Auto-Meet map | `AUTO_MEET_MAP_{PROVIDER,STYLE_URL}`, `NEXT_PUBLIC_AUTO_MEET_MAP_PUBLIC_TOKEN` | B11.4 |
| Auto-Meet consent | `AUTO_MEET_OUTREACH_SEND_ENABLED`, `AUTO_MEET_CONSENT_PROOF_REQUIRED` | B11.5 |
| v0.1 public host | `WA_AAS_PUBLIC_APP_HTTPS_HOST`, `WA_AAS_PUBLIC_API_HTTPS_HOST`, `WA_AAS_DEPLOY_{SSH_TARGET,APPROVAL_REQUIRED}`, `WA_AAS_CADDY_ADMIN_URL` | B0, B1 |
| Observability | `WA_AAS_ALERT_{WEBHOOK_URL,ENABLED}`, `WA_AAS_LOG_REDACTION_ENABLED` | B7 |
| First-user smoke | `WA_AAS_SMOKE_{TESTER_ID,BUILD_SHA,BASE_URL}` | B8 |

Checkout/payment keys for **B5 already existed** and were not duplicated.

## Rules carried from `shell.final.md`

- Source review does not close runtime, browser, public-host, provider, or control-plane rows.
- Static guards (`quality:shell`, app-local `check-types`) do not prove authenticated data or cross-tenant denial.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
