# Chat App Test-Ready Setup Checklist

Use this checklist before running manual or staging tests for chat integrations.

## Frontend Setup

- [ ] Copy [`.env.integrations.example`](/home/benjamin/workspace/WA-AAS/apps/chat-app/.env.integrations.example) into your frontend env file or deploy-time env config.
- [ ] Set `VITE_CHAT_INTEGRATIONS_ENABLED=true`.
- [ ] Set `VITE_CHAT_SHOW_PLANNED_INTEGRATIONS=false` unless you explicitly want planned or unfinished providers visible.
- [ ] Set `VITE_CHAT_ENABLED_INTEGRATION_PROVIDERS=` to only the providers in scope for this test run.
- [ ] If you want error collection during testing, set `VITE_CHAT_ERROR_REPORT_URL`.

Example provider allowlist:

```env
VITE_CHAT_ENABLED_INTEGRATION_PROVIDERS=telegram,twilio,mailgun,google-calendar
```

## Backend Setup

- [ ] Copy [`.env.integrations.example`](/home/benjamin/workspace/WA-AAS/services/chat-gateway/.env.integrations.example) into backend env or secret storage.
- [ ] Fill `DB_NAME`, `DB_USER`, and `DB_PASSWORD`.
- [ ] Fill `ABLY_API_KEY`.
- [ ] Fill `CHAT_ATTACHMENT_STORAGE_DIR` and `CHAT_ATTACHMENT_PUBLIC_BASE_URL`.
- [ ] Confirm the backend is reachable on the same origin under `/backend/`.

## Runtime Assumptions

- [ ] Frontend is served under `/chat/`.
- [ ] Backend APIs are served under `/backend/` on the same origin.
- [ ] Auth cookies are available to both `/chat/` and `/backend/`.
- [ ] HTTPS is enabled outside localhost.
- [ ] The test user has an active org and workspace if org-owned or team-owned integrations are part of the test.

## Provider Setup

### Twilio

- [ ] Set `TWILIO_ACCOUNT_SID`.
- [ ] Set `TWILIO_AUTH_TOKEN`.
- [ ] Set `TWILIO_FROM_NUMBER`.
- [ ] Set `TWILIO_INBOUND_OWNER_USER_ID`.
- [ ] Set `TWILIO_SMS_WEBHOOK_URL`.
- [ ] Set `TWILIO_VOICE_WEBHOOK_URL`.
- [ ] Set `TWILIO_CALL_STATUS_WEBHOOK_URL`.

If testing WhatsApp through Twilio:

- [ ] Set `TWILIO_WHATSAPP_FROM_NUMBER`.
- [ ] Set `TWILIO_WHATSAPP_WEBHOOK_URL`.

### Mailgun

- [ ] Set `MAILGUN_API_KEY`.
- [ ] Set `MAILGUN_DOMAIN_KEY`.
- [ ] Set `MAILGUN_WEBHOOK_SIGNING_KEY`.
- [ ] Set `MAILGUN_INBOUND_OWNER_USER_ID`.
- [ ] Set `MAILGUN_INBOUND_WEBHOOK_URL`.
- [ ] Set `EMAIL_URL`.

### Google Calendar

- [ ] Set `GOOGLE_CALENDAR_CLIENT_ID`.
- [ ] Set `GOOGLE_CALENDAR_CLIENT_SECRET`.
- [ ] Set `GOOGLE_CALENDAR_REDIRECT_URI`.
- [ ] Set `GOOGLE_CALENDAR_POST_CONNECT_REDIRECT_PATH=/chat`.
- [ ] Decide which ownership scope you are testing:
- [ ] `user` scope uses the current `userId` as `ownerKey`.
- [ ] `org` scope uses the current `organizationId` as `ownerKey`.
- [ ] `team` scope uses the current `workspaceId` as `ownerKey`.
- [ ] Confirm the Google OAuth app redirect URI exactly matches the backend callback URL.

## Runtime Credential Model

- [ ] Decide whether each provider will use backend env defaults or saved runtime credentials.
- [ ] Keep each provider on one clear configuration path during testing to avoid confusion.
- [ ] Remember that generic chat integration credentials can now be saved at `user`, `org`, or `team` scope through `/backend/chat/settings/integrations/{providerId}/credentials?ownerScope=...&ownerKey=...`.
- [ ] For user-scoped effective runtime values, remember the merge order is `org -> team -> user`.
- [ ] For team-scoped effective runtime values, remember the merge order is `org -> team`.
- [ ] Remember that Google Calendar connections are runtime-owned integrations and still require the in-app OAuth flow.

## Local Release Gate

Run these before testing:

```bash
bun run check-types:chat
bun test apps/chat-app/src/app/chat-config.test.ts apps/chat-app/src/app/logic/chatApp.test.ts apps/chat-app/src/app/logic/chatAppConversations.test.ts apps/chat-app/src/app/logic/chatAppViews.test.ts apps/chat-app/src/app/logic/chatAttachments.test.ts apps/chat-app/src/app/utils/errorReporting.test.ts apps/chat-app/src/hooks/useAblyChannel.test.ts apps/chat-app/src/app/releaseSmoke.test.ts
bun run build:chat
```

- [ ] `bun run check-types:chat` passes.
- [ ] The targeted `bun test ...` suite passes.
- [ ] `bun run build:chat` passes.

## Smoke Environment Checks

- [ ] The app loads successfully at `/chat/`.
- [ ] `/backend/chat/bootstrap` succeeds.
- [ ] `/backend/chat/settings/integrations` succeeds.
- [ ] The auth session survives a reload.
- [ ] The Integrations settings view only shows the providers intended for this test run.

## Manual Test Pass

### Core Chat

- [ ] Load inbox.
- [ ] Open a conversation.
- [ ] Send a message.
- [ ] Retry a failed message.
- [ ] Upload an attachment.
- [ ] Search conversations.
- [ ] Archive a conversation.
- [ ] Pin and unpin a conversation.
- [ ] Mark a conversation important and unimportant.
- [ ] Mark read and unread.

### Integrations

- [ ] Open Integrations settings.
- [ ] Verify only flagged providers are visible.
- [ ] Verify provider status cards match actual backend configuration.
- [ ] Save or inspect runtime credentials for providers in scope if that path is being tested.
- [ ] For Google Calendar, complete the OAuth connect flow.
- [ ] For Google Calendar, list events.
- [ ] For Google Calendar, create an event.

## Notes

- Generic chat integration credentials do not currently have a generic org-scoped or workspace-scoped env layer.
- Backend env vars act as defaults.
- Saved runtime credentials can override backend defaults at `org`, `team`, and `user` scope.
- Google Calendar uses the same `user`, `org`, and `team/workspace` ownership vocabulary for OAuth-owned connections.
