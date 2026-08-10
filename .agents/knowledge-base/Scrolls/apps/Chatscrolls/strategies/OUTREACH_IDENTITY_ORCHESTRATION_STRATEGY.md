# Outreach Identity Orchestration Strategy

Date: 2026-06-07
Owner: Chat app
Scope: LinkedIn, cold email, DMs, comment outreach, social inboxes, and phone outreach

## Decision

Build outreach around owned, auditable identities rather than raw automation volume.

Each sender identity should be a first-class record that owns:

- the person or brand it represents
- the channel accounts it can use
- the allowed outreach motions per channel
- rate limits, warmup state, consent/suppression state, and health
- a shared inbox thread model for replies and handoff
- an audit trail for every outbound action

Do not build an anti-detection or ToS-bypass system. Multilogin-style isolated browser profiles can be useful for human-operated session custody, team handoff, and environment separation, but they must not be used to evade LinkedIn restrictions, scrape at scale, bypass provider controls, or hide inauthentic engagement.

LinkedIn automation has a hard policy boundary: LinkedIn says third-party tools that scrape or automate activity such as adding contacts, sending messages, commenting, liking, sharing, or driving inauthentic engagement are not permitted. Treat LinkedIn as official-API-first and human-approval-first unless a specific action is covered by an approved integration permission.

## Research Notes

- We-Connect is a useful product reference for the workflow shape: LinkedIn campaigns, connection/follow-up sequences, email workflows, AI assist, unified inbox, candidate tracking, team seats, shared campaign management, role-based permissions, and auto-reply modes.
- Multilogin is a useful product reference for identity environment custody: isolated browser profiles, separate cookies/fingerprints/proxies per profile, team sharing, role-based access, cloud sync, and automation compatibility with Selenium, Playwright, and Puppeteer.
- Google Workspace/Gmail has explicit sending limits and can block sending for up to 24 hours after limits are hit.
- CAN-SPAM requires truthful commercial email headers/subject lines, opt-out handling, and sender accountability even when a vendor sends on your behalf.

Sources:

- We-Connect: https://we-connect.io/
- We-Connect pricing/features: https://we-connect.io/pricing/
- Multilogin proxy browser: https://multilogin.com/antidetect/proxy-browser/
- Multilogin web automation: https://multilogin.com/antidetect/web-automation/
- LinkedIn prohibited software: https://www.linkedin.com/help/linkedin/answer/a1341387/prohibited-software-and-extensions
- Gmail sending limits: https://support.google.com/a/answer/166852
- FTC CAN-SPAM compliance guide: https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business

## Current Repo Baseline

Already present in Chat:

- `inbox_os` schema for auth connections, inboxes, channels, channel accounts, sync cursors, contacts, identities, conversations, messages, tags, routing, templates, and automation primitives.
- Chat backend bridges for email/Mailgun, SMS/Twilio, WhatsApp, iMessage, Telegram, Slack, Teams, Discord, LinkedIn, X, Gmail manual sync, Microsoft Mail manual sync, and Messenger first-pass routing.
- LinkedIn backend support for page posts, post-thread sync, comment import, comment send, and manual sync.
- Runtime integration credential storage by `ownerScope=user|org|team`.

Main missing layer:

- a durable outreach identity registry that coordinates senders, channel accounts, sequence steps, approvals, limits, suppression, deliverability health, and cross-channel attribution.

## Target Model

### Core Entities

`outreach_identities`

- One row per human or brand sender identity.
- Example identity types: `person`, `brand`, `team`, `agency_client`.
- Fields: display name, owner user/team/org, timezone, locale, allowed channels, compliance status, health score, pause state.

`outreach_channel_accounts`

- One row per connected account under an identity.
- Maps to existing `inbox_os.channel_accounts` and runtime credential owner.
- Channel examples: LinkedIn page/member, Gmail, Microsoft Mail, Mailgun domain sender, Twilio SMS/voice, WhatsApp, Messenger, Instagram, X, Slack, Teams, Discord.
- Fields: provider id, external handle/account id, auth connection id, send mode, receive mode, daily budget, hourly budget, reply-window rules, health status.

`outreach_campaigns`

- Defines a business goal, audience, offer, compliance basis, owner, and allowed channels.
- No send happens from a campaign directly; sends happen through sequence steps and identity budgets.

`outreach_sequences`

- Ordered step graph with branching.
- Step types: email, LinkedIn comment, LinkedIn post comment reply, LinkedIn manual task, Messenger reply, WhatsApp reply, SMS, call, voicemail, X DM/comment, Slack/Teams/Discord reply, wait, branch, approval, stop.

`outreach_action_queue`

- The execution ledger.
- Every outbound action enters this queue before execution.
- Fields: identity id, channel account id, prospect/contact id, campaign id, sequence id, step id, draft content, risk score, approval state, scheduled at, executed at, provider response, retry state.

`outreach_suppression_rules`

- One suppression engine across all channels.
- Suppression types: global do-not-contact, email unsubscribe, SMS stop, phone do-not-call, social do-not-DM, company/account block, bounced mailbox, invalid phone, manual block.

`outreach_health_events`

- Tracks bounces, spam complaints, provider throttles, login challenges, token expiration, webhook failures, reply-window expiration, LinkedIn restriction signals, phone carrier failures, and abnormal send velocity.

### Identity Ownership

Use the existing owner model:

- `ownerScope=user`: personal inboxes and personal sender identities.
- `ownerScope=team`: shared sales team identities and workspace-owned channels.
- `ownerScope=org`: brand/domain/page-level accounts.

Identity records should never store raw passwords. Use OAuth where possible and runtime credential storage only for provider-issued tokens/secrets.

## Channel Strategy

### LinkedIn

Use supported API-backed actions first:

- company page post creation
- organization post listing
- comment listing/import
- comment reply where the current backend already supports it

For profile/member outreach, create manual tasks or approval tasks instead of direct bot sends unless an approved LinkedIn API permission explicitly allows the action.

Controls:

- identity-level daily action budget
- campaign-level cap
- manual approval for first touch
- comment quality checks
- no scraping-driven enrichment
- no fake engagement loops
- clear pause when LinkedIn health events indicate challenge/restriction risk

### Cold Email

Use separate deliverability domains and channel accounts where appropriate, but keep all replies in the unified inbox.

Controls:

- SPF/DKIM/DMARC proof before sending
- per-mailbox and per-domain budgets
- warmup state tracked as health metadata, not as fake engagement
- bounce and complaint handling
- unsubscribe links or reply-based opt-out
- suppression before every send
- CAN-SPAM fields: truthful routing, non-deceptive subject, physical address, opt-out path

Gmail/Microsoft personal inboxes should start with conservative manual sync/send gates. Use dedicated providers such as Mailgun/Postmark/SendGrid for higher-volume transactional or campaign sending.

### DMs And Social Inbox

Treat DMs as reply-window and permission-bound channels:

- Messenger, WhatsApp, Instagram, X, LinkedIn, Slack, Teams, Discord each need provider-specific send windows, account health, and consent rules.
- Do not allow cross-channel fallback if the contact opted out globally or for the destination channel.
- If a DM window is closed, queue a manual task or allowed template path rather than freeform send.

### Comment Outreach

Comment outreach is higher reputation risk than private reply.

Controls:

- require human approval for first public comment per prospect/post
- cap comments per identity per day
- block repetitive templates
- require source context and campaign objective
- audit public URL / object id / author identity

### Phone Outreach

Phone must use its own consent and compliance layer:

- valid phone identity and caller id
- local calling windows by timezone
- do-not-call and opt-out checks
- call recording consent where required
- voicemail/drop controls
- SMS STOP handling reused from existing Twilio/WhatsApp consent logic

## Multilogin Boundary

Allowed use:

- store a stable, isolated browser profile for a real sender identity
- assign profile access to a team member without sharing credentials
- preserve cookies/session state for manual review and human-approved tasks
- separate client/team identities to avoid accidental session mixing

Disallowed use:

- hiding unauthorized automation
- bypassing LinkedIn or provider limits
- scraping profiles or contact data at scale
- creating fake or disposable identities
- coordinating inauthentic likes/comments/follows

Implementation posture:

- model Multilogin profile ids as optional `identity_session_profiles` metadata
- log every launch and user assignment
- require human task ownership for browser-profile actions
- never use browser automation for LinkedIn actions prohibited by LinkedIn

## Execution Architecture

1. Identity registry
   - Owns identities, channel accounts, custody, credentials, profile sessions, health, and budgets.

2. Unified inbox
   - Existing Chat inbox remains the operator surface for replies.
   - All inbound replies attach to contact identities and campaign attribution.

3. Action queue
   - All outbound email, DM, comment, SMS, and call actions are queued before send.
   - Queue enforces suppression, budgets, approval, provider windows, and channel health.

4. Approval engine
   - First-touch and public-comment actions require approval by default.
   - Manager override remains audited.

5. Health and throttling
   - Provider failures lower account health.
   - Hard failures pause the channel account automatically.
   - Budgets are conservative defaults and can only increase after proof.

6. Analytics
   - Track actions, replies, meetings booked, positive/negative replies, opt-outs, bounces, restrictions, calls completed, and campaign attribution by identity/channel.

## First Implementation Order

1. Add strategy/checklist artifacts.
2. Inventory current provider bridges and route coverage.
3. Add `outreach_identities` and `outreach_channel_accounts` read model or registry layer.
4. Add action queue with `draft -> approved -> scheduled -> sent -> replied/failed/suppressed`.
5. Connect LinkedIn comment/reply actions to the queue.
6. Connect cold email sends to the queue with suppression and CAN-SPAM fields.
7. Connect phone/SMS/WhatsApp/Messenger/X/Telegram/Slack/Teams/Discord to the same queue.
8. Add UI panels for identity health, channel budgets, campaign sequences, queue approvals, and unified replies.
9. Add browser/runtime proof for one identity across LinkedIn, email, Messenger/WhatsApp, and phone.

## Non-Goals For The First Pass

- No fake identity generation.
- No scraping-led enrichment.
- No bot-driven LinkedIn profile actions.
- No anti-detect evasion.
- No bulk send until suppression, health, unsubscribe, and audit proof exists.
