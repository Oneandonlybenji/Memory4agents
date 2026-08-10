# CHAT.final — Chat App Checklist Master Index & P0/P1/P2 Priority

Single source of truth linking **every** Chat-app checklist and ranking each one P0/P1/P2
by ship-impact. Priority is assigned per-checklist (the whole checklist as a unit), then the
remaining open work inside each is summarized so you can burn down top-to-bottom.

- **P0 — Ship-blockers.** A paying customer cannot safely sign up, pay, and use chat in production until these close. Legal/compliance and production-runtime proof live here.
- **P1 — Core capability & experience.** Makes chat genuinely good and differentiated. Not release-gating for a first paid channel, but the reason to build chat at all.
- **P2 — Hygiene, polish, mechanical, and closed.** Tokenization, component inventory, bounded Spark slices, and already-complete review checklists kept for the record.

Generated 2026-07-10 from live checklist state. Counts refreshed 2026-07-25. All links are relative to this
`checklists/` directory. Counts are `done/total`; refresh by re-running the grep in each file.

---

## Snapshot (all active checklists)

| Priority | Checklist | Done/Total | State |
| --- | --- | --- | --- |
| **P0** | [PRODUCTION_READINESS_CHECKLIST.md](./PRODUCTION_READINESS_CHECKLIST.md) | 111/128 | 17 open — URL/DNS, billing, webhooks, prod smoke |
| **P0** | [CHAT_APP_COMPLETION_CHECKLIST.md](./CHAT_APP_COMPLETION_CHECKLIST.md) | 57/107 | 50 open — release-to-production gate |
| **P0** | [CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md](./CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md) | 49/118 | 69 open — backend/runtime/authenticated-public proof gates |
| **P0** | [OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md](./OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md) | 87/111 | 24 open — suppression/compliance + per-channel proof |
| **P1** | [CHATBOT_CONVERSATION_CONTROL_CHECKLIST.md](./CHATBOT_CONVERSATION_CONTROL_CHECKLIST.md) | 79/84 | 5 open — activate auto-send safely |
| **P1** | [CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md](./CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md) | 11/54 | 43 open — cross-app surface + decompose monolith |
| **P1** | [CHAT_OMNI_ORCHESTRATION_CHECKLIST.md](./CHAT_OMNI_ORCHESTRATION_CHECKLIST.md) | 0/51 | 51 open — capability registry + agentic loop (greenfield) |
| **P1** | [PERSONAL_INBOX_LINKING_CHECKLIST.md](./PERSONAL_INBOX_LINKING_CHECKLIST.md) | 18/54 | 36 open — Gmail/Microsoft OAuth inbox linking |
| **P2** | [chat-app-codex-spark-checklist-2026-06-22.md](./chat-app-codex-spark-checklist-2026-06-22.md) | 17/35 | 18 open — bounded Spark slices |
| **P2** | [chat-components.md](./chat-components.md) | 107/109 | 2 open — component inventory / DS coverage |
| **P2** | [chat-app.md](./chat-app.md) | 18/20 | 2 open — CSS tokenization hygiene |
| **P2** | [CHAT_PANEL_AND_COMPOSER_REVIEW_CHECKLIST_2026-06-22.md](./CHAT_PANEL_AND_COMPOSER_REVIEW_CHECKLIST_2026-06-22.md) | 11/11 | ✅ closed |
| **P2** | [CODEX_SPARK_CHECKLIST.md](./CODEX_SPARK_CHECKLIST.md) | 75/75 | ✅ closed |

Totals across active checklists: **640 done / 957 tracked** (~317 open).

---

## P0 — Ship-blockers

Nothing about chat is "shippable to a paying customer" until these four close. The common
thread is **production runtime + money + compliance proof**, which no amount of green
unit tests substitutes for.

### [PRODUCTION_READINESS_CHECKLIST.md](./PRODUCTION_READINESS_CHECKLIST.md) — 111/128
The literal go-live gate: production URL where a customer can sign up, pay, onboard, use chat, manage billing, and offboard. Remaining open work clusters:
- **URL / DNS / TLS** — add DNS records, confirm HTTPS cert issuance.
- **Billing** — create production products/prices; verify all payment webhooks (checkout completed, subscription created/updated/canceled, invoice paid/failed, refund).
- **Data proof** — `/backend/chat-app` returns a non-empty Postgres snapshot with `CHATAPP_EMPTY_MODEL_ENABLED=false`.
- **Lifecycle** — workspace deactivation (stop sends, disable jobs, revoke webhooks, preserve read-only history); abuse controls (spam/mass-message/suspicious accounts/failed payments).
- **End-to-end acceptance** (9 rows) — signup→verify→workspace, pay→entitlements, onboarding→connect a channel, send/receive on a paid channel, billing page, invite/remove user, cancel→read-only, prod smoke + webhook replay, and a **security review** (tenancy isolation, billing authz, webhook signatures, secret handling).

### [CHAT_APP_COMPLETION_CHECKLIST.md](./CHAT_APP_COMPLETION_CHECKLIST.md) — 57/107
The "finish the app to a verified release" gate. 50 open rows. Frontend/backend/contracts unit + type + CI evidence is green; what's left is **non-empty backend snapshot proof, first-launch provider/channel scope, and a production smoke through the current App Shell / public routing** (blocked historically by root build-plan drift on `game`/`sandbox` filters).

### [CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md](./CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md) — 49/118
Turns the 2026-06-25 surface review into closure work. Security hardening of the backend facade (timeout enforcement, no client-controlled `x-forwarded-for`/`x-real-ip`, origin-derived mutation origin, non-prod-gated CSRF bypass), Chat app typecheck, Chat app build with TypeScript failure enforcement, app-local tests, focused facade/route tests, the isolated chat-gateway Gradle selector, and unauthenticated public `leadcaravan.com/chat` routing are now checked. The 69 open rows are the remaining **proof gates**: green chat backend tests through the isolated path, **live local `/chat/` runtime proof**, and authenticated public Chat load if production-safe credentials are available. This is P0 because it's the evidence layer the other two P0s depend on.

### [OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md](./OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md) — 87/111
Mostly done, but the open rows include **hard legal blockers**, so it stays P0:
- **Compliance** — a **suppression check before every outbound email/SMS/phone/DM/comment**; every channel checks suppression before send; cold email compliance fields + DNS/unsubscribe/bounce/send-budget; phone consent/DNC/calling-window.
- **Queue invariant** — every outbound action goes through the queue with identity/channel-account/campaign/contact/audit metadata; every provider has health + pause state.
- **Per-channel provider proof** (LinkedIn, Mailgun, Gmail, Microsoft Mail, Twilio SMS/phone, WhatsApp, Messenger, X, Telegram/Slack/Teams/Discord) — each unproven until a test-safe send+inbound is captured.
- **Runtime** — browser smoke of `/chat` settings/identity/approval-queue and one authenticated outreach identity across LinkedIn/cold-email/WhatsApp/phone.

---

## P1 — Core capability & experience

The reason to build chat: an agentic, cross-app, multi-inbox surface. Not first-paid-channel
gating, but where the product value lives.

### [CHATBOT_CONVERSATION_CONTROL_CHECKLIST.md](./CHATBOT_CONVERSATION_CONTROL_CHECKLIST.md) — 79/84
The control plane (draft/route/send/escalate/update via audited backend tools) is 94% done and near the P0 line. 5 open rows are the **safe-activation gate**: runtime proof that comm-matrix analysis artifacts persist for a live request; a human-approved decision sends exactly one message and persists the result; idempotency/cooldown skips a repeated trigger; opt-out/closed conversation blocks automation; and **production-readiness evidence before enabling auto-send on real customer channels**. Close these before any auto-send goes live (it gates P0 outreach auto-send too).

### [CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md](./CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md) — 11/54
Engineering/architecture pass to make chat the cross-app surface: surface latent domains in the inbox, kill zombie plumbing (Airtable sync `410 GONE`, zero `@KafkaListener` consumers), and decompose the in-process monolith. Critical-path rule: converge Tracks 1+2+4a per domain in one adapter pass. (End-user UX polish is a separate `saas-page-review`.)

### [CHAT_OMNI_ORCHESTRATION_CHECKLIST.md](./CHAT_OMNI_ORCHESTRATION_CHECKLIST.md) — 0/51
Greenfield and the biggest strategic bet: let chat reach every sub-app as **typed capabilities** (Track A: `Capability` type, `CapabilityRegistry`, provider-ready tool schemas, CRM as reference adapter) then let the model decide + call tools in a **bounded agentic loop** (Track B). Dry-run-first, per-capability authz throughout. Build Track A before Track B. High value, high effort — sequence after the P0 gate is within reach.

### [PERSONAL_INBOX_LINKING_CHECKLIST.md](./PERSONAL_INBOX_LINKING_CHECKLIST.md) — 18/54
OAuth-based personal inbox linking (Gmail + Microsoft Mail) for `benji@leadcaravan.com`, distinct from Mailgun domain email. Open work spans backend OAuth route contracts, encrypted-token storage in `inbox_os.auth_connections`, `channels`/`channel_accounts`/`sync_cursors` rows, Gmail history-id + Microsoft delta sync, a Chat settings panel with connect/reconnect/pause/remove, and a live OAuth+sync proof pass. Decide read-only vs send-capable for the first production pass before adding send scopes.

---

## P2 — Hygiene, polish, mechanical & closed

Keep chat healthy and keep the record straight; none of these block ship or capability.

### Open
- **[chat-app-codex-spark-checklist-2026-06-22.md](./chat-app-codex-spark-checklist-2026-06-22.md) — 17/35.** Bounded, mechanical Spark slices (source-level + scoped verification). Excludes DNS/cert/payment/provider/governance decisions, which route up to the P0 canonical checklists.
- **[chat-components.md](./chat-components.md) — 107/109.** Component inventory & DS coverage: remaining rows are Storybook/API coverage and keyboard/responsive/forced-colors/reduced-motion verification.
- **[chat-app.md](./chat-app.md) — 18/20.** CSS tokenization hygiene (already 0 raw colors/units/effects). Open: forced-colors legibility and a post-migration build/type check.

### Closed (retained for evidence)
- **[CHAT_PANEL_AND_COMPOSER_REVIEW_CHECKLIST_2026-06-22.md](./CHAT_PANEL_AND_COMPOSER_REVIEW_CHECKLIST_2026-06-22.md) — 11/11 ✅.** Composer/panel review findings all closed (attachment/suggestion draft-race guards, CRM fetch-failure surfacing).
- **[CODEX_SPARK_CHECKLIST.md](./CODEX_SPARK_CHECKLIST.md) — 75/75 ✅.** Spark routing/fit checklist complete; routes evidence-heavy closure into the P0 canonical checklists.

---

## Legacy / superseded (do not burn down here)

Under [`./legacy/`](./legacy/) — kept for history; superseded by the active checklists above.
- [legacy/chat-app-project-chat-link-checklist.md](./legacy/chat-app-project-chat-link-checklist.md) — 6/28
- [legacy/chat-app-test-setup-checklist.md](./legacy/chat-app-test-setup-checklist.md) — 0/70
- [legacy/chat-gateway/chat-app-package-service-completion-checklist.md](./legacy/chat-gateway/chat-app-package-service-completion-checklist.md) — 30/48
- [legacy/chat-gateway/chat-gateway-cleanup-checklist.md](./legacy/chat-gateway/chat-gateway-cleanup-checklist.md) — 4/10
- `legacy/memory/*` — duplicate snapshots of the two link/test-setup lists above.

Related lanes outside this directory (chat-adjacent, owned elsewhere):
- Design-system: `.agents/Scrolls/checklists/DS-checklists/app-components/chat-components.md`, `.../by-source/design_system/base/checklists/app-tokenization|app-pages/apps/chat-app.md`
- Services: `.agents/Scrolls/checklists/by-source/services/chat/chat-gateway/chat_docs/*`

---

## Suggested burn-down order

1. **P0 proof spine** — `CHAT_APP_SURFACE_REVIEW` live/local + public routing proof → unblocks `CHAT_APP_COMPLETION` snapshot/smoke → `PRODUCTION_READINESS` URL/DNS/billing/webhooks + security review.
2. **P0 compliance** — `OUTREACH_IDENTITY` suppression-before-send + queue invariant (legal), then per-channel proof for the *first* launch channel only.
3. **P1 safe auto-send** — finish `CHATBOT_CONVERSATION_CONTROL` 5 rows before enabling any automation.
4. **P1 capability** — `CHAT_OMNI_ORCHESTRATION` Track A, `PERSONAL_INBOX_LINKING` read-only pass, `CHAT_EXPERIENCE_IMPROVEMENT` per-domain adapter passes.
5. **P2** — fold into whatever domain/component you're already touching; don't schedule standalone.
