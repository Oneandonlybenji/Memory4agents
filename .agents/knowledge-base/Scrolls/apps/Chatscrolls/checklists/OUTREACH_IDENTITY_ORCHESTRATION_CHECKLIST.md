# Outreach Identity Orchestration Completion Checklist

Date: 2026-06-07
Owner: Chat app
Strategy: `apps/chat-app/scrolls/strategies/OUTREACH_IDENTITY_ORCHESTRATION_STRATEGY.md`

## P0 Policy And Safety

- [x] Document that LinkedIn automation must not scrape or automate prohibited website activity.
- [x] Document that Multilogin-style browser profiles are allowed only for human-operated session custody and identity separation.
- [x] Document CAN-SPAM and provider-limit requirements for cold email.
- [x] Add a runtime policy flag that blocks LinkedIn bot/profile automation paths by default.
- [ ] Add a suppression check before every outbound email, SMS, phone, DM, and public comment action.
- [x] Add a global do-not-contact model shared across all channels.
- [x] Add per-channel opt-out states: email unsubscribe, SMS STOP, phone DNC, social do-not-DM.
- [x] Add audit events for every queued, approved, sent, failed, suppressed, and replied outreach action.

## P0 Current Provider Proof

- [ ] Prove LinkedIn page token can create a post in a non-production/test-safe account.
- [ ] Prove LinkedIn manual sync imports page posts and comments into Chat.
- [ ] Prove LinkedIn comment reply sends from a Chat conversation.
- [ ] Prove Mailgun outbound email send and inbound reply threading.
- [ ] Prove Gmail manual mailbox sync for a user-scoped inbox.
- [ ] Prove Microsoft Mail manual mailbox sync for a user-scoped inbox.
- [ ] Prove Twilio SMS outbound and inbound webhook.
- [ ] Prove Twilio phone token, outbound call, and call log.
- [ ] Prove WhatsApp outbound and inbound for the selected Twilio or Meta path.
- [ ] Prove Messenger outbound text and inbound webhook for a Facebook Page.
- [ ] Prove X outbound/sync path where credentials and permissions are available.
- [ ] Prove Telegram, Slack, Teams, and Discord bridges where they are part of outreach.

## P0 Data Model

- [x] Add `outreach_identities` or equivalent app model registry.
- [x] Add `outreach_channel_accounts` mapped to `inbox_os.channel_accounts` and runtime credential owners.
- [x] Add `outreach_campaigns`.
- [x] Add `outreach_sequences`.
- [x] Add `outreach_sequence_steps`.
- [x] Add `outreach_action_queue`.
- [x] Add `outreach_suppression_rules`.
- [x] Add `outreach_health_events`.
- [x] Add `outreach_audit_events`.
- [x] Add identity/session-profile metadata for human-operated browser profiles.
- [x] Add migration/read-model tests proving every channel account has an owner identity and provider.

## P0 Queue And Approval Engine

- [ ] Queue all outbound actions before execution.
- [x] Require approval for first-touch LinkedIn, social DM, public comment, and phone/SMS actions.
- [x] Require approval for any generated message above risk threshold.
- [x] Enforce identity-level daily and hourly budgets.
- [x] Enforce channel-account daily and hourly budgets.
- [x] Enforce campaign-level caps.
- [x] Enforce local time windows for email, phone, SMS, and DMs.
- [x] Add retry states: pending, scheduled, sent, failed, suppressed, paused, replied.
- [x] Add manager override with reason and audit event.

## P0 LinkedIn

- [x] Existing backend has LinkedIn post creation, post/comment sync, and comment reply paths.
- [x] Route LinkedIn send/comment actions through the outreach action queue.
- [x] Add LinkedIn identity health: token expiration, API failure, restriction/challenge signal, manual pause.
- [x] Add public-comment approval before first comment per post/prospect.
- [x] Add duplicate-comment prevention by provider object id and normalized text.
- [x] Add campaign attribution for imported LinkedIn replies/comments.
- [x] Add UI labels that distinguish LinkedIn page comments from personal LinkedIn DMs/manual tasks.
- [x] Add manual task type for LinkedIn profile/member outreach instead of prohibited bot sends.

## P0 Cold Email

- [x] Add domain and mailbox readiness checks: SPF, DKIM, DMARC, bounce domain, tracking domain.
- [x] Add per-mailbox send budgets.
- [x] Add per-domain send budgets.
- [x] Add reply-to and physical address fields for commercial email campaigns.
- [x] Add unsubscribe link or reply-based opt-out path.
- [x] Add bounce/complaint ingestion and automatic suppression.
- [x] Add template variation and duplicate-content guard.
- [x] Add Gmail/Microsoft/Mailgun sender selection rules.
- [x] Add deliverability health events and automatic pause thresholds.

## P0 DMs And Social Channels

- [x] Route WhatsApp sends through the outreach action queue.
- [x] Route Messenger sends through the outreach action queue.
- [x] Route X DMs/comments through the outreach action queue where supported.
- [x] Route Telegram/Slack/Teams/Discord sends through the queue when used for outreach.
- [x] Add reply-window checks for WhatsApp, Messenger, Instagram, and similar channels.
- [x] Add channel-specific template/task fallback when a freeform DM window is closed.
- [x] Add one unified reply attribution model across email, DMs, comments, SMS, and phone.

## P0 Phone Outreach

- [x] Add phone consent and calling-window checks before call tasks.
- [x] Add DNC/suppression lookup before calls.
- [x] Add caller-id ownership validation.
- [x] Add call disposition capture.
- [x] Add voicemail/drop policy controls.
- [x] Add SMS follow-up consent check after calls.
- [x] Add phone outreach attribution to campaign and identity.

## P0 UI Panels

- [x] Add Outreach Identities panel.
- [x] Add Identity detail modal with channel accounts, health, budgets, custody, and audit.
- [x] Add Channel Account modal for credentials, owner scope, send/receive mode, budgets, and pause state.
- [x] Add Campaign Sequence builder.
- [x] Add Approval Queue panel.
- [x] Add Suppression List panel.
- [x] Add Health Events panel.
- [x] Add Unified Replies panel filtered by identity, campaign, provider, and owner.
- [x] Add LinkedIn-specific view for page posts/comments and manual profile tasks.
- [x] Add Cold Email readiness panel for DNS, limits, bounce/complaint health, and unsubscribe proof.

## P1 Multilogin / Browser Profile Custody

- [x] Add optional `identity_session_profiles` registry.
- [x] Store external profile id, provider (`multilogin` or other), owner, assigned operator, and purpose.
- [x] Do not store raw browser passwords or exported cookies in source.
- [x] Add launch audit events.
- [x] Add operator assignment and profile checkout/check-in.
- [x] Add “manual task only” guard for browser-profile actions.
- [x] Add policy copy that browser isolation is not a permission to bypass platform rules.
- [x] Add admin kill switch for browser-profile orchestration.

## P1 AI Assistance

- [x] Add draft generation for email/DM/comment/call notes.
- [x] Add source grounding from CRM/contact/campaign context.
- [x] Add risk scoring for claims, sensitive data, repetition, and channel policy.
- [x] Add approval requirement for first-touch generated copy.
- [x] Add reply classification: positive, neutral, objection, unsubscribe, bounced, meeting intent, wrong person.
- [x] Add next-best-action suggestions without auto-sending by default.

## Verification Commands

- [x] `bun test apps/chat-app/src/app/chat-config.test.ts apps/chat-app/src/app/logic/contactChannelSwitching.test.ts apps/chat-app/chat_components/SettingsPanel.test.ts apps/chat-app/src/app/api/backend/route-policy.test.ts apps/app-shell-next/src/app/data/profile-integrations.test.ts`
- [x] `bun test apps/chat-app/src/app/logic/outreachIdentityOrchestration.test.ts`
- [x] `bun test apps/chat-app/chat_components/OutreachWorkspacePanel.test.tsx apps/chat-app/src/app/logic/chatAppPanels.test.tsx apps/chat-app/src/app/hooks/useChatAppShellState.test.ts apps/chat-app/src/app/chat-alpha-readiness.test.ts`
- [x] `bun run --cwd apps/chat-app/src/app check-types`
- [x] `./gradlew :test -x :app-shell:test --tests chat.gateway.outreach.OutreachOutboundGuardServiceTest --tests chat.gateway.outreach.OutreachProviderBridgeGuardContractTest --tests chat.gateway.outreach.OutreachOutboundQueueRepositoryTest --tests chat.gateway.integrations.mailgun.MailgunChatBridgeServiceTest`
- [x] Backend chat-gateway tests for LinkedIn, Messenger, WhatsApp, Mailgun, Twilio, X, Telegram, Slack, Teams, Discord, iMessage, and manual sync catalogs.
- [ ] Browser smoke `/chat` settings, identity panel, approval queue, and one provider-backed conversation per channel.
- [ ] Authenticated runtime proof for one test-safe outreach identity across LinkedIn, cold email, WhatsApp/Messenger, and phone.

## Exit Criteria

- [ ] Every outbound action goes through the queue.
- [ ] Every send has identity, channel account, campaign, contact/prospect, and audit metadata.
- [ ] Every channel checks suppression before send.
- [ ] Every provider has a health state and pause state.
- [ ] LinkedIn profile/member outreach is human-tasked unless explicitly API-approved.
- [ ] Cold email has compliance fields, DNS proof, unsubscribe proof, bounce handling, and send-budget enforcement.
- [ ] Phone outreach has consent/DNC/calling-window proof.
- [ ] Unified inbox can show replies across email, LinkedIn, Messenger, WhatsApp, SMS, phone, and supported social/team channels.
