# Integrations Index — WA-AAS — Report

> Companion report for [`INTEGRATIONS_INDEX_2026-07-10.md`](../../../platform-and-devops/INTEGRATIONS_INDEX_2026-07-10.md).

## Purpose / what it catalogs
A hand-curated, dated (2026-07-10) inventory of every third-party integration actually wired in code (explicitly "not doc-only") across the repo: payments/billing, realtime/messaging channels, email, CRM sync/scheduling/enrichment, and data/finance sourcing (with an AI/LLM section continuing past the read excerpt). Each row gives status (🟢 live/PRODUCTION · 🟡 BETA/gated/dev-disabled · ⚪ scaffold/stub), the exact file/package where it lives, the config/env var that enables it, and which surface (shell vs. a specific app) consumes it. It explicitly names two canonical Kotlin status-registry files as more authoritative than its own prose.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write` (per batch assignment; note the doc itself points to two Kotlin registries — `IntegrationHealthController.kt` and `ChatIntegrationStatusCatalog.kt`/`ChatIntegrationProviderCatalog.kt` — as the canonical status source to trust over this file's prose)
- **Check:** `bun run index:check`
- **Kind:** hand-curated snapshot, dated and explicit about deferring to code-level registries for status truth rather than claiming to be that truth itself.

## Coverage & known gaps
Coverage is broad and current-dated (matches "today" in this session, 2026-07-11, within a day). It's honest about non-wiring: explicitly calls out PayPal/Braintree and SendGrid as catalog-label-only with no real integration code, rather than omitting them silently. Per the user's memory notes, this file's date lines up with recent hands-on integration work (env dev→prod promotion, build:update webhook), so it's plausibly fresh, but this pass didn't independently verify every row against the cited Kotlin files. No fabricated gaps — the file's own "canonical status registries" callout is the built-in gap-detection mechanism if this index ever drifts from the code.

## How to use it
Reach for this when deciding whether an integration is real/live before building against it, or when tracing which env var/config gates a given provider. Jump straight to the section for the integration family (payments, messaging, email, CRM, data, AI) rather than reading linearly; for anything payments-related, note it also names the admin UI surface (`site-payment-providers.tsx`) so you can trace both the backend wiring and the operator-facing control.
