# Projects App Shell Production Feature Checklist

Last reviewed: 2026-08-03

Goal: finish every customer-facing Projects feature for production while keeping App Shell as the source of truth for auth, onboarding, billing, payment status, app access, and permission claims.

> **Path drift fixed 2026-08-03.** Rows below previously said `apps/app-shell-next/...`.
> That directory does not exist; the App Shell frontend owner is `apps/app-shell-app`
> (`ls apps/` → no `app-shell-next`). Paths corrected in place per CLAUDE.md
> "trust the filesystem".

> **Runtime-evidence caveat (2026-08-03).** The containers on `:3000`/`:8080` serve a
> 2026-08-02 build (`.next` is a named volume, not the bind mount). Every flip in this
> pass is **source- or test-based**, not runtime-probed. Rows that need an authenticated
> session or a rebuilt runtime are left open and say so.

## P0-08 parallel-system audit (2026-08-03)

Sweep of every non-shell app for a parallel login, checkout, billing portal,
subscription, or entitlement system. Test applied to each hit: *does this code
decide or mutate the tenant's own access/plan/payment state, or does it only read
App Shell session claims and link to App Shell hrefs?* Second case is compliant.
Product data about the tenant's own **customers** (finance merchants/payfac,
legal contracts, product-catalog prices) is out of scope and was dropped.

**Absence proof (the strongest single result):**
`find apps -name 'route.ts' | grep -v app-shell-app | wc -l` → **0**.
No non-shell app has a single API route handler, so no parallel login, checkout,
webhook, session, or billing endpoint exists anywhere outside App Shell.

**Violations found:**

1. **Parallel login — `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/AuthScreen.tsx:13`**
   Email + password form with `// Mock login - in production, this would validate with Supabase`
   (`AuthScreen.tsx:20`), gating the whole surface at `.../src/app/App.tsx:9`
   (`return <AuthScreen onLogin={setUser} />`). The directory is a bun workspace
   package (matches the root glob `apps/*/*/src/app`) with its own `next dev` /
   `next build` scripts. It is registered as a vendored prototype at
   `scripts/tools/generate-prototype-library-index.mjs:37` and
   `scripts/tools/migrate-vite-to-next.mjs:13`, and is not referenced by any
   `launch/` planner. **Not fixed** — see follow-up row under Ownership Rules.
2. **Divergent parallel entitlement resolution — `apps/chat-app/src/app/logic/chatEntitlements.ts` (pre-fix line 11-17)**
   Chat kept `ACTIVE_BILLING_ACCESS_STATUSES = {active, trial, trialing, workspace, verified}`
   while App Shell's canonical set (`apps/app-shell-app/src/lib/entitlements.ts:2`, pre-fix)
   was `{active, trialing, grace, comped}`. A `grace` or `comped` workspace was
   **entitled by App Shell and denied paid-channel sends by Chat**. Worse, Chat's
   own second evaluator `apps/chat-app/src/features/billing/gate.ts:199` let the
   same session through as `ready`, so two Chat-local evaluators disagreed with
   each other and with the owner. **FIXED this pass** (see Entitlements section).
3. **Hand-mirrored plan catalog — `apps/chat-app/src/features/billing/plans.ts:39-110`**
   Chat owns a full plan/price catalog (`monthlyPriceCents` 2_900 / 9_900 / 29_900,
   `yearlyPriceCents` 29_000 / 99_000 / 299_000) that mirrors App Shell
   `apps/app-shell-app/src/lib/products.ts:24-48` (`$29/$290`, `$99/$990`,
   `$299/$2990`). Prices match exactly **today**; nothing keeps them in sync.
   **Not fixed** (behaviour-changing; Chat also adds a `free` tier and usage
   limits App Shell does not model) — follow-up row below.
4. **Stub surfaces claiming App Shell auth/checkout paths — `apps/front-end/src/app/PublicRoute.tsx:23-33`**
   `ROUTE_TITLES` claims `/login`, `/sign-in`, `/create-account`, `/forgot-password`,
   `/reset-password`, `/verify-email`, `/auth/callback`, `/cart`, `/checkout`,
   `/checkout/success`, and the catch-all `apps/front-end/src/app/[...path]/page.next.tsx`
   renders a title-only placeholder for them. `apps/front-end/src/app/next.config.ts`
   redirects only the workspace/app prefixes (`/workspace`, `/tools/*`, `/success`,
   `/creative`, `/product`, `/legal`, `/sandbox`, `/tech`) back to App Shell — the
   auth and checkout paths are **not** in `appShellRouteRedirectPrefixes`. No auth
   or checkout *logic* lives there (compliant on the P0-08 test), but a visitor
   reaching `/login` or `/checkout` on that runtime gets a dead-end stub instead of
   App Shell. **Not fixed** — follow-up row below.

**Cleared as compliant (sweep was exhaustive, so recording the negatives):**

- `apps/chat-app/src/app/api/backend/proxy.ts` — forwarding facade only. Enforces
  method + route allowlist + CSRF, then forwards the caller's App Shell session
  cookie; the documented auth model at `proxy.ts:205-209` states authentication,
  authorization, and tenant scoping are enforced by the backend. `Set-Cookie` at
  `:188,196` re-emits backend cookies, it does not mint them.
- `apps/chat-app/src/features/billing/page.ts:68-76,156-210` — every billing action
  (`upgrade`, `downgrade`, `cancel`, `resume`, `update-payment-method`, `invoices`,
  `open-billing-portal`) resolves to `APP_SHELL_BILLING_ACTION_HREFS`, i.e.
  `/profile?section=billing&…`. No local portal, no local mutation.
- `apps/creative-app/src/app/billing-scope.ts:1-6` — explicitly scoped out:
  `checkoutProviderDecision: "unchosen"`, `profileBillingDestination: "/profile?section=billing"`,
  `recurringSubscriptionLifecycle: "scoped_out_until_checkout_provider_is_chosen"`.
- `apps/product-app/src/app/route-registry.ts:608-612` — documented decision that
  storefront/cart/checkout "do not belong in Product app navigation; public commerce
  stays in the public frontend/checkout boundary."
- `apps/product-app/product_pages/ProductPricingPage.tsx` — the tenant's own product
  catalog prices, not WA-AAS plan pricing.
- `apps/finance-app/**` (`stripe`/`paypal`/`payfac`/`merchant` hits) and
  `apps/legal-app/**` (`subscription` in contract models) — product data about the
  tenant's customers, not the tenant's own billing.
- `apps/project-management-app/**` — no login, checkout, billing portal, or
  subscription code of any kind; its only entitlement copy was removed this pass.

## Ownership Rules

- [x] App Shell owns authentication, session cookies, email verification, MFA state, onboarding gates, checkout entry, checkout success, billing settings, and app registry navigation. — verified 2026-08-03 at source: App Shell holds the only auth handlers (`apps/app-shell-app/src/app/api/auth/{login,signup,logout,csrf,verify-email,verify-login-code,forgot-password,reset-password,resend-confirmation,mobile-token}/route.ts`), the only session route (`api/identity/session/route.ts`), the only checkout initiators (`api/{paddle,square,sezzle,whop,authorizenet}/checkout/route.ts`, `api/offer/[recordKey]/checkout/route.ts`), and the `/login`, `/onboarding`, `/verify-email`, `/profile` pages. `find apps -name route.ts | grep -v app-shell-app` → 0 results, so no other app can own any of these. **Scope of this flip:** ownership of the auth/checkout/billing *logic* is exclusive to App Shell — that is what this row asserts and it is true. It is NOT contradicted by violation 4 above: `apps/front-end` renders title-only stubs at `/login` and `/checkout` with no auth or checkout logic of any kind, and that routing gap is tracked as its own open follow-up row below rather than by re-opening this one.
- [ ] App Shell backend owns payment provider webhooks, order records, subscription state, invoice records, organization billing settings, and session entitlement claims. — PARTIAL 2026-08-03: order/subscription/invoice/billing-settings/entitlement-claim ownership is proven (`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/billing/{OrganizationBillingController,OrganizationBillingService,OrganizationBillingRepository,OrganizationSubscriptionRepository,SubscriptionModels}.kt`; session claims minted at `.../access/AccessModels.kt:74-93`). **Payment provider webhooks do not exist yet**: `grep -rn 'fun.*[Ww]ebhook' services/App-Shell/app-shell/src/main/kotlin/chat/gateway/billing/` → no matches, and the Next provider dirs contain only `checkout/route.ts` (no receiver). Row stays open on the webhook clause; see row under App Shell Billing And Payment.
- [x] Projects owns project-management product behavior after App Shell has authenticated the user and granted Projects access. — verified 2026-08-03: `apps/project-management-app/src/app/permissions.ts:1-2` consumes `CurrentUserSession` and the canonical entitlement predicate from `@wa-aas/static-server/*` (App Shell-owned platform package) and derives read/write/manage from shell claims only; Projects owns no identity, session, or billing code.
- [x] Projects must not implement a parallel login, checkout, subscription, billing portal, or standalone entitlement system. — verified 2026-08-03 by the P0-08 audit above. Projects has zero `route.ts`, zero auth/password/checkout/billing-portal code, and its last standalone entitlement copy (`PROJECTS_PAID_PLAN_TIERS` / `PROJECTS_ENTITLED_ACCESS_STATUSES` in `permissions.ts`) was deleted this pass in favour of `hasPaidWorkspaceEntitlement` from `@wa-aas/static-server/entitlements`. `bun test permissions.test.ts` → 9 pass. **Note: this row is Projects-scoped; the P0-08 rollup is NOT closed — see the two unfixed violations below.**
- [ ] FOLLOW-UP (P0-08 violation 1): remove or shell-integrate the parallel login gate in `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/AuthScreen.tsx:13` + `.../src/app/App.tsx:9`. It is a bun workspace package with its own `next build`, so it can be built and served with a mock email/password auth that names Supabase as the intended provider. Either delete the package from the workspace globs (it is only registered as a prototype at `scripts/tools/generate-prototype-library-index.mjs:37`) or replace `AuthScreen` with App Shell session consumption. Not fixed this pass: deleting a workspace package and rewiring a vendored prototype is outside a surgical entitlement fix.
- [ ] FOLLOW-UP (P0-08 violation 3): collapse the hand-mirrored Chat plan catalog `apps/chat-app/src/features/billing/plans.ts:39-110` onto App Shell `apps/app-shell-app/src/lib/products.ts:24-48`. Prices agree exactly today (2_900/29_000, 9_900/99_000, 29_900/299_000 cents vs 29/290, 99/990, 299/2990 dollars) but nothing enforces it. Blocked on App Shell first modelling the `free` tier, seat counts, and usage limits Chat needs, so this is a product decision, not a mechanical move.
- [ ] FOLLOW-UP (P0-08 violation 4): make `apps/front-end` hand `/login`, `/sign-in`, `/create-account`, `/forgot-password`, `/reset-password`, `/verify-email`, `/auth/callback`, `/cart`, `/checkout`, `/checkout/success` back to App Shell instead of rendering title-only stubs. Add them to `appShellRouteRedirectPrefixes` in `apps/front-end/src/app/next.config.ts` (which today redirects only `/workspace`, `/tools/*` and the app prefixes) and extend `apps/front-end/src/app/port-routing.test.ts` to assert it. Not fixed this pass: `apps/front-end` is outside this lane's code area and the redirect target origin is deployment-dependent.
- [x] Projects frontend may disable controls for read-only users, but backend Projects APIs must enforce the same read/write/manage rules independently. — verified 2026-08-03: frontend gate `getProjectsWriteControlState` / `resolveProjectsWorkspacePermissions` in `apps/project-management-app/src/app/permissions.ts`; the independent backend gate is `services/chat/chat-gateway/src/.../projects/ProjectsAccessPolicy` proven by `ProjectsAccessPolicyTest` (gradle evidence recorded on the Entitlements rows below, 2026-06-06).

## App Shell Auth And Onboarding

- [x] Confirm App Shell `/login`, session cookie, `/backend/session/check`, and `/backend/profile` are the only production auth/bootstrap path for `/projects/`. — verified 2026-08-03 at source: Projects has no auth or session code and no API routes; it bootstraps through the App Shell-owned `@wa-aas/static-server/current-user` provider and the backend proxy contract asserted by `apps/project-management-app/src/app/backend-proxy-config.test.ts`. The auth handlers listed on Ownership row 1 are the only ones in `apps/**`.
- [ ] Confirm `/backend/session/check` returns `userId`, `email`, email verification status, MFA status, `organizationId`, `workspaceId`, `planTier`, `accessStatus`, `organizationPermissions`, and `workspacePermissions`. — NEEDS AUTHENTICATED SESSION. Unauthenticated the route correctly returns `401 UNAUTHORIZED`; the field list cannot be read without a real session, and the running container serves a 2026-08-02 build. Re-verify post-rebuild with an authenticated probe.
- [ ] Confirm unauthenticated Projects navigation redirects through App Shell auth with a return URL back to `/projects/`. — NEEDS AUTHENTICATED SESSION + post-rebuild runtime.
- [ ] Confirm users with incomplete onboarding land in App Shell onboarding, not the Projects workspace. — NEEDS AUTHENTICATED SESSION (onboarding-incomplete fixture).
- [ ] Confirm App Shell onboarding creates or joins the organization and workspace before `/projects/` opens. — NEEDS AUTHENTICATED SESSION.
- [ ] Confirm App Shell onboarding can set `onboardingWorkspace=projects` from checkout/order metadata. — source-adjacent evidence exists (`apps/app-shell-app/src/lib/orders.ts` models `PaidOnboardingOrderValidation` and an `onboardingHref`), but the end-to-end metadata hand-off needs a paid order; BLOCKED P3-06 for a real order, otherwise needs a seeded fixture.
- [ ] Confirm email verification is required before paid Projects writes, invites, billing changes, or organization administration. — NEEDS AUTHENTICATED SESSION (unverified-email fixture).
- [ ] Confirm MFA-required sessions are blocked from privileged Projects and billing operations until MFA is satisfied. — NEEDS AUTHENTICATED SESSION. Note the catalog does document the MFA rule for `platform.admin` (`services/App-Shell/platform/app-registry/permissions.yml:3`).
- [ ] Add tests for unauthenticated, unverified, onboarding-incomplete, MFA-required, ready paid, and ready unpaid sessions. — not attempted this pass; the paid/unpaid halves are now cheap because `hasPaidWorkspaceEntitlement` is a pure, importable predicate (`@wa-aas/static-server/entitlements`) with its own suite.

## App Shell Billing And Payment

- [x] Use App Shell plan products in `apps/app-shell-app/src/lib/products.ts` for Projects entry; do not create Projects-only plan definitions. — verified 2026-08-03 (path corrected from `app-shell-next`): Projects defines no plans or prices; after this pass its only plan-tier knowledge is the canonical predicate `hasPaidWorkspaceEntitlement` from `@wa-aas/static-server/entitlements`, whose paid tiers `{starter, professional, enterprise}` are the same ids `products.ts:1` exposes. `apps/project-management-app/src/app/permissions.ts` contains zero price or plan literals.
- [ ] Add or verify a Projects-aware checkout entry from pricing/cart to App Shell `/checkout` with order metadata `onboardingWorkspace=projects`. — not verified; `apps/app-shell-app/src/lib/orders.ts` has the order/onboarding plumbing but the pricing→cart→`/checkout` entry carrying `onboardingWorkspace=projects` was not traced this pass.
- [x] Use App Shell provider routes under `apps/app-shell-app/src/app/api/*/checkout/route.ts` to start hosted checkout. — verified 2026-08-03 (path corrected from `app-shell-next`): the five provider initiators are `api/paddle/checkout/route.ts`, `api/square/checkout/route.ts`, `api/sezzle/checkout/route.ts`, `api/whop/checkout/route.ts`, `api/authorizenet/checkout/route.ts`, plus `api/offer/[recordKey]/checkout/route.ts`. These are the only checkout initiators in `apps/**` (no non-shell app has any `route.ts`). Live provider credentials are P3-06 and out of scope here.
- [ ] Persist checkout/order state through backend `/backend/orders/{id}` and App Shell order helpers in `apps/app-shell-app/src/lib/orders.ts`. — PARTIAL (path corrected from `app-shell-next`): the frontend helper exists (`apps/app-shell-app/src/lib/orders.ts`, `orders.test.ts` → 7 pass on 2026-08-03). The backend `/backend/orders/{id}` controller was not located by `grep -rn '"/orders' --include='*.kt' services/App-Shell/app-shell/src/main`; confirm the real route name or implement it before flipping.
- [ ] Verify `/checkout/success` resolves provider status and routes paid onboarding orders to `/onboarding?orderId=...&workspace=projects`. — not verified this pass; needs a paid order (BLOCKED P3-06 for a real one) or a seeded pending/paid fixture.
- [ ] Verify payment provider webhooks are handled by App Shell backend endpoints, with signature validation, idempotency, replay tolerance, and fast `2xx` acknowledgement. — **NOT IMPLEMENTED, confirmed at source 2026-08-03.** `grep -rn 'fun.*[Ww]ebhook' services/App-Shell/app-shell/src/main/kotlin/chat/gateway/billing/` → no matches; `find apps/app-shell-app/src/app/api/{paddle,square,sezzle,whop,authorizenet} -name route.ts` returns only `checkout/route.ts` for each. There is no provider webhook receiver anywhere. (`api/admin/webhooks/*` is the outbound webhook admin surface, not a provider receiver.) This is real missing work, not a P3 blocker — the receiver can be written before credentials exist.
- [x] Verify `OrganizationBillingService.syncOrderPaid` or the production equivalent updates invoice rows, organization billing settings, user `planTier`, and user `accessStatus`. — verified 2026-08-03 at source: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/billing/OrganizationBillingService.kt:385-392` `syncOrderPaid` calls `syncInvoiceForOrder` → `syncPaidPlanForOrder` → `sendBillingReceipt`; `syncPaidPlanForOrder` calls `organizationBillingRepository.syncPlanForPaidOrder(... planTier = paidPlanPurchase.planTier ...)` at `:452-455` and `userRepository.updatePlanTierAndAccessStatus(... planTier = paidPlanPurchase.planTier, accessStatus = "active")` at `:460-463`. The failure path `syncOrderFailed:394-403` sets `accessStatus = "past_due"`.
- [ ] Verify App Shell billing settings use `/backend/organization-billing` for plan, billing contact, payment summary, invoices, usage, and billing permission checks. — PARTIAL: the backend exists (`OrganizationBillingController.kt`) and the billing permission check is real (`OrganizationBillingService.kt:625` gates on `billing:view`, now a catalogued permission — see Entitlements). The frontend settings surface's consumption of each named field was not traced this pass.
- [ ] Add a customer portal or provider-managed billing handoff for payment method updates, invoices, plan changes, cancellation, and failed-payment recovery. — BLOCKED P3-06 (needs the chosen provider's portal URLs/credentials). Note the downstream link surface is already correct and provider-agnostic: `apps/chat-app/src/features/billing/page.ts:68-76` routes all seven actions to App Shell `/profile?section=billing`.
- [ ] Add tests for successful checkout, pending checkout, failed checkout, duplicate webhook, out-of-order webhook, canceled subscription, past-due subscription, and restored active subscription. — the webhook half is un-testable until the receiver above exists; the subscription-state half is now cheap against `hasPaidWorkspaceEntitlement`.

## Entitlements And Permissions

> **Intentional behaviour widening, 2026-08-03.** Routing App Shell's
> `hasProjectsPlanEntitlement` through the canonical predicate applies
> `ACCESS_STATUS_ALIASES`, so a session with `accessStatus: "trial"` (rather than
> the canonical `"trialing"`) now grants Projects entitlement where it previously
> did not. This is deliberate — `trial` was already accepted by
> `apps/app-shell-app/src/app/launchpad/checklist-blockers.ts` and by Chat, so the
> shell predicate was the outlier — but no pre-existing test covered it, so it is
> recorded here rather than left silent. `entitlements.test.ts` now pins it.

- [x] Define the Projects entitlement policy in App Shell: paid `starter`, `professional`, and `enterprise` plans grant `app.projects.access` when `accessStatus` is `active`, `trialing`, `grace`, or `comped`; inactive states such as `past_due`, `canceled`, `expired`, `suspended`, and `none` do not.
  Re-verified and hardened 2026-08-03: this policy is now executable and single-sourced at `apps/app-shell-app/platform/static-server/src/entitlements.ts` (`WAAS_PAID_PLAN_TIERS`, `WAAS_ENTITLED_ACCESS_STATUSES`, `WAAS_UNENTITLED_ACCESS_STATUSES`, `hasPaidWorkspaceEntitlement`). `bun test src/entitlements.test.ts` → 9 pass, 56 expect() calls, asserting every documented entitled and inactive status.
- [x] Extend App Shell entitlement resolution so active Projects entitlement grants `app.projects.access` through the same registry/session path used by `services/App-Shell/platform/app-registry/apps.yml`.
- [x] Keep `services/App-Shell/platform/app-registry/apps.yml` as the navigation gate for Projects with `requiredPermissions: [app.projects.access]`.
- [x] Keep `services/App-Shell/platform/app-registry/permissions.yml` as the canonical permission catalog and add any missing billing/project-specific permissions there. — done 2026-08-03. The catalog held 71 ids but **none** of the tenancy/membership or billing claims the backend actually mints and every app gates on. Added 16 ids with descriptions: `organization:view`, `organization:update`, `organization:members`, `membership:manage`, `workspace:create`, `workspace:view`, `workspace:update`, `workspace:settings`, `workspace:members`, `workspace:manage`, `content:view`, `content:edit`, `billing:view`, `billing:manage`, `billing:admin`. Sourced from the real minting site `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessModels.kt:74-86` (default org/workspace role bundles), the billing gate `OrganizationBillingService.kt:625` (`billing:view`), the member-manage gate `apps/app-shell-app/src/app/launchpad/checklist-blockers.ts:37-41`, and the Projects read/write/manage sets in `apps/project-management-app/src/app/permissions.ts:28-50` — no invented ids. Guard: `bun apps/app-shell-app/platform-ops/scripts/quality/check-permission-catalog.mjs` → `Permission catalog check passed for 58 required permission entries.` (exit 0).
- [x] Decide and document paid-state behavior for `active`, `trialing`, `grace`, `past_due`, `canceled`, `expired`, `suspended`, and `comped`. — re-verified 2026-08-03: the decision is now documented **and enforced** in one place, `apps/app-shell-app/platform/static-server/src/entitlements.ts:1-14` (doc block) + `:22-35` (the two lists), with provider spelling variants normalized (`trial`→`trialing`, `past-due`→`past_due`, `cancelled`→`canceled`, `complimentary`→`comped`).
- [x] Map App Shell roles/permissions into Projects frontend permissions in `apps/project-management-app/src/app/permissions.ts`; normal users now need Projects entitlement plus the existing read/write/manage claims. — re-verified and de-duplicated 2026-08-03: `permissions.ts:2` now imports `hasPaidWorkspaceEntitlement` and `hasProjectsEntitlement` delegates to it (`allowLocalWorkspaceStatus: true` preserves the dev bootstrap); the local `PROJECTS_PAID_PLAN_TIERS`/`PROJECTS_ENTITLED_ACCESS_STATUSES` copies and the now-unused `normalizeSessionValue` were deleted. `bun test permissions.test.ts` → 9 pass (unchanged before and after).
- [x] Keep backend Projects access policy aligned with frontend rules: read requires Projects entitlement plus `app.projects.access` or workspace read; write requires content/workspace edit permission; manage requires workspace/member/admin permission.
- [x] Add backend tests that prove unpaid or suspended sessions cannot read/write Projects unless explicitly comped or in trial.
  Evidence captured 2026-06-06: `./gradlew :test --tests chat.gateway.projects.ProjectsAccessPolicyTest` passed from `services/chat/chat-gateway` with `BUILD SUCCESSFUL in 1m 49s`. The earlier unqualified `./gradlew test --tests chat.gateway.projects.ProjectsAccessPolicyTest` fails before the target test because Gradle applies the filter to `:app-shell:test`, where the class does not exist.
- [x] Add frontend tests that prove inactive paid states are denied and trial, grace, and comped Projects entitlements are accepted.
  Strengthened 2026-08-03 on both sides:
  (a) `apps/app-shell-app/platform/static-server/src/entitlements.test.ts` proves the owner's full matrix — `hasPaidWorkspaceEntitlement` grants every paid tier × every entitled status, denies every documented inactive status, denies free plans and null sessions, and gates the `workspace`/`workspace` bootstrap behind an explicit opt-in. `bun test src/entitlements.test.ts` → 9 pass, 56 expect() calls.
  (b) Two new Projects tests in `apps/project-management-app/src/app/permissions.test.ts` — `agrees with the canonical App Shell entitlement predicate on every documented plan/status pair` (6 plan tiers × 12 statuses, asserted **behaviourally** against `hasPaidWorkspaceEntitlement` rather than by grepping for a duplicated status set, so it survives refactors but goes red the instant Projects drifts from the owner) and `denies Projects reads for every documented inactive access status`. `bun test permissions.test.ts` → 11 pass, 108 expect() calls (was 9 pass / 31 expect() before this pass).
- [x] Add cross-tenant tests proving users cannot infer or mutate another organization or workspace's Projects objects. — verified 2026-08-03. Ran: `bun test projects-feature-tenant-isolation.test.ts projects-collaboration-tenant-isolation.test.ts projects-realtime-tenant-scope.test.ts` from `apps/project-management-app/src/app` → **7 pass, 0 fail, 375 expect() calls**. These assert org+workspace scoping and `WITH CHECK` on every Projects/collaboration RLS policy in the committed migrations and in both mirrored schema packs, plus recipient-gated notification policies. The behavioural cross-tenant half is covered in Kotlin — `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsNativeRepositoryTest.kt:18` (`has native rows is scoped to the current organization and workspace`), `:491` (`attachment reads are scoped per call and never bind or return another workspace's identifiers`), `:570` (`attachment writes during scope replace bind only the calling workspace and forbid cross-tenant identifiers`), plus `ProjectMembershipRepositoryTest.kt:94,117,146,229` and `ProjectsNotificationRepositoryTest.kt:257,279`. **Kotlin cases enumerated at source, not re-run this pass** (gradle is outside the scoped-check budget); they were last green on 2026-06-06.

## Projects Product Features

- [x] Confirm every active route in `apps/project-management-app/src/app/routes.ts` is classified for launch visibility, backend data policy, permissions, and support ownership: dashboard, project detail, tasks, team, workload, schedule, data, manager, automation, GitHub, matrix, merge, operations, and redirects.
  Evidence captured 2026-06-06: `bun test apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts apps/project-management-app/src/features/projects/api.test.ts apps/project-management-app/src/features/projects-state/api.test.ts apps/project-management-app/src/app/lib/scrolls-approvals.test.ts scripts/quality/check-projects-launch-readiness.test.ts` passed `24/24`. Coverage proves canonical route/redirect alignment, readiness metadata for every route, production route data policies, transition-only GitHub/automation routes marked internal and excluded from sidebar launch navigation, post-launch operations routes marked hidden, Scrolls approval backend write helpers, and launch-probe rejection of non-Postgres/fallback sources.
- [x] Confirm production Projects data source is `source: "postgres-projects"` for overview, tasks, and state endpoints.
  Evidence captured 2026-06-06: authenticated App Shell probes returned `/backend/projects` `200 source=postgres-projects projects=9`, `/backend/projects/tasks` `200 source=postgres-projects projects=9 tasks=39`, and `/backend/projects/state` `200 source=postgres-projects`. (2026-08-03 note: that probe predates the current source tree; re-verify after the orchestrator's rebuild.)
- [x] Resolve the Drizzle migration split before staging: use one canonical `project_management` schema path and remove or regenerate the stale conflicting output.
- [ ] Run Projects migrations on clean staging and representative existing staging databases. — BLOCKED P3-15 (needs a staging Postgres and migration-operator access).
- [ ] Confirm project create, edit, archive/delete policy, favorite, status, owner, budget, timeline, and CRM reference persistence. — NEEDS AUTHENTICATED SESSION against a rebuilt runtime; the containers serve a 2026-08-02 build so a probe today would not evidence current source.
- [ ] Confirm task create, edit, assign, priority, status, due date, labels, bulk update, dependency, subtask, comment, and delete/archive persistence. — NEEDS AUTHENTICATED SESSION against a rebuilt runtime.
- [ ] Confirm schedule, workload, time-entry, team, member role, GitHub, automation, and operations surfaces either work live or are explicitly hidden until implemented. — the "explicitly hidden" half is already proven by the route-classification row above (GitHub/automation marked internal and excluded from launch navigation; operations marked hidden). The "work live" half needs an authenticated session against a rebuilt runtime.
- [ ] Confirm realtime Projects channels use App Shell workspace/org identity and reject cross-workspace subscriptions. — PARTIAL 2026-08-03. **Proven:** channel derivation comes from the App Shell session and degrades workspace→organization→user, with subscriptions bound to that channel and state refetched rather than trusting event object ids — `apps/project-management-app/src/app/projects-realtime-tenant-scope.test.ts:14,36` (2 tests, part of the 7-pass run above), backed by `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsRealtimeTest.kt:14,22`. **Not proven:** active server-side *rejection* of a subscription to another workspace's channel. No test exercises a forged/cross-workspace subscribe. Write that test before flipping.
- [x] Confirm no production route falls back to lab seed, offline mock, legacy sandbox bridge, localStorage-only data, or `Not yet implemented` for the current launch-visible Projects route set.
  Evidence captured 2026-06-06: direct `/projects?dataSource=backend` HTML contained no `offline` or `seed` substring; the only `lab` substring hits were incidental markup such as `label` and `aria-labelledby`, not a lab banner or lab data state. Focused route/source tests passed and production Projects API helpers fail closed on non-Postgres source values.
- [ ] Confirm error handling for 401, 403, 404, 409 conflict, 429, backend down, payment failed, subscription inactive, email unverified, and offline network loss. — PARTIAL: the `subscription inactive` and `payment failed` branches are now single-sourced and unit-covered (`hasPaidWorkspaceEntitlement` + the Chat gate states in `apps/chat-app/src/features/billing/gate.ts`), and unauthenticated `401` denial shape is the documented proxy behaviour. The 403/404/409/429/backend-down/offline branches need an authenticated session against a rebuilt runtime.

## Production Environment

- [ ] Deploy App Shell and Projects through the server-capable Next runtime; do not ship Projects as static export. — BLOCKED P3-15 (needs the deployment control plane).
- [ ] Configure `PUBLIC_APP_ORIGIN`, `NEXT_PUBLIC_API_BASE_URL`, `LINODE_BACKEND_ORIGIN`, `INTERNAL_API_BASE_URL`, secure cookie settings, and backend CORS/CSRF for the public URL. — BLOCKED P3-15 (needs the public host and its env).
- [ ] Configure App Shell auth secrets, including `AUTH_CSRF_SIGNING_SECRET` and `AUTH_LOGIN_CHALLENGE_SIGNING_SECRET`. — BLOCKED P3-15 (needs production secret material; must not be committed).
- [ ] Configure selected payment provider keys, webhook secrets, product/price IDs, success/cancel URLs, and customer portal URLs. — BLOCKED P3-06 (needs the provider account and credentials).
- [ ] Configure email provider DNS and credentials for verification, onboarding, invites, billing, and failed-payment emails. — BLOCKED P3-15 (needs the public domain's DNS and email provider credentials).
- [ ] Configure Postgres backups, point-in-time restore, migration operator access, webhook replay access, and rollback ownership. — BLOCKED P3-15 (needs the production database and an ownership decision).
- [ ] Configure observability for auth failures, checkout failures, webhook verification failures, Projects 403/409/429 spikes, backend latency, and subscription-state drift. — BLOCKED P3-15 (needs the deployed stack; note Grafana is already up locally on `:3030`).
- [ ] Confirm production logs redact auth tokens, session cookies, payment provider signatures, customer identifiers where unnecessary, and all card data. — BLOCKED P3-15 for the production half; the redaction *code* could be audited now and was not attempted this pass.

## Required Test Gates

> **Host budget note (2026-08-03).** Three gates exceeded generous timeouts on this
> machine and produced no output before being killed: `check-types` for
> `apps/project-management-app/src/app` (400s), `check-types` for
> `apps/chat-app/src/app` (500s), and `bun run check:repo-structure` (400s, then a
> second attempt at **900s** which was also killed —
> `script "check:repo-structure" was terminated by signal SIGTERM`, i.e. still
> running at 15 minutes, never reaching its first check). None of these is a
> failure — they never finished. Whoever runs the real gate pass should budget accordingly.
> `bun run check-types` for the smaller `apps/app-shell-app/platform/static-server`
> package does complete (~2 min) and was used as the type gate for this pass.
> Separately, `apps/app-shell-app/platform-ops/scripts/quality/repo-structure-baseline.json`
> enumerates neither `platform/static-server/src` nor `app-registry` (grep → 0 hits
> for each), so the new files this pass added cannot trip that guard.

- [x] `bun run --cwd apps/project-management-app/src/app lint` — run 2026-08-03: `Checked 437 files in 25s. No fixes applied. Found 13 warnings. Found 1 info.` Exit 0 (warnings only, no errors); warnings are pre-existing import-ordering/format advisories, not introduced by this pass.
- [ ] `bun run --cwd apps/project-management-app/src/app check-types` — attempted 2026-08-03, **killed by a 400s timeout before producing output** (exit 143), so nothing is claimed either way. Note the gate itself is slow enough to need a raised budget. The Projects change this pass was a 3-line delegation plus two deletions, and `bun test permissions.test.ts` (9 pass) exercises it.
- [ ] `bun run --cwd apps/project-management-app/src/app test` — **the full app suite was NOT run this pass**, so the gate stays open. What was run 2026-08-03: `bun test permissions.test.ts` → 11 pass / 108 expect(), and `bun test projects-feature-tenant-isolation.test.ts projects-collaboration-tenant-isolation.test.ts projects-realtime-tenant-scope.test.ts` → 7 pass / 375 expect(). That covers every file this pass touched, not the gate.
- [ ] `bun run --cwd apps/project-management-app/src/app build` — not run this pass (Next app build is the slow tier; the brief scoped it out in favour of targeted checks).
- [ ] `bun run test:e2e:projects` — not run this pass; needs a running app, and the local containers serve a 2026-08-02 build.
- [ ] `PROJECTS_E2E_USE_MOCKS=0 bun run test:e2e:projects` — BLOCKED P3-15 (needs a real backend and seeded data).
- [ ] `bun run check:projects-launch-readiness -- --base-url https://staging.example.com --smoke-running --e2e` — BLOCKED P3-15 (needs a deployed staging base URL).
- [ ] Add and pass App Shell checkout/onboarding E2E for `workspace=projects`. — BLOCKED P3-06 for the checkout leg (needs a provider sandbox).
- [ ] Add and pass provider webhook replay tests against staging. — BLOCKED P3-06 and P3-15, and additionally blocked on the missing receiver (see App Shell Billing And Payment).
- [ ] Add and pass backend billing/order/session tests proving payment updates `planTier`, `accessStatus`, and `app.projects.access`. — the production path is now source-confirmed (`OrganizationBillingService.kt:452-463`) but no test asserts it end to end; writing that test needs no credentials and is the cheapest remaining billing work.
- [x] Add and pass backend Projects permission tests for unpaid, trial, active, past-due, suspended, read-only, editor, manager, owner, and platform admin sessions.
  Evidence captured 2026-06-06: `./gradlew :test --tests chat.gateway.projects.ProjectsAccessPolicyTest` passed from `services/chat/chat-gateway`.

## End-To-End Production Acceptance

Every row in this section describes one pass of a live purchase→onboard→use run against a
deployed HTTPS host. None can be closed from source or from the local stale containers.

- [ ] New visitor reaches the production URL over HTTPS. — BLOCKED P3-15.
- [ ] Visitor chooses a Projects-capable plan through App Shell pricing/cart. — BLOCKED P3-15.
- [ ] App Shell creates a provider checkout and persists an order with `onboardingWorkspace=projects`. — BLOCKED P3-06.
- [ ] User completes hosted checkout. — BLOCKED P3-06.
- [ ] Provider webhook updates App Shell billing, invoice, order, user plan, access status, and Projects entitlement. — BLOCKED P3-06, and the receiver does not exist yet (see App Shell Billing And Payment).
- [ ] User signs in or finishes signup through App Shell auth. — BLOCKED P3-15.
- [ ] User verifies email and completes App Shell onboarding into an organization and workspace. — BLOCKED P3-15.
- [ ] App Shell registry grants Projects navigation through `app.projects.access`. — BLOCKED P3-15 for the live run; the rule itself is unit-proven (Entitlements section).
- [ ] `/projects/` opens with live `postgres-projects` data and no lab/offline banner. — BLOCKED P3-15.
- [ ] User creates a project, creates a task, assigns a teammate, comments, schedules work, logs time, refreshes, and sees persisted state. — BLOCKED P3-15.
- [ ] Teammate accepts App Shell invite, lands in the same workspace, and can only perform actions allowed by their App Shell role/permissions. — BLOCKED P3-15.
- [ ] Billing admin opens App Shell billing settings, views invoice/payment summary, changes payment method, changes/cancels plan, and recovers from failed payment. — BLOCKED P3-06.
- [ ] Past-due or suspended account behavior matches the documented product policy across App Shell navigation, Projects frontend controls, and Projects backend APIs. — BLOCKED P3-15 for the live run. The policy is now single-sourced and unit-proven for all three layers' shared vocabulary (`@wa-aas/static-server/entitlements`).
- [ ] Two-tenant negative tests prove no cross-organization or cross-workspace data leakage. — BLOCKED P3-15: this row is the *acceptance-run* two-tenant pass against the deployed host. The repository-level cross-tenant test evidence is recorded on the Entitlements row and is deliberately NOT reused here.
- [ ] Rollback rehearsal proves app rollback, backend rollback, DB restore/forward-fix, and webhook replay recovery. — BLOCKED P3-15.
