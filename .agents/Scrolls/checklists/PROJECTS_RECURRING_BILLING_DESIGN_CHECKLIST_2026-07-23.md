---
status: active
source-report: .agents/reports/app-project-management/PROJECTS_RECURRING_BILLING_DESIGN.md
source-basename: PROJECTS_RECURRING_BILLING_DESIGN.md
category: app-project-management
lane: PMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/PROJECTS_RECURRING_BILLING_DESIGN_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# PROJECTS_RECURRING_BILLING_DESIGN — execution checklist

Source report: `PROJECTS_RECURRING_BILLING_DESIGN.md` (`.agents/reports/app-project-management/PROJECTS_RECURRING_BILLING_DESIGN.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Recurring Subscriptions — Design Pass — sections: 1. Goal & scope; 2. Current state (baseline — verified, with the gaps); 3. Decisions (RESOLVED 2026-06-08); 4. Target architecture; 5. Implementation sequence (phased; verify each); 6. Test strategy; 7. Risks.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PROJECTS_DIRECTORY_DESIGN_2026-06-20.md` — 0/0 done (0%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-project-management/PROJECTS_RECURRING_BILLING_DESIGN.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 1. Goal & scope

- [ ] Assess & close: A buyer can start a recurring plan (`starter|professional|enterprise` × `monthly|yearly`).
- [ ] Assess & close: Renewals keep entitlement live without manual intervention.
- [ ] Assess & close: Failed renewals enter dunning → grace → suspended, then recover on success.
- [ ] Assess & close: The buyer can self-serve cancel / change plan / update payment method.
- [ ] Assess & close: Entitlement (`planTier` + `accessStatus` + `app.projects.access`) tracks the subscription state automatically.

### Phase 3 — 4. Target architecture

- [ ] Assess & close: `capabilities(): { supportsRecurring, supportsTrials, supportsProration, supportsHostedPortal }`
- [ ] Assess & close: `createRecurringCheckout(plan, cycle, customerCtx, order) -> CheckoutSession`
- [ ] Assess & close: `cancelSubscription(ref) / resumeSubscription(ref) / changePlan(ref, newPlan, cycle) / updatePaymentMethod(ref, token)`
- [ ] Assess & close: `verifyWebhookSignature(headers, rawBody)` + `normalizeWebhook(rawBody) -> CanonicalSubscriptionEvent`
- [ ] Assess & close: All operations key off the stored `provider` + `provider_subscription_id`.
- [ ] Assess & close: **Capability filter** — only adapters whose `capabilities.supportsRecurring` is true AND that support the requested `tier×cycle`.
- [ ] Assess & close: **Preference weights** — config-driven per-provider weights (e.g. `WHOP=70, PADDLE=30`) so we can favor a primary and bleed traffic to others.
- [ ] Assess & close: **Volume signal** — recent per-provider subscription/charge counts (window query over `orders`/`organization_billing_subscriptions`) to spread load / respect provider limits; the policy normalizes actual share toward the configured weights.

### Phase 4 — 5. Implementation sequence (phased; verify each)

- [ ] Assess & close: **Land #6** (build relocation) so backend tests are runnable/reliable. ✅ APPLIED 2026-06-08 (review+unit verified; full CI build evidence pending).
- [ ] Assess & close: **Migration + models** — ✅ DONE 2026-06-08: `V129__add_recurring_billing_subscriptions.sql` (subscriptions table, order `provider_subscription_id`/`billing_reason` columns, invoice CHECK fix, `billing_webhook_events`, `billing_provider_rotation_state`) + `SubscriptionModels.kt` + `OrganizationSubscriptionRepository.kt` (compile-verified via `build:backend:ci`). Still TODO: repository unit tests; (dev-only) Drizzle sync if needed.
- [ ] Assess & close: **Provider adapter abstraction + rotation policy** (§4.0) — `BillingProviderAdapter` interface + Whop adapter (refactor existing Whop checkout/webhook into it); `ProviderRotationPolicy` with capability filter + weights + deterministic counter. Exhaustive unit tests for selection (single-member pool, weighted split, capability exclusion, explicit override).
- [ ] Assess & close: **Entitlement state machine** in `OrganizationBillingService` — pure-ish transition functions with exhaustive unit tests (highest-value test surface; JVM-unit-testable).
- [ ] Assess & close: **Webhook normalization + shared handler** — per-provider `normalizeWebhook` → canonical events → idempotency guard + subscription/renewal/dunning logic; acceptance tests (extend `PaymentWebhookEventAcceptanceTest`).
- [ ] Assess & close: **Recurring checkout** — Whop adapter `plan_type` change + subscription persistence, driven by rotation.
- [ ] Assess & close: **Native portal endpoints** (§4.5) + billing-settings UI (status + cancel/resume/change-plan/payment-method, adapter-dispatched).
- [ ] Assess & close: **Frontend pages** — resolve D3 carve-out first (drop `/checkout`,`/cart`,`/checkout/success` from the public carve set), then mount `/cart`, `/checkout`, `/checkout/success` in app-shell-next; frontend tests.

### Phase 5 — 6. Test strategy

- [ ] Assess & close: JVM unit: entitlement transition table (every row in §4.2), plan-slug parsing for all tier×cycle, idempotency guard (replay/out-of-order).
- [ ] Assess & close: Acceptance: webhook signature + each event type → expected order/subscription/entitlement state.
- [ ] Assess & close: Frontend: success-page status gating (paid/pending/failed), checkout href build.
- [ ] Assess & close: Credentialed E2E (staging): full lifecycle incl. a forced failed renewal (provider sandbox).

### Phase 6 — 7. Risks

- [ ] Assess & close: **Unverifiable-locally backend** → mitigate with heavy JVM unit coverage of pure transition logic + landing #6 first (done).
- [ ] Assess & close: **Provider semantics** (Whop dunning/cancel timing, exact event names) → confirm against each provider's API docs before coding adapters/webhooks; the canonical event set in §4.3 is the intended mapping, not confirmed provider strings.
- [ ] Assess & close: **Rotation adds real complexity for day-one single-provider benefit** → the pool is Whop-only until another adapter declares `supportsRecurring`. Build the abstraction so it's *ready*, but make single-member rotation observable (telemetry) so it's not mistaken for cross-provider rotation. Don't let rotation block shipping the Whop-only happy path.
- [ ] Assess & close: **Capability matrix** → Square/Sezzle/AuthorizeNet may never support clean recurring; the capability filter must exclude them from the pool rather than failing at checkout.
- [ ] Assess & close: **Native portal across providers** → each provider's cancel/change-plan/proration semantics differ; the adapter interface must normalize these, and the UI should show provider-reported state (next renewal, proration preview) rather than computing it locally.
- [ ] Assess & close: **Entitlement during `past_due`** → product decision (grace vs immediate lock).
- [ ] Assess & close: **D3 carve-out** → removing `/checkout`,`/cart`,`/checkout/success` from the public carve set must not break the public marketing flow; verify `proxy.test.ts` and the public-ui route list together.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-project-management/PROJECTS_RECURRING_BILLING_DESIGN.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
