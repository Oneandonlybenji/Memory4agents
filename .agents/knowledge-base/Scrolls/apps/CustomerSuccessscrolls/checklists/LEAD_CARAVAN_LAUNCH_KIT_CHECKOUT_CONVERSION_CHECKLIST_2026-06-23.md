# Lead Caravan Launch Kit Checkout Conversion Checklist

Created: 2026-06-23
Surface: `https://leadcaravan.com/checkout-launch-kit`
Owner path: `sites/leadcarvan`

## Scope

Turn the 2026-06-23 conversion audit into source-backed checkout improvements for the `$1` Caravan Launch Kit flow. Keep live backend/payment proof separate from local static page proof.

## Checklist

- [ ] Fix the live checkout initialization blocker.
  - Evidence needed: `GET /backend/front-end/public/lead-caravan/payments/config` returns JSON instead of `HTTP 500`, and the Square card field initializes on the live checkout page.
- [x] Fix the backend Square configuration API mismatch.
  - Evidence needed: payment config no longer fails with `NoSuchMethodError: SquareConfiguration.isConfigured()`.
- [x] Remove the dead express-checkout divider when Apple Pay / Google Pay are unavailable.
  - Evidence needed: `#wallet-region[hidden]` stays visually hidden until `checkout.js` initializes at least one wallet.
- [x] Move the conversion action higher on mobile.
  - Evidence needed: mobile render shows the payment form before long proof/next-step content, without breaking desktop two-column layout.
- [x] Improve message match from the Launch Kit offer page.
  - Evidence needed: checkout headline/intro and order summary emphasize the actual product outcome: playbook, funnel templates, outreach scripts, and 14-day checklist.
- [x] Reduce checkout exits and competing navigation.
  - Evidence needed: checkout header keeps a minimal back/help path instead of competing payment/login CTAs.
- [x] Require an email address for digital-product delivery.
  - Evidence needed: Launch Kit checkout marks email as required and validates it before tokenization.
- [x] Add checkout readiness and failure analytics events.
  - Evidence needed: `checkout_ready`, `checkout_unavailable`, `payment_attempt`, and `payment_error` dispatch through the existing analytics event channel.
- [x] Verify the Lead Caravan static build.
  - Evidence needed: `bun run --cwd sites/leadcarvan build` passes after source changes.
- [ ] Verify live behavior.
  - Evidence needed: live checkout initializes and no longer shows the config-load error. If blocked by backend/origin state, keep this row open with the exact response.

## Status Log

- 2026-06-23: Checklist created from live conversion audit. Initial audit found the page HTML serving `200`, but the live payment config endpoint returning `HTTP 500`, which prevents Square initialization.
- 2026-06-23: Updated `sites/leadcarvan/src/pages/checkout-launch-kit.astro`, `sites/leadcarvan/src/components/CheckoutShell.astro`, `sites/leadcarvan/public/styles.css`, and `sites/leadcarvan/public/checkout.js`.
- 2026-06-23: Source/local proof passed: `bun run --cwd sites/leadcarvan build` built 44 pages including `/checkout-launch-kit.html`.
- 2026-06-23: Local Playwright proof against built static output: desktop form stayed in the right column; mobile form moved to `top=120`; mobile pay button moved to `top=782` in a `390x844` viewport; `#wallet-region[hidden]` computed `display: none`; `#buyer-email.required === true`.
- 2026-06-23: Initial analytics attempt in legacy `checkout.js` did not close proof: local unavailable state showed the visible checkout error while `window.dataLayer` still contained only `page_view`.
- 2026-06-23: Live backend proof remains open: `https://leadcaravan.com/backend/front-end/public/lead-caravan/payments/config` still returned `HTTP 500` with `x-middleware-rewrite: http://host.docker.internal:8080/backend/front-end/public/lead-caravan/payments/config`.
- 2026-06-23: Recovery attempt started the optional compose backend with `docker compose -f launch/compose.yaml up -d --build backend postgres hot-redis redpanda minio`; `wa-aas-backend` bound `127.0.0.1:8080`, but `curl http://127.0.0.1:8080/backend/front-end/public/lead-caravan/payments/config` still reset the connection while backend logs remained at `chat-gateway:dev: > Task :app-shell:kspKotlin`.
- 2026-06-23: Backend finished startup and exposed the real blocker: `NoSuchMethodError: 'boolean chat.gateway.integrations.square.SquareConfiguration.isConfigured()'`. Patched duplicate `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/square/SquareConfiguration.kt` to match the App Shell Square configuration API.
- 2026-06-23: Restarted backend with `docker compose -f launch/compose.yaml restart backend`. Local config endpoint now returns `HTTP 503`; live config endpoint now returns `HTTP 503`; the stale-method `HTTP 500` is resolved. Remaining live initialization blocker is Square credentials/configuration, not page code or method mismatch.
- 2026-06-23: Corrected the active checkout runtime path: Astro checkout pages execute `sites/leadcarvan/src/lib/checkout/leadcarvan-checkout.ts`, not the legacy `sites/leadcarvan/public/checkout.js`. Added required-email validation, checkout readiness/unavailable/attempt/error/success events, and early-event replay through `/assets/analytics.js`.
- 2026-06-23: Rebuilt with `bun run --cwd sites/leadcarvan build`; build passed with 51 static pages, including `/checkout-launch-kit.html`.
- 2026-06-23: Local browser proof through `launch/cloudflared/leadcaravan-fallback-server.mjs` on `http://127.0.0.1:49217/checkout-launch-kit`: unavailable path emitted `page_view` and `checkout_unavailable`; mobile viewport showed form `top=120`, pay button `top=782`, wallet region `display:none`, and required email `true`.
- 2026-06-23: Mocked-Square local browser proof emitted `page_view`, `checkout_ready`, `payment_error:validation`, `payment_attempt:card`, and `payment_error:charge:card`; desktop proof kept intro and form aligned at `top=150` with form in the right column (`introLeft=81`, `formLeft=584`).
- 2026-06-23: Live HTML proof passed: `curl https://leadcaravan.com/checkout-launch-kit` returned `HTTP 200` and the rebuilt checkout markup with `Unlock the Caravan Launch Kit templates for $1.`, `Email to send your kit`, and `data-attempt-event="payment_attempt"`.
- 2026-06-23: Live initialization proof remains blocked by payment configuration: `curl https://leadcaravan.com/backend/front-end/public/lead-caravan/payments/config` returned `HTTP 503`, and local `http://127.0.0.1:8080/backend/front-end/public/lead-caravan/payments/config` also returned `HTTP 503`.
