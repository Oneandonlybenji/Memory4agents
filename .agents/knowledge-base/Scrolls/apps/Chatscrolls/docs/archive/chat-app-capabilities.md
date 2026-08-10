# Chat App Capabilities

This document describes what the chat app can do today, which parts are part of the production release path, and which parts are still testing or admin-oriented surfaces.

## Production Release Path

These are the capabilities that are currently part of the production-focused chat experience.

### Inbox and Conversation Management

- View a chat inbox with direct chats and rooms.
- Open direct conversations and room conversations.
- See unread counts and last-message previews.
- Search conversations and matched messages.
- Filter inbox views by supported channels/providers.
- Persist selected channel state across reloads.

### Messaging

- Send messages in active conversations.
- Receive realtime updates through Ably-backed chat sessions.
- Merge optimistic sends with persisted backend/live events to avoid duplicates.
- Retry failed outbound messages.
- Load older message history.
- Show typing indicators when available.

### Attachments

- Upload attachments from the composer.
- Validate attachment size and type before upload.
- Render attachment cards in the message timeline.
- Retry failed attachment uploads.
- Surface upload errors in the composer UI.

### Conversation State

- Mark conversations read and unread.
- Archive and unarchive conversations.
- Pin and unpin conversations.
- Mark conversations important and remove the important flag.
- Apply optimistic UI updates for conversation-state changes.
- Roll back state changes cleanly on failure.

### Contact and Channel Context

- Show contact info for direct-contact chats.
- Show channel info for rooms and selected channels.
- Open CRM detail slideouts for supported entities.

### Runtime and Error Handling

- Detect invalid production runtime assumptions such as non-HTTPS deploys or bad `/chat/` base-path behavior.
- Surface chat bootstrap/runtime failures with diagnostics.
- Report frontend errors, query failures, mutation failures, and realtime failures through the chat error-reporting path.

## Integration and Admin Capabilities

These are available through the integrations/testing/admin surfaces, especially when integration feature flags are enabled.

### Integration Visibility Controls

- Enable or disable the integrations settings surface with feature flags.
- Restrict visible providers to an allowlist.
- Hide planning-only integrations from test and staging environments.

Frontend feature flags live in [`.env.integrations.example`](/home/benjamin/workspace/WA-AAS/apps/chat-app/.env.integrations.example).

### Integration Status and Management

- Load backend integration status from `/backend/chat/settings/integrations`.
- Show whether supported backend providers are configured or missing required credentials.
- Show backend database status for chat tables.
- View and manage integration permissions:
  - read messages
  - send messages
  - access contacts
  - sync history
- View recent integration activity.
- Trigger manual integration sync for supported providers.

### Chat API Keys and Webhooks

- Create chat-scoped API keys.
- Revoke chat-scoped API keys.
- Create custom webhooks.
- Delete custom webhooks.

Current API key scopes:

- `chat:read`
- `chat:write`
- `integrations:read`
- `integrations:write`

### Runtime Credentials

- Save runtime credentials for supported chat integration providers at `user`, `org`, or `team/workspace` scope through the backend.
- Inspect merged runtime credentials for a provider through `/backend/chat/settings/integrations/{providerId}/runtime`.
- Override backend env defaults with saved runtime credentials at the active scope.

Important scope note:

- Generic chat integration credentials now support `user`, `org`, and `team/workspace` ownership.
- Runtime merge order is `org -> team -> user` for a user-scoped request, `org -> team` for a team-scoped request, and `org` for an org-scoped request.
- Google Calendar continues to use its own owned OAuth connection model with the same `user / org / team` scope vocabulary.

Backend defaults and scope notes live in [`.env.integrations.example`](/home/benjamin/workspace/WA-AAS/services/chat-gateway/.env.integrations.example).

## Supported Backend-Managed Integrations

These providers have concrete backend status/runtime support in the current chat gateway.

### Messaging and Communication

- `ably`
  Realtime publish, subscribe, presence, and message history.
- `twilio`
  SMS, voice-related backend endpoints, inbound owner mapping, webhook-backed delivery.
- `whatsapp`
  Supported through either Twilio WhatsApp or Meta Cloud API backend credentials.
- `mailgun`
  Outbound email and inbound email-to-chat threading.
- `imessage`
  Relay-backed outbound/inbound iMessage support.
- `telegram`
  Bot-backed outbound messaging and inbound webhook ingestion using scoped webhook paths.

### Calendar

- `google-calendar`
  OAuth connection flow, list calendar connections, list events, create events, add Google Meet links.

### Team / CRM

- `airtable`
  CRM sync, cache refresh, and webhook-triggered backend updates.

### Social / Commerce

- `linkedin`
  Access token and page configuration support in backend status/runtime.
- `x`
  Access-token-backed support for authenticated chat sessions and manual sync flows.
- `square`
  Payments/catalog/customer configuration and webhook support.
- `authorizenet`
  Accept Hosted configuration and webhook support.
- `paddle`
  Billing configuration, price IDs, and webhook support.
- `sezzle`
  Direct checkout configuration and webhook support.

## Secondary or Testing Surfaces

These capabilities exist in the app or backend but are not the primary production release path.

### Google Calendar Scheduling UI

- The app includes a scheduling panel for Google Calendar-backed event creation.
- This is a real backend integration, but it is a secondary workflow rather than the core inbox/chat release path.

### Twilio Dialer UI

- The app includes a phone dialer panel and Twilio phone-number/call APIs.
- This exists as a secondary/testing-oriented surface and is not part of the core production messaging path.

### CRM Slideout Panels

- Contacts, companies, properties, locations, and units can be viewed in lazy-loaded slideout panels.
- These are detail-oriented supporting surfaces, not the core messaging workflow.

## Planned or UI-Listed Providers

The integrations settings UI can list additional providers for planning/testing purposes, including:

- Telegram
- Facebook
- Instagram
- YouTube
- TikTok
- Threads
- Snapchat
- Reddit
- Slack
- Teams
- Discord

These should not be assumed to have the same backend routing, webhook, or sync maturity as the backend-managed providers listed above. When `VITE_CHAT_SHOW_PLANNED_INTEGRATIONS=false`, these can be hidden from the testing surface.

## Ownership and Credential Model

### User-Scoped

- Generic chat integration credentials can be saved per user through the chat integration settings API.
- Saved user credentials override backend defaults plus any active org/team overrides for the current session.

### Org-Scoped

- Generic chat integration credentials support org-owned runtime records using `ownerScope=org` and `ownerKey=<organizationId>`.
- Google Calendar supports org-owned OAuth connections using the same scope keys.

### Team / Workspace-Scoped

- Generic chat integration credentials support workspace-owned runtime records using `ownerScope=team` and `ownerKey=<workspaceId>`.
- Google Calendar supports workspace-owned OAuth connections using the same scope keys.

### Backend Defaults

- Backend env vars provide default credentials and runtime configuration for supported integrations.
- The backend env layer is the `packages/libraries/platform/contracts` configuration path. Runtime-saved `org` and `team` records override those defaults without needing a separate env layer.

## Operational Capabilities

- Typecheck and build are stable through:
  - `bun run check-types:chat`
  - `bun run build:chat`
- The app has focused test coverage for:
  - core chat mapping
  - conversation-state updates
  - inbox/search view composition
  - attachment validation
  - error reporting
  - realtime merge/retry behavior
  - release-smoke flows
  - inbox and conversation UI surfaces

The test-ready setup checklist is in [TEST_SETUP_CHECKLIST.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/chat-app-test-setup-checklist.md).

## Notable Constraints

- The production release path is intentionally narrower than the total code surface.
- Not every provider listed in the UI is backend-complete.
- The integrations UI still needs a first-class editor for choosing `user`, `org`, and `team` credential scope when saving generic runtime credentials.
- Live staging verification is still required before treating every provider path as production-ready.
