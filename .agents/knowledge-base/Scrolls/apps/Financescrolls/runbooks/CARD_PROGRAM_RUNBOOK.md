# Finance Card Program Runbook

Created: 2026-06-06

This runbook defines the provider-neutral operating contract for Finance card management. It does not prove production readiness by itself; the checklist remains open until provider sandbox events, authenticated probes, database row counts, and browser no-PAN evidence exist.

## Ownership

- Service owner: Finance Platform Operations.
- Security owner: Security Engineering for PCI scope review, webhook signing policy, and secret storage approval.
- Provider owner: unset until provider selection is complete. The selected issuer or processor must be recorded before production credentials are configured.
- Escalation: Finance Platform Operations triages card command failures, webhook backlog, and authorization latency; Security Engineering joins for signature failures, suspected replay, token leakage, or cardholder-data concerns.

## Secret And Environment Contract

Store secrets only in approved environment or secret-manager storage. Do not commit provider credentials, webhook secrets, card tokens, PAN, CVV, PIN, or sensitive authentication data.

- `finance.ingestion.token`: shared token for Finance ingestion-style machine routes; required for card webhook and authorization endpoints before provider-specific auth is added.
- `finance.cards.webhook-signing-secret`: HMAC signing secret for provider card webhook verification; required in production when Finance integrations are enabled.
- `FINANCE_CARD_PROVIDER`: selected provider identifier, for example `stripe`, `marqeta`, `adyen`, or `provider-neutral-sandbox`.
- `FINANCE_CARD_PROVIDER_ENVIRONMENT`: `sandbox`, `staging`, or `production`.
- `FINANCE_CARD_PROVIDER_API_KEY_REF`: secret-manager reference for the provider API credential, not the credential value.
- `FINANCE_CARD_PROVIDER_WEBHOOK_SECRET_REF`: secret-manager reference for the provider webhook secret.
- `FINANCE_CARD_AUTHORIZATION_TIMEOUT_MS`: real-time authorization decision timeout budget. Default target is 1500 ms with a hard provider SLA ceiling documented during provider selection.

Production startup rejects enabled Finance integrations unless `finance.ingestion.token` and `finance.cards.webhook-signing-secret` are at least 32 characters.

## Rotation Procedure

1. Finance Platform Operations opens a rotation ticket with the target environment, provider, current secret reference, new secret reference, and rollback owner.
2. Security Engineering creates the replacement secret in approved secret storage and confirms it is at least 32 characters.
3. Deploy the new secret reference to staging first, then send a signed provider sandbox webhook and verify one accepted event plus one rejected old-signature event.
4. Deploy the new secret reference to production during a low-volume window and monitor webhook failures, authorization failures, and provider retry backlog.
5. Revoke the old provider secret only after provider delivery confirms the new signature and idempotency path are healthy.
6. Record rotation time, actor, provider event IDs, affected env vars, and any replayed idempotency keys in the card-program checklist evidence.

## Webhook Verification And Replay Defense

1. Receive provider webhook through `/backend/finance/cards/webhooks/{provider}`.
2. Require `X-Finance-Ingest-Token` before parsing or processing the event.
3. Verify `signature` as `sha256=<hmac>` over `provider:providerEventId:eventType:idempotencyKey:rawPayloadHash:receivedAt` using `finance.cards.webhook-signing-secret`.
4. Store `provider`, `providerEventId`, `eventType`, `signatureVerified`, `idempotencyKey`, `rawPayloadHash`, `processingStatus`, and normalized entity links.
5. Treat `(provider, providerEventId)` and `(provider, idempotencyKey)` as idempotency keys. Replays return the existing event record and must not duplicate lifecycle, authorization, or transaction rows.
6. Do not store raw provider payloads in public frontend contracts. If raw payload retention is later approved, store only encrypted backend records with restricted access and retention limits.

## Sandbox Seed

- Non-production card-program seed rows live at `services/App-Shell/app-shell/src/main/resources/db/app-shell/seed/finance-card-program-seed.sql`.
- The seed inserts provider-neutral rows for cards, spend controls, authorizations, transactions, lifecycle events, audit events, and webhook events against the first available organization/workspace.
- The seed is lab/staging-sandbox data only. Production readiness still requires authenticated backend probes, provider sandbox evidence, and row counts from the target environment.

## Real-Time Authorization Policy

- Evaluate active card status before spend controls.
- Evaluate active controls by priority. Emergency controls outrank card controls, then cardholder controls, then provider defaults.
- Decline reasons must be normalized, for example `card_frozen`, `card_terminated`, `spend_limit_exceeded`, `merchant_category_blocked`, `merchant_country_blocked`, `funding_unavailable`, `manual_risk_override`, `provider_timeout`.
- The first provider-neutral implementation records the authorization decision and provider outcome reason. Production provider integration must prove decision latency, timeout behavior, retry behavior, and provider outcome events before promotion.
- Timeout fallback defaults to decline unless provider contract and risk approval explicitly permit stand-in approvals.

## Lifecycle And Support

- Freeze/unfreeze/terminate/replace/update-controls commands require `finance:card-admin`.
- Every command must append immutable lifecycle evidence and emit the relevant Finance platform event.
- Lost or stolen replacements require original-card termination and a replacement link before cardholder communication.
- Expired or damaged replacements must hide provider-specific same-PAN/new-PAN behavior behind neutral metadata.
- Support lookup must show masked display only, last four, status, cardholder, lifecycle events, recent authorization decisions, and webhook health.

## Support Scenarios

Use these procedures after the backend command path, provider sandbox proof, and audit evidence are available. Until then, record the incident and keep card-management promotion blocked.

### Lost Card

1. Confirm the cardholder, tenant, workspace, and masked card display through support lookup.
2. Freeze the card immediately with reason `lost_card_reported`.
3. Review recent authorizations for suspicious activity and attach provider event IDs to the support ticket.
4. Create a replacement request only after the original card freeze is recorded in lifecycle history.
5. Confirm the replacement link and cardholder communication were recorded without PAN, CVV, or PIN.

### Stolen Card

1. Freeze the card immediately with reason `stolen_card_reported`.
2. Escalate to Security Engineering if any recent authorization is disputed, high value, or outside normal geography.
3. Terminate the original card when provider policy requires cancellation rather than a reversible freeze.
4. Open a replacement request with the stolen-card flag set in provider-neutral metadata.
5. Record provider case ID, event IDs, lifecycle rows, and cardholder notification timestamp.

### Suspicious Authorization

1. Locate the authorization by provider authorization ID, card ID, amount, merchant, and received timestamp.
2. Confirm signature verification and webhook idempotency before trusting the event.
3. Freeze the card when the authorization indicates account takeover, merchant fraud, or policy bypass.
4. Record the normalized decline reason or provider outcome reason.
5. Escalate to Security Engineering when the event suggests replay, payload tampering, or sensitive-data leakage.

### Provider Outage

1. Verify provider status through the provider dashboard and internal webhook lag metrics.
2. Switch real-time authorization behavior to the approved outage policy. The default fallback is decline.
3. Disable card write commands only if provider lifecycle APIs are unavailable or unsafe to retry.
4. Track last successful provider event ID, retry backlog size, and affected card commands.
5. Restore normal mode only after provider delivery, authorization latency, and webhook replay checks are healthy.

### Webhook Backlog

1. Compare provider delivered event counts with `finance_card_webhook_events` row counts.
2. Confirm idempotency keys are preventing duplicate normalized rows.
3. Replay from the oldest unprocessed provider event ID after signature verification is confirmed.
4. Pause promotion or production rollout when backlog affects authorization, lifecycle, transaction, dispute, or funding events.
5. Record backlog start time, cleared time, replayed event IDs, and failed event IDs.

### Dispute

1. Link the dispute to the original authorization, cleared transaction, refund state, and cardholder.
2. Record provider dispute ID, evidence deadline, current status, and required Finance owner.
3. Keep report visibility blocked until the dispute state is reconciled with Finance transactions.
4. Escalate missed evidence deadlines to Finance Platform Operations and the provider owner.
5. Record every status update as lifecycle or transaction evidence.

### Negative Balance

1. Confirm whether the selected provider emits negative-balance, reserve, funding, or transfer events.
2. Freeze new card issuing when provider funding posture is below approved threshold.
3. Notify Finance Platform Operations and the provider owner with balance, event ID, and affected tenant.
4. Keep real-time authorization fallback set to decline unless risk approval grants a temporary exception.
5. Record recovery event ID, updated balance state, and authorization policy restoration time.

### Cardholder Escalation

1. Verify requester identity and authorization before sharing any card state.
2. Share only masked display, last four, status, high-level decline reason, and provider-neutral next steps.
3. Route terms, fulfillment, KYC/KYB, dispute, and chargeback questions according to the selected provider responsibility matrix.
4. Escalate suspected fraud, coercion, or sensitive-data exposure to Security Engineering.
5. Record support ticket ID, actor, card ID, communication channel, and lifecycle evidence.

### Expiring Card Reminders

1. Review `expirationReminders` from the Finance card list or detail response for cards expiring within 90 days.
2. Assign scheduled reminders to Finance Platform Operations unless the cardholder email identifies a more specific owner.
3. Escalate critical reminders at 14 days or less to the `finance-card-program` queue.
4. For physical cards, confirm provider fulfillment status before notifying the cardholder.
5. For virtual cards, confirm replacement policy and spend-control carryover before issuing the replacement.
6. Record replacement card ID, provider event ID, owner, notification timestamp, and lifecycle evidence.

## Rollback

- Disable card write commands by removing `finance:card-admin` from affected roles or disabling the card-program feature flag when one exists.
- Keep read-only card history, lifecycle events, and authorization history visible to Finance admins.
- Pause provider webhook processing only after confirming provider retry behavior and backlog capacity.
- Record rollback time, actor, reason, affected provider, last processed provider event ID, and database row counts for all card tables.

## Promotion Evidence Required

- Authenticated `GET /backend/session/check` for the test user.
- Authenticated `GET /backend/finance/cards` and card detail probes with masked display only.
- Freeze/unfreeze and spend-control update proofs with RBAC, lifecycle evidence, and database row changes.
- Provider sandbox webhook with event ID, valid signature, replay proof, normalized rows, and source metadata.
- Provider sandbox authorization with received, decided, timeout/fallback if applicable, and final provider outcome events.
- Row counts for all six card tables.
- Browser smoke showing card list, detail, command flows, declined authorization display, and no full card-number leakage.
