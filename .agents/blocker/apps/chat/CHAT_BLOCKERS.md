# Chat — Human Blockers (app)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `apps/chat-app`
Reference doc: [app-shell human blockers](../app-shell/HUMAN_SHELL_BLOCKERS.md) — the hand-curated model for this format

Open rows from this surface's checklists that look like they need a **human**:
a decision, an external credential, provider billing, a deployed host, or manual
evidence. No agent closes these regardless of fleet size.

> **First-pass extraction — needs an owner review.** These rows were matched by
> keyword, then filtered for the known false-positive shapes. The App Shell
> audit found ~40% of *raw* keyword hits were not real blockers — but that was
> measured before filtering, and the dominant shapes it found (verification
> narrative, styling debt) are now stripped upfront. So **treat ~40% as an
> app-shell-derived upper bound, not a per-surface measurement** — the residual
> rate here is likely lower, and over-pruning would discard real blockers.
> **This doc owns no rows** — close each one in the source checklist cited
> beside it.

| | Count |
| --- | ---: |
| Needs a human / credential / provider | 46 |
| Needs a deployed or public host | 34 |
| **Total candidate blockers** | **80** |
| Checklists scanned | 28 |

## Needs a human, credential, or provider (46)

Decisions, external accounts, API keys, billing, and manual evidence.

- [ ] Record App Shell DNS + HTTPS cert evidence.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/chat-app-codex-spark-checklist-2026-06-22.md:51`</sub>
- [ ] Add DNS records for the production App Shell origin.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:107`</sub>
- [ ] For each exposed production channel, verify credential setup.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:121`</sub>
- [ ] For each exposed production channel, verify provider error handling.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:126`</sub>
- [ ] Keep planned Meta/provider channels hidden until all bridge checks pass.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:128`</sub>
- [ ] Revoke provider webhooks during workspace deactivation where provider APIs support it.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:134`</sub>
- [ ] Billing page shows subscription state and supports payment method/invoice access.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:147`</sub>
- [ ] Security review confirms billing authorization.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:154`</sub>
- [ ] Security review confirms secret handling.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:156`</sub>
- [ ] Add a contract test that every production-visible provider has the required backend route/facade coverage.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md:146`</sub>
- [ ] Verify all outbound provider routes allowed by `apps/chat-app/src/app/api/backend/route-policy.ts`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md:153`</sub>
- [ ] Add frontend gating so planned provider helpers cannot be invoked from production UI.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md:156`</sub>
- [ ] Extract provider-specific send/action policy only where it reduces coupling.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md:163`</sub>
- [ ] Provider support states are represented as explicit capabilities, not inferred from catalog membership.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md:202`</sub>
- [ ] Sequencing tie-in: register each Track-2 domain's READ capabilities in the SAME adapter pass as its panel (one pass serves human inbox + model).
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md:33`</sub>
- [ ] Add the domain's read routes to `apps/chat-app/src/app/api/backend/route-policy.ts` (allowlist).
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md:39`</sub>
- [ ] Extract each Track-2 domain surface into its own lazy feature module under `src/features/<domain>/`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md:71`</sub>
- [ ] Make Track 1's `CapabilityRegistry` the clean interface (typed `Capability` + handler binding) for ALL cross-domain access.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md:77`</sub>
- [ ] Confirm each domain adapter wraps a clean handler so a future service split changes only the handler binding — not the model contract or the inbox panel.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md:78`</sub>
- [ ] Every cross-domain reach goes through the capability registry / `/backend/*` proxy — never a new direct import (don't entrench the monolith).
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md:90`</sub>
- [ ] Define a `Capability` type in the gateway: `id`, `domain`, `kind` (READ/ACTION), `description`, `inputSchema` (JSON Schema), `requiredScope`, `handler`, `safety` (dryRunDefault/allowNetwork/idempotent).
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_OMNI_ORCHESTRATION_CHECKLIST.md:13`</sub>
- [ ] Add `registry.toolSchemasFor(session)` that emits provider-ready tool schemas from registered capabilities, filtered by `requiredScope`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_OMNI_ORCHESTRATION_CHECKLIST.md:15`</sub>
- [ ] Add provider tool-calling to `llm-plugin/src/providers.js`: pass `tools` param, parse `tool_calls` from the response (author against the `claude-api` skill).
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_OMNI_ORCHESTRATION_CHECKLIST.md:32`</sub>
- [ ] Finance: `finance.snapshot.get`, `finance.txns.search` (extend beyond the existing Plaid manual sync).
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_OMNI_ORCHESTRATION_CHECKLIST.md:53`</sub>
- [ ] For each domain: add routes to the frontend allowlist, register capabilities, add scope checks, add a dispatch test.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_OMNI_ORCHESTRATION_CHECKLIST.md:60`</sub>
- [ ] Prove LinkedIn manual sync imports page posts and comments into Chat.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md:21`</sub>
- [ ] Prove Gmail manual mailbox sync for a user-scoped inbox.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md:24`</sub>
- [ ] Prove Microsoft Mail manual mailbox sync for a user-scoped inbox.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md:25`</sub>
- [ ] Browser smoke `/chat` settings, identity panel, approval queue, and one provider-backed conversation per channel.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md:143`</sub>
- [ ] Every provider has a health state and pause state.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md:151`</sub>
- [ ] Cold email has compliance fields, DNS proof, unsubscribe proof, bounce handling, and send-budget enforcement.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md:153`</sub>
- [ ] Encrypt refresh tokens with the chat integration secret key material.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PERSONAL_INBOX_LINKING_CHECKLIST.md:32`</sub>
- [ ] Store native mailbox provider cursors in `sync_cursors`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PERSONAL_INBOX_LINKING_CHECKLIST.md:37`</sub>
- [ ] Normalize provider labels and attachments into chat records.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PERSONAL_INBOX_LINKING_CHECKLIST.md:47`</sub>
- [ ] Show connected address, provider, owner scope, sync status, and last sync.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PERSONAL_INBOX_LINKING_CHECKLIST.md:53`</sub>
- [ ] Add inbox filters for mailbox/provider in `/chat`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PERSONAL_INBOX_LINKING_CHECKLIST.md:56`</sub>
- [ ] Prove `integration_provider_freshness_cursors` updates after first-pass manual sync.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PERSONAL_INBOX_LINKING_CHECKLIST.md:65`</sub>
- [ ] Audit outbound sends with user id, provider, mailbox, recipient, and conversation id.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PERSONAL_INBOX_LINKING_CHECKLIST.md:74`</sub>
- [ ] Verify replies thread back to the provider conversation.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PERSONAL_INBOX_LINKING_CHECKLIST.md:75`</sub>
- [ ] Add failure UI for expired auth, provider throttling, and send rejection.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PERSONAL_INBOX_LINKING_CHECKLIST.md:76`</sub>
- [ ] Add DNS records and confirm HTTPS certificate issuance.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md:49`</sub>
- [ ] Validate each channel has credential setup, webhook verification, send path, inbound path, delivery status, error handling, and retry/dead-letter behavior.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md:144`</sub>
- [ ] The billing page shows subscription state and supports payment method/invoice access.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md:197`</sub>
- [ ] Security review confirms tenancy isolation, billing authorization, webhook signatures, and secret handling.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md:202`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/marketing/EmailManagerPage.tsx` _(from backend-hydration-shard-12-app-shell-sandbox-tools-2026-07-21.md)_ — DECLINED — not chat-app's domain. This is a bulk marketing-email campaign manager (mock `EmailCampaign[]` — sends/opens/clicks/bounces), not chat-app's 1:1/group conversational inbox. Hard evidence this belongs to **creative-app**, not chat-app: (1) `apps/app-shell-app/src/sandbox/src/app/App.tsx` already routes `/marketing/email-manager` to `<CrossAppRedirect to="/creative/email-manager" />` (its own `EmailManagerPage` lazy import is dead/unrouted, pre-existing); (2) creative-app has a real, routed `/creative/email-manager` (`apps/creative-app/src/app/route-registry.ts` line 525, `apps/creative-app/src/app/features/channels/pages.tsx` `createChannelProgramRouteComponent("email-manager")`). Leaving unchecked per protocol ("misclassified... annotate DECLINED and leave unchecked"); no chat-app or sandbox-routing edit made for this bullet.
      <sub>`.agents/Scrolls/checklists/backend-hydration-port-chat-app-2026-07-21.md:23`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/marketing/SMSManagerPage.tsx` _(from backend-hydration-shard-12-app-shell-sandbox-tools-2026-07-21.md)_ — DECLINED — not chat-app's domain, same evidence pattern as `EmailManagerPage.tsx` above: sandbox already redirects `/marketing/sms-manager` → `/creative/sms-manager` (dead `SMSManagerPage` lazy import, pre-existing); creative-app owns the real routed `/creative/sms-manager` (`route-registry.ts` line 527, `features/channels/pages.tsx` `createChannelProgramRouteComponent("sms-manager")`). Leaving unchecked; no edit made.
      <sub>`.agents/Scrolls/checklists/backend-hydration-port-chat-app-2026-07-21.md:24`</sub>

## Needs a deployed or public host (34)

Cannot be proven from local code — needs a real deployment.

- [ ] Run chat production-health checks against a live origin and record `/chat/`, `/chat/api/backend/session/check`, `/chat/api/backend/chat-app`, `/chat/api/backend/ably/token`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/chat-app-codex-spark-checklist-2026-06-22.md:37`</sub>
- [ ] Verify sign-in flow against the production URL shape.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/chat-app-codex-spark-checklist-2026-06-22.md:41`</sub>
- [ ] Verify `/backend/chat-app` returns a non-empty Postgres snapshot in Docker/staging with `CHATAPP_EMPTY_MODEL_ENABLED=false`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/chat-app-codex-spark-checklist-2026-06-22.md:50`</sub>
- [ ] Add production readiness evidence before enabling auto-send for real customer channels.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHATBOT_CONVERSATION_CONTROL_CHECKLIST.md:140`</sub>
- [ ] Run the app-local production health contract against the live stack.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:90`</sub>
- [ ] Verify sign-in works through the production URL shape.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:96`</sub>
- [ ] Create production Whop products/prices for Chat plans.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:109`</sub>
- [ ] Record production webhook idempotency proof.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:117`</sub>
- [ ] For each exposed production channel, verify webhook verification.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:122`</sub>
- [ ] For each exposed production channel, verify outbound send.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:123`</sub>
- [ ] For each exposed production channel, verify inbound receive.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:124`</sub>
- [ ] For each exposed production channel, verify delivery status updates.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:125`</sub>
- [ ] For each exposed production channel, verify retry or dead-letter behavior.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:127`</sub>
- [ ] Verify abuse controls do not block the production sandbox test channel.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:139`</sub>
- [ ] New user can visit the production URL, sign up, verify email, and create a workspace.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:143`</sub>
- [ ] User can complete onboarding and connect at least one supported production channel.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:145`</sub>
- [ ] Production smoke tests pass.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md:151`</sub>
- [ ] Verify `/chat/api/backend/chat-app` returns a backend model and does not silently fall back to lab/empty data in production-like mode.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md:58`</sub>
- [ ] Verify authenticated public Chat load if production-safe credentials are available.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md:83`</sub>
- [ ] Confirm production chat SQL root is `services/chat/db/chat`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md:173`</sub>
- [ ] Update `apps/chat-app/db/postgres-schema/README.md` if any production migration roots are stale.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md:177`</sub>
- [ ] Add a checklist/report row whenever production migration roots move.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md:180`</sub>
- [ ] Public `leadcaravan.com/chat` proof is complete or explicitly marked out of scope for the release.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md:200`</sub>
- [ ] Verify the live `/chat` route after deploy and record route/browser evidence.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_UI_REDESIGN_2026-07-30.md:44`</sub>
- [ ] Prove LinkedIn page token can create a post in a non-production/test-safe account.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md:20`</sub>
- [ ] Verify a local or deployed authenticated session resolves to `benji@leadcaravan.com`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PERSONAL_INBOX_LINKING_CHECKLIST.md:13`</sub>
- [ ] Decide whether personal inboxes are read-only or send-capable for the first production pass.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PERSONAL_INBOX_LINKING_CHECKLIST.md:72`</sub>
- [ ] Verify `/backend/chat-app` returns a non-empty Postgres-backed snapshot in Docker/staging with `CHATAPP_EMPTY_MODEL_ENABLED=false`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md:56`</sub>
- [ ] Create production products/prices in the processor dashboard.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md:87`</sub>
- [ ] A new user can visit the production URL, sign up, verify email, and create a workspace.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md:193`</sub>
- [ ] Production smoke tests and webhook replay tests pass.
      <sub>`.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md:201`</sub>
- [ ] Document rollback behavior for contract, registry, dispatcher, and individual app onboarding.
      <sub>`.agents/Scrolls/checklists/chat-app-shell-intent-and-tool-routing-checklist-2026-07-16.md:150`</sub>
- [ ] Exact deployed shell and Chat routes are identified.
      <sub>`.agents/Scrolls/checklists/chat-app-shell-intent-and-tool-routing-checklist-2026-07-16.md:195`</sub>
- [ ] Authenticated live execution is proven on the deployed origin.
      <sub>`.agents/Scrolls/checklists/chat-app-shell-intent-and-tool-routing-checklist-2026-07-16.md:196`</sub>

## Checklists scanned (28)

- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/chat-app-codex-spark-checklist-2026-06-22.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/chat-app.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/chat-components.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT.final.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHATBOT_CONVERSATION_CONTROL_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_MICRO_ANIMATION_AUDIT_2026-07-31.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_UI_REDESIGN_2026-07-30.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_DS_GAP_CLOSURE_2026-07-11.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_OMNI_ORCHESTRATION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_PANEL_AND_COMPOSER_REVIEW_CHECKLIST_2026-06-22.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CODEX_SPARK_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/NEXUS_TERMINAL_VERTICAL_SLICE_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PERSONAL_INBOX_LINKING_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md`
- `.agents/Scrolls/checklists/backend-hydration-port-chat-app-2026-07-21.md`
- `.agents/Scrolls/checklists/chat-app-motion-implementation-checklist-2026-07-31.md`
- `.agents/Scrolls/checklists/chat-app-shell-intent-and-tool-routing-checklist-2026-07-16.md`
- `.agents/Scrolls/checklists/CHAT_APP_30_DAY_TOOLTIP_ONBOARDING_STRATEGY_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CHAT_APP_CLASS_ATTACHMENT_SCAN_2026_04_29_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CHAT_APP_PRODUCTION_READINESS_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CHAT_APP_SEVERITY_CONFIRMATION_2026_06_15_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CHAT_APP_STYLING_REVIEW_AND_TOKEN_FIXES_2026_06_22_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CHAT_APP_SURFACE_REVIEW_2026_06_25_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/non-shell-chat-app-micro-animation-audit-2026-07-31.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
