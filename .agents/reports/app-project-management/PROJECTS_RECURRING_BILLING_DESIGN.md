# Recurring Subscriptions — Design Pass

Status: DESIGN (decisions resolved; no impl code yet). Author: Claude Code session 2026-06-08.
Decision context: P0 #1 (billing). Model = **recurring subscriptions** via a **multi-provider rotation layer**
(D1), a **native unified self-service portal** (D2), and a **proxy carve-out** for checkout routes (D3).
Day-one rotation pool = Whop only (sole `supportsRecurring` adapter).
This is the gate the advisor required before any `OrganizationBillingService` Kotlin is written
(app-shell cannot be compiled/tested locally — see MEMORY: app-shell-no-local-gradle).

---

## 1. Goal & scope

Take the Projects paid-signup path from **one-time charges** to **recurring subscriptions**, end to end:

- A buyer can start a recurring plan (`starter|professional|enterprise` × `monthly|yearly`).
- Renewals keep entitlement live without manual intervention.
- Failed renewals enter dunning → grace → suspended, then recover on success.
- The buyer can self-serve cancel / change plan / update payment method.
- Entitlement (`planTier` + `accessStatus` + `app.projects.access`) tracks the subscription state automatically.

Out of scope here: pricing/tier definitions (already in `OrganizationBillingService.plans` + `CheckoutProductCatalog`), tax, invoicing PDFs, proration math beyond what the provider computes.

---

## 2. Current state (baseline — verified, with the gaps)

| Area | Today | Gap for recurring |
| --- | --- | --- |
| Order status | `PENDING/PAID/FAILED`, one-way (`OrderEnums.kt:11`) | No renewal/active/canceled lifecycle; `markPaidByCheckoutId` early-returns once PAID, so a renewal's new provider id finds no order |
| `syncOrderPaid` | invoice upsert `ON CONFLICT(order_id)`, plan parse `tier-cycle`, writes `planTier`+`accessStatus="active"`, receipt (`OrganizationBillingService.kt:384,448`) | One invoice per order (renewals would overwrite); no period/next-bill tracking |
| `syncOrderFailed` | invoice, `accessStatus="past_due"`, past-due email (`:393`) | No grace/suspended/canceled, no recovery transition |
| Entitlement | free-text `access_status`; machine-written values only `none→active→past_due` (+`deactivated`,`pending_deletion`) | `trial/trialing/grace/comped/canceled/suspended/workspace` are **read** by policies but **never written** by automation |
| Webhooks | Whop+Paddle **match** `subscription.created/updated/canceled` but handlers only enrich invoice/payment-method; cancel → `markFailed` (`WhopWebhookController.kt:69-71`, `PaddleWebhookController.kt:95-108`) | No entitlement effect, no period extension, **no `payment_succeeded`/renewal handler** |
| Inbound idempotency | status guards + unique indexes only; **no webhook-event store** | Replayed/out-of-order recurring events have no event-level dedup |
| Data model | `orders` (no org_id/subscription_id/period); `organization_billing_settings.payment_subscription_reference` is an **unread string placeholder**; invoices `order_id UNIQUE`; **no subscriptions table** | Need a subscription entity + period + per-cycle invoices |
| Checkout build | Whop hardcodes `plan_type="one_time"` (`CheckoutService.kt:382`); Paddle `/transactions`, price_id only for `media-pack-01` | No provider builds a recurring checkout |
| Frontend pages | `/checkout`, `/cart`, `/checkout/success` are **empty dirs** in app-shell-next; real `CartPage`/panels orphaned; live routes owned by `front-end` app showing placeholders (`proxy.ts:647`) | Pages must be built **and** the route-ownership collision resolved |
| Self-service | billing settings is display/edit-only (`PUT /backend/organization-billing` edits a local record, never the provider) | No cancel/portal/payment-method/change-plan path |
| Latent bug | code writes invoice `status="refunded"` but `V31` CHECK allows only `pending/paid/failed` | Fix the CHECK as part of the migration |

---

## 3. Decisions (RESOLVED 2026-06-08)

### D1 — Provider model = **multi-provider rotation** (not single-provider)
Decision: a **rotation layer that selects the subscription provider per checkout based on volume and preference**, rather than hardcoding Whop. This raises scope: instead of editing one provider's checkout, we introduce a provider-adapter abstraction with a capability matrix + a rotation/selection policy (see §4.2). The rotation pool = adapters that declare `supportsRecurring` (initially Whop; Paddle once per-tier price IDs are wired; Square/Sezzle/AuthorizeNet only if/when their recurring APIs are adapted). `resolveSubscriptionCheckoutProvider()` (today always returns `whop`) is replaced by the rotation policy.

### D2 — Self-service portal = **native unified UI** (not provider-hosted)
Decision: build our own cancel / resume / change-plan / update-payment-method endpoints + UI. This pairs naturally with D1 — with rotation, subscriptions live across *different* providers, so a single native portal gives a consistent experience regardless of which provider holds a given subscription. Each portal operation dispatches to the owning subscription's provider adapter (§4.5).

### D3 — Checkout route ownership = **proxy carve-out**
Decision: stop rewriting `/checkout` + `/cart` to the `front-end` app; mount the existing `CartPage` at `/cart` and `CheckoutProviderPanel` at `/checkout` in app-shell-next. Reuses the real (currently orphaned) machinery in place, fixes the orphaned `/cart`, smallest diff, no boundary-crossing move. `proxy.ts:647`'s `isPublicFrontEndCanonicalPath` set (and `platform/public-ui/src/routes.ts`) must drop `/checkout` + `/cart` (keep `/checkout/success`? — no: success also moves to app-shell so it can read the order/session; remove all three from the public carve set).

---

## 4. Target architecture

### 4.0 Provider abstraction + rotation (the spine of D1/D2)

**`BillingProviderAdapter` interface** (one impl per provider, replacing today's scattered per-provider logic in `CheckoutService` + the divergent webhook controllers):
- `capabilities(): { supportsRecurring, supportsTrials, supportsProration, supportsHostedPortal }`
- `createRecurringCheckout(plan, cycle, customerCtx, order) -> CheckoutSession`
- `cancelSubscription(ref) / resumeSubscription(ref) / changePlan(ref, newPlan, cycle) / updatePaymentMethod(ref, token)`
- `verifyWebhookSignature(headers, rawBody)` + `normalizeWebhook(rawBody) -> CanonicalSubscriptionEvent`
- All operations key off the stored `provider` + `provider_subscription_id`.

**`ProviderRotationPolicy`** — picks the provider at checkout time:
1. **Capability filter** — only adapters whose `capabilities.supportsRecurring` is true AND that support the requested `tier×cycle`.
2. **Preference weights** — config-driven per-provider weights (e.g. `WHOP=70, PADDLE=30`) so we can favor a primary and bleed traffic to others.
3. **Volume signal** — recent per-provider subscription/charge counts (window query over `orders`/`organization_billing_subscriptions`) to spread load / respect provider limits; the policy normalizes actual share toward the configured weights.
4. **Deterministic + overridable** — an explicit `provider` query param or an org pin overrides rotation (for support/debugging); otherwise weighted selection. No `Math.random()` in the runtime path that must stay testable — use a seeded/round-robin counter persisted in a small `billing_provider_rotation_state` row (or derive from a monotonic counter) so selection is reproducible and unit-testable.

The chosen provider is recorded on the order + subscription so every downstream op (webhook normalize, portal, cancel) dispatches to the correct adapter. **Whop is the only `supportsRecurring=true` adapter on day one**; the rotation framework ships but the pool has one member until Paddle (per-tier price IDs) or others are adapted — `log()`/telemetry should make a single-member pool visible so it isn't mistaken for "rotation working across providers."

### 4.1 Data model (Flyway migration — implemented as `V129__add_recurring_billing_subscriptions.sql`; version must be unique across BOTH `db/migration` and `db/app-shell/migration`)

New table `organization_billing_subscriptions`:
- `id uuid PK`
- `organization_id uuid NOT NULL` (FK organizations) — billing is org-level (consistent with settings/invoices)
- `managed_by_user_id uuid NULL`
- `provider varchar` (CHECK in providers set)
- `provider_subscription_id varchar NOT NULL` + `UNIQUE(provider, provider_subscription_id)`
- `provider_customer_id varchar NULL`
- `plan_tier varchar` (CHECK free/starter/professional/enterprise)
- `billing_cycle varchar` (CHECK monthly/yearly)
- `status varchar` (CHECK: `trialing|active|past_due|grace|canceled|incomplete`)
- `current_period_start timestamptz`, `current_period_end timestamptz`
- `cancel_at_period_end boolean DEFAULT false`
- `canceled_at timestamptz NULL`
- `created_at`, `updated_at`
- index on `(organization_id)` + RLS policy scoped by `organization_id` (mirror `V121` baseline)

Companion changes:
- `orders`: add nullable `provider_subscription_id` + `billing_reason varchar` (`initial|renewal`) so renewal charges create **new** orders linked to the subscription (preserves the one-invoice-per-order invariant).
- `organization_billing_invoices`: **fix the CHECK** to include `refunded` (latent bug). Renewals append a new invoice per renewal order (new `order_id`), so the existing `ON CONFLICT(order_id)` upsert stays correct.
- New table `billing_webhook_events` for inbound idempotency: `(provider, provider_event_id) UNIQUE`, `received_at`, `type`, `processed boolean`. Every webhook handler checks/inserts here first → exactly-once processing across replays/out-of-order.
- New table `billing_provider_rotation_state` (single-row or per-key): a monotonic counter / weighted-share tally so `ProviderRotationPolicy` selection is deterministic and testable (no `Math.random()` in the runtime path).

### 4.2 Entitlement state machine (the core)

`accessStatus` becomes subscription-driven. Add a `BLOCKED_ACCESS_STATUSES`-aware transition layer in `OrganizationBillingService` writing `users.access_status` + `plan_tier`. Target transitions:

| Event | From | To accessStatus | planTier | Notes |
| --- | --- | --- | --- | --- |
| checkout w/ trial | `none` | `trialing` | plan | if trials offered (optional) |
| first payment / `subscription.active` | any | `active` | plan | grants `app.projects.access` |
| renewal `payment_succeeded` | active/past_due/grace | `active` | plan | extend `current_period_end` |
| renewal `payment_failed` (attempt 1..n) | active | `past_due` | plan | dunning starts; still entitled (grace window) |
| dunning window elapsed | `past_due` | `grace` | plan | last-chance; entitlement may still hold per policy |
| final dunning failure / provider marks unpaid | grace/past_due | `suspended` | plan | entitlement revoked (BLOCKED set) |
| `subscription.canceled` (immediate) | any | `canceled` | `free` | entitlement revoked |
| `cancel_at_period_end` set | active | `active` (until period end) | plan | flag only; downgrade at period end |
| period end after scheduled cancel | active | `canceled` | `free` | |
| recovery payment after suspend | suspended/canceled | `active` | plan | re-grant |

Note the policy sets already understand most of these (`WorkspaceEntitlementService` `BILLING_READY` includes `trial/trialing/grace/comped`; `BLOCKED` includes `canceled/suspended`). So once these values are **written**, existing read-side enforcement largely works. `past_due` is currently in neither set — decide whether `past_due` keeps or loses entitlement (recommend: keep during dunning, lose at `suspended`). Align `ProjectsAccessPolicy.projectsEntitledAccessStatuses` accordingly.

### 4.3 Webhook set (normalize per-provider events → one entitlement handler)

Each provider controller calls its `adapter.normalizeWebhook(...)` → a `CanonicalSubscriptionEvent`, then a **single shared handler** applies the idempotency guard (`billing_webhook_events`) + the §4.2 entitlement transitions. This unifies today's divergent per-provider handlers. Canonical events (mapped from each provider's native names — confirm exact strings against each provider's docs):
- `subscription.created` / `subscription.active` → upsert `organization_billing_subscriptions` (status `trialing`/`active`), set entitlement, stamp period.
- `subscription.updated` → reconcile plan/cycle/period/cancel_at_period_end.
- `payment.succeeded` (renewal; `billing_reason=renewal`) → create renewal order + invoice, extend `current_period_end`, set `active`.
- `payment.failed` (renewal) → dunning transition (`past_due`→`grace`→`suspended` based on attempt/elapsed).
- `subscription.canceled` → status `canceled`, entitlement revoke (replace today's `markFailed` mapping).
- Keep `payment.refunded` → invoice `refunded` (now CHECK-legal).

### 4.4 Provider checkout (recurring, via adapters + rotation)
- `CheckoutController` calls `ProviderRotationPolicy.select(...)` → `adapter.createRecurringCheckout(...)`.
- Whop adapter: replace hardcoded `plan_type="one_time"` with a renewable plan config keyed by `tier-cycle`, passing `metadata.order_id` + `onboardingWorkspace`. Return `sessionId` for the embed.
- The `CheckoutResponse` already carries a provider-superset (`sessionId/clientToken/checkoutUrl/...`), so the frontend panel renders per the selected provider.
- Persist `provider` + `provider_subscription_id`/`customer_id` onto the subscription row when the webhook confirms.

### 4.5 Portal (D2 = native unified UI, adapter-dispatched)
New App-Shell billing endpoints, each loading the org's subscription and dispatching to its provider adapter:
- `GET /backend/billing/subscription` → status, plan, cycle, `current_period_end`, `cancel_at_period_end`, provider.
- `POST /backend/billing/subscription/cancel` (+ `?atPeriodEnd=true|false`) → `adapter.cancelSubscription`.
- `POST /backend/billing/subscription/resume` → `adapter.resumeSubscription`.
- `POST /backend/billing/subscription/change-plan` → `adapter.changePlan` (provider computes proration).
- `PUT /backend/billing/subscription/payment-method` → `adapter.updatePaymentMethod`.
Frontend: a native "Manage subscription" surface in app-shell settings (status + the four actions), gated on `canManageBilling`. No provider-hosted redirect — consistent across the rotation pool. (Payment-method capture still uses the provider's tokenizer/embed to avoid handling raw PANs.)

### 4.6 Frontend pages (after D3)
- `/cart` → mount existing `CartPage` (builds `/checkout?productSlug&provider=whop&workspace`).
- `/checkout` → render `CheckoutProviderPanel` → `WhopCheckoutPanel` → `POST /api/whop/checkout` → embed with `returnUrl=/checkout/success?orderId=…`.
- `/checkout/success?orderId=…` → reuse `onboarding/page.tsx#resolveOrderPaymentGate` pattern against `GET /backend/orders/{orderId}`: `paid` (confirm + CTA to onboarding via `buildPaidOnboardingHref`), `pending` (poll), `failed` (retry). Match design-system tokens of the host app (public-ui vs app-shell — see research map §e).
- Billing settings: add subscription status + next-renewal display + "Manage subscription" (portal) button.

---

## 5. Implementation sequence (phased; verify each)

Because app-shell Kotlin can't be compiled locally, lean on: (a) JVM unit tests run through the chat-gateway build (which **#6 must land first** to be reliable), (b) review, (c) frontend `check-types`/`lint`/`bun test` which DO run locally.

1. **Land #6** (build relocation) so backend tests are runnable/reliable. ✅ APPLIED 2026-06-08 (review+unit verified; full CI build evidence pending).
2. **Migration + models** — ✅ DONE 2026-06-08: `V129__add_recurring_billing_subscriptions.sql` (subscriptions table, order `provider_subscription_id`/`billing_reason` columns, invoice CHECK fix, `billing_webhook_events`, `billing_provider_rotation_state`) + `SubscriptionModels.kt` + `OrganizationSubscriptionRepository.kt` (compile-verified via `build:backend:ci`). Still TODO: repository unit tests; (dev-only) Drizzle sync if needed.
3. **Provider adapter abstraction + rotation policy** (§4.0) — `BillingProviderAdapter` interface + Whop adapter (refactor existing Whop checkout/webhook into it); `ProviderRotationPolicy` with capability filter + weights + deterministic counter. Exhaustive unit tests for selection (single-member pool, weighted split, capability exclusion, explicit override).
4. **Entitlement state machine** in `OrganizationBillingService` — pure-ish transition functions with exhaustive unit tests (highest-value test surface; JVM-unit-testable).
5. **Webhook normalization + shared handler** — per-provider `normalizeWebhook` → canonical events → idempotency guard + subscription/renewal/dunning logic; acceptance tests (extend `PaymentWebhookEventAcceptanceTest`).
6. **Recurring checkout** — Whop adapter `plan_type` change + subscription persistence, driven by rotation.
7. **Native portal endpoints** (§4.5) + billing-settings UI (status + cancel/resume/change-plan/payment-method, adapter-dispatched).
8. **Frontend pages** — resolve D3 carve-out first (drop `/checkout`,`/cart`,`/checkout/success` from the public carve set), then mount `/cart`, `/checkout`, `/checkout/success` in app-shell-next; frontend tests.
9. **E2E** — credentialed (needs staging #2 + Whop sandbox): checkout → webhook → entitlement → renewal → dunning → cancel; rotation telemetry sanity.

---

## 6. Test strategy
- JVM unit: entitlement transition table (every row in §4.2), plan-slug parsing for all tier×cycle, idempotency guard (replay/out-of-order).
- Acceptance: webhook signature + each event type → expected order/subscription/entitlement state.
- Frontend: success-page status gating (paid/pending/failed), checkout href build.
- Credentialed E2E (staging): full lifecycle incl. a forced failed renewal (provider sandbox).

## 7. Risks
- **Unverifiable-locally backend** → mitigate with heavy JVM unit coverage of pure transition logic + landing #6 first (done).
- **Provider semantics** (Whop dunning/cancel timing, exact event names) → confirm against each provider's API docs before coding adapters/webhooks; the canonical event set in §4.3 is the intended mapping, not confirmed provider strings.
- **Rotation adds real complexity for day-one single-provider benefit** → the pool is Whop-only until another adapter declares `supportsRecurring`. Build the abstraction so it's *ready*, but make single-member rotation observable (telemetry) so it's not mistaken for cross-provider rotation. Don't let rotation block shipping the Whop-only happy path.
- **Capability matrix** → Square/Sezzle/AuthorizeNet may never support clean recurring; the capability filter must exclude them from the pool rather than failing at checkout.
- **Native portal across providers** → each provider's cancel/change-plan/proration semantics differ; the adapter interface must normalize these, and the UI should show provider-reported state (next renewal, proration preview) rather than computing it locally.
- **Entitlement during `past_due`** → product decision (grace vs immediate lock).
- **D3 carve-out** → removing `/checkout`,`/cart`,`/checkout/success` from the public carve set must not break the public marketing flow; verify `proxy.test.ts` and the public-ui route list together.
