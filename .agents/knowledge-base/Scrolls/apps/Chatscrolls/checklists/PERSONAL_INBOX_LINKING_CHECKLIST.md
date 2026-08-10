# Personal Inbox Linking Checklist

Date: 2026-06-07
Owner: Chat app
Target user: `benji@leadcaravan.com`

## P0 Authority

- [x] Documented that personal inbox linking is OAuth-based, not password/IMAP credential storage.
- [x] Documented Mailgun as domain-managed email, not full personal mailbox sync.
- [x] Documented `inbox_os` as the native target storage model.
- [x] Documented `ownerScope=user` and authenticated `ownerKey` as the personal inbox ownership model.
- [ ] Verify a local or deployed authenticated session resolves to `benji@leadcaravan.com`.
- [ ] Record the resolved user id, organization id, and workspace id in secure runtime evidence, not in source.

## P0 Provider Support

- [x] Add explicit `gmail` provider metadata as a personal inbox OAuth provider.
- [x] Add explicit `microsoft-mail` provider metadata as a personal inbox OAuth provider.
- [x] Keep provider status visibly separate from current Mailgun email support.
- [x] Link Gmail and Microsoft Mail from the Chat guided integration setup panel.
- [x] Link SMS, domain email, WhatsApp, iMessage, Telegram, Slack, Teams, Discord, LinkedIn, X, Gmail, and Microsoft Mail from Chat setup.
- [x] Map email channel visibility to Mailgun, Gmail, or Microsoft Mail.
- [x] Map Teams and Discord as first-class chat channel types.
- [ ] Add backend route contracts for Gmail OAuth start/callback/reconnect/remove.
- [ ] Add backend route contracts for Microsoft OAuth start/callback/reconnect/remove.

## P0 Persistence

- [x] Store provider access tokens in compatible backend-owned runtime integration credential storage for first-pass manual sync.
- [ ] Store OAuth connections in `inbox_os.auth_connections` or a compatible backend-owned OAuth table.
- [ ] Encrypt refresh tokens with the chat integration secret key material.
- [ ] Create or reuse an `inboxes` row for the personal inbox surface.
- [ ] Create `channels.kind=email` rows for Gmail and Microsoft mailbox providers.
- [ ] Create one `channel_accounts` row per linked mailbox address.
- [x] Store first-pass manual sync cursors in `integration_provider_freshness_cursors`.
- [ ] Store native mailbox provider cursors in `sync_cursors`.

## P0 Sync

- [x] Implement Gmail manual initial mailbox import through `/backend/chat/settings/manual-sync`.
- [ ] Implement Gmail incremental sync using history id or watch renewal.
- [x] Implement Microsoft manual initial mailbox import through `/backend/chat/settings/manual-sync`.
- [ ] Implement Microsoft delta sync and subscription renewal.
- [x] Normalize first-pass email threads into direct chat conversations.
- [x] Normalize first-pass email messages, participants, and timestamps into chat records.
- [ ] Normalize provider labels and attachments into chat records.
- [x] Prevent duplicate imports across repeated manual sync runs by provider external message id.

## P0 UI

- [ ] Add a Chat settings panel for personal inboxes.
- [ ] Show connected address, provider, owner scope, sync status, and last sync.
- [ ] Add connect/reconnect/pause/remove modals.
- [ ] Show a clear read-only state until send/reply is enabled.
- [ ] Add inbox filters for mailbox/provider in `/chat`.
- [ ] Keep copy honest when Gmail or Microsoft support is configured but not yet synced.

## P0 Runtime Proof

- [ ] Complete Gmail OAuth as `benji@leadcaravan.com`.
- [ ] Complete Microsoft OAuth for each Microsoft inbox that should appear under `benji@leadcaravan.com`.
- [ ] Prove `auth_connections` active rows exist for the linked providers.
- [ ] Prove `channel_accounts.external_account_handle` matches each linked mailbox address.
- [ ] Prove `integration_provider_freshness_cursors` updates after first-pass manual sync.
- [ ] Prove native `sync_cursors` updates after native mailbox sync.
- [ ] Prove `/backend/chat-app` or `/backend/chat/bootstrap` returns mailbox-backed conversations.
- [ ] Browser-smoke `/chat` and capture visible personal inbox conversations.

## P1 Send And Reply

- [ ] Decide whether personal inboxes are read-only or send-capable for the first production pass.
- [ ] Add send/reply scopes only after read-only sync is proven.
- [ ] Audit outbound sends with user id, provider, mailbox, recipient, and conversation id.
- [ ] Verify replies thread back to the provider conversation.
- [ ] Add failure UI for expired auth, provider throttling, and send rejection.

## Verification Commands

- [ ] `bun run --cwd apps/chat-app/src/app check-types`
- [ ] `bun run check-types:chat`
- [ ] Backend chat-gateway tests for new OAuth and sync services.
- [ ] Browser smoke with authenticated `benji@leadcaravan.com` session at `/chat`.

## Current Status

As of 2026-06-07, Gmail and Microsoft Mail have provider metadata plus a first-pass backend manual mailbox sync. The sync uses saved runtime provider credentials (`access_token`, optional `mailbox_address`, optional `max_results`), imports messages into the existing `chat_chats` and `chat_messages` path, deduplicates by provider external message id, records freshness in `integration_provider_freshness_cursors`, and publishes realtime chat updates. Full OAuth connect/callback/refresh, Gmail watch/history sync, Microsoft delta/subscription sync, attachment import, native `inbox_os` persistence, and authenticated browser proof remain open.
