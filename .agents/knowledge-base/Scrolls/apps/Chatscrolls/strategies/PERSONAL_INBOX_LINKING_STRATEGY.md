# Personal Inbox Linking Strategy

Date: 2026-06-07
Owner: Chat app
Target user: `benji@leadcaravan.com`

## Decision

The chat app can link personal inboxes under `benji@leadcaravan.com`, but not by storing mailbox passwords or by treating Mailgun as a full personal mailbox connector.

Use provider OAuth for personal inbox access:

- Gmail and Google Workspace inboxes: Google OAuth with Gmail API scopes.
- Outlook, Microsoft 365, and personal Microsoft inboxes: Microsoft Graph OAuth.
- Domain-managed send/reply mail: existing Mailgun path.

The long-term native storage target is the chat app's `inbox_os` model:

- `auth_connections`: OAuth connection record.
- `inboxes`: visible inbox surface in chat.
- `channels`: provider/channel type.
- `channel_accounts`: connected mailbox account.
- `sync_cursors`: Gmail history id or Microsoft delta cursor.
- `conversations`, `conversation_participants`, `messages`, and `message_attachments`: imported mailbox threads and messages.

## Current Repo State

Already present:

- `inbox_os.auth_connections`, `inboxes`, `channels`, `channel_accounts`, and `sync_cursors`.
- User, organization, workspace, and membership schema.
- Mailgun inbound/outbound email bridge for domain-managed email.
- Runtime-owned integration credential storage with user, org, and team scope.
- Google Calendar OAuth ownership model using `ownerScope` and `ownerKey`.
- Gmail and Microsoft Mail provider metadata in Chat and App Shell.
- First-pass Gmail and Microsoft Mail manual sync through `/backend/chat/settings/manual-sync`.
- Manual mailbox sync imports into the current `chat_chats` and `chat_messages` model, deduplicates by provider external message id, records freshness in `integration_provider_freshness_cursors`, and publishes realtime chat updates.

Not present yet:

- Gmail OAuth connect/callback/refresh flow for mailbox scopes.
- Microsoft Graph OAuth connect/callback/refresh flow for mailbox scopes.
- Gmail history/watch sync worker.
- Microsoft Graph delta/subscription sync worker.
- Attachment import for synced mailbox messages.
- Native `inbox_os` mailbox persistence path for synced personal mail.
- UI flow that lists personal mailbox connections for `benji@leadcaravan.com`.
- Browser/runtime proof that messages from a personal inbox load in `/chat`.

## Ownership Model

For personal inboxes, use:

- `ownerScope`: `user`
- `ownerKey`: the authenticated user id for `benji@leadcaravan.com`
- `external_account_handle`: the mailbox address, for example `benji@leadcaravan.com`
- `channel.kind`: `email`
- `channel_account.metadata.provider`: `gmail` or `microsoft-mail`

Do not hardcode the user id in source. Resolve it from the authenticated session email and store the durable owner key in the database.

## Provider Scope Rules

Gmail minimum useful scopes:

- Read/sync: `https://www.googleapis.com/auth/gmail.readonly`
- Send/reply when enabled: `https://www.googleapis.com/auth/gmail.send`
- Modify labels/read status only if needed: `https://www.googleapis.com/auth/gmail.modify`

Microsoft Graph minimum useful scopes:

- Read/sync: `Mail.Read`
- Send/reply when enabled: `Mail.Send`
- Offline refresh: `offline_access`
- Identity: `openid`, `profile`, `email`

Use the smallest scope set for the first pass. Add send/reply only after read-only sync is proven.

## Implementation Path

1. Provider registry entries for `gmail` and `microsoft-mail` are present as personal mailbox providers, separate from Mailgun.
2. First-pass manual sync uses runtime-saved provider credentials:
   - `access_token`: required OAuth access token.
   - `mailbox_address`: optional mailbox override, falling back to the authenticated session email.
   - `max_results`: optional per-sync import limit.
3. Add backend OAuth controllers or generalize the existing Google Calendar OAuth connection model so it can own mailbox providers.
4. Persist OAuth connections in `auth_connections` with encrypted refresh tokens and scoped metadata.
5. Create or reuse `inboxes`, `channels`, and `channel_accounts` for each linked mailbox.
6. Add native sync workers:
   - Gmail: initial thread/message import, then history id/watch renewal.
   - Microsoft: initial message import, then delta links/subscription renewal.
7. Normalize provider messages into chat conversations and messages.
8. Add a personal inbox settings panel in Chat settings:
   - show connected mailbox address
   - show provider
   - show sync status and last sync
   - connect, reconnect, pause, and remove
9. Add `/chat` route proof that the personal inbox appears under the authenticated `benji@leadcaravan.com` session.

## Safety Rules

- Never commit personal OAuth tokens, refresh tokens, mailbox passwords, app secrets, or exported mail data.
- Do not use basic IMAP credentials for Google or Microsoft accounts.
- Do not mark the integration as working until a real authenticated browser session shows imported mailbox messages.
- Keep Mailgun labeled as domain-managed email, not personal mailbox sync.
- Keep read-only sync as the first milestone. Enable send/reply only after authorization, audit, and reply-thread mapping are verified.

## Verification

- `/backend/session/check` resolves the session email as `benji@leadcaravan.com`.
- The user has an active organization and workspace.
- `auth_connections` contains one active user-scoped row per provider account.
- `channel_accounts` contains one active row per mailbox address.
- `sync_cursors` has a current cursor for every active mailbox.
- `/backend/chat-app` or `/backend/chat/bootstrap` returns conversations/messages sourced from the linked mailbox.
- `/chat` renders the personal inbox and can filter by provider/mailbox.
