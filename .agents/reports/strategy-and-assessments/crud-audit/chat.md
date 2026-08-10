# Chat App — UI-to-DB CRUD Audit

**Legend:** ✅ full UI-to-DB · 🟡 backend-only · ❌ none
(Per-cell: ✅ = op exists and is reachable from the chat UI; 🟡 = op exists but only via shared/background code, not chat UI; ❌ = op absent.)

## Summary

The chat-app owns **43 distinct tables** under `apps/chat-app/db/` (the "Inbox-OS" / outreach-identity-orchestration schema pack — the ~121 raw `CREATE TABLE` count is inflated by the same tables being duplicated across `postgres-schema/`, `chat-messaging/`, and the two `*-schema-pack.sql` aggregate files). The pack is deployed at runtime into the **`inbox_os` Postgres schema** (file `3001_chat_inbox-os-schema-pack.sql`), and **only one feature actually wires it**: the **Chat App Directory**. Its single controller `@Controller("/backend/chat-app")` (`services/chat/chat-gateway/.../integrations/airtable/frontend/AirtableChatAppFrontendController.kt`) exposes `GET /backend/chat-app` (reads `inbox_os.chat_directory_snapshots` + JOINs `inbox_os.organizations`/`workspaces`, via `PostgresChatAppFrontendRepository`) and `POST /backend/chat-app/sync` (rebuilds the directory via `ChatAppDirectorySyncService`, INSERTing all 8 `inbox_os.chat_directory_*` entity tables + `chat_directory_snapshots` + mirror `organizations`/`workspaces`, and DELETE-replacing snapshots). Both routes are explicitly whitelisted for the chat UI proxy in `apps/chat-app/src/app/api/backend/route-policy.ts` (`GET /backend/chat-app` = "chat-app-bootstrap", `POST /backend/chat-app/sync` = "chat-app-sync"), and `GET /backend/chat-app` is the app's primary offline-cached bootstrap query — so the Directory tables have genuine UI-to-DB paths.

**Everything else in the pack is dead from a chat-app-CRUD standpoint.** The live chat messaging UI (chats, messages, attachments, notifications) runs on a **completely separate `chat_*` schema** (`chat_chats`, `chat_messages`, `chat_rooms`, `chat_conversation_states`, `chat_sessions`, `chat_message_attachments`, `chat_message_comments`) defined by Flyway migrations in `services/chat/chat-gateway/src/main/resources/db/migration/chat/` — not by the schema pack. So the pack's `conversations`/`messages`/`inboxes`/`channels`/`outreach_*`/`templates`/`tags`/etc. are orphans superseded by the `chat_*` family. The shared tenancy tables `users`/`workspace_memberships` are only **read** (JOINed) by chat-gateway; their writes belong to the App-Shell service driven by the shell UI. The `outreach_action_queue`/`outreach_audit_events`/`outreach_suppression_rules` tables are written **only by `crm-service`** (`crm/crm-service/outreach/OutreachOutboundQueueRepository.kt`, a background outbound-queue worker) — not chat code, no chat UI. (`services/chat/chat-service/` is JS-only pipelines with no SQL; all chat Kotlin lives in `chat-gateway`.) The app-local Drizzle client `apps/chat-app/src/lib/db/` is unused dead code covering only `base_tables`/`base_fields`. Net: **11 tables have a real UI-to-DB op (Directory feature, all partial — no Update), 5 are backend-only/shared, and 27 are pure orphans.**

## CRUD matrix

| Table | C | R | U | D | Notes |
| --- | --- | --- | --- | --- | --- |
| attachments | ❌ | ❌ | ❌ | ❌ | Orphan; live attachments use `chat_message_attachments`. |
| audit_logs | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| auth_connections | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| automation_rules | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| channel_accounts | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| channels | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| chat_directory_channels | ✅ | ❌ | ❌ | ❌ | **Directory feature.** INSERT via `inbox_os.` from `ChatAppDirectorySyncService` on UI-triggered `POST /backend/chat-app/sync`. Write-only — not read back by name (only the aggregate snapshot is read). |
| chat_directory_companies | ✅ | ❌ | ❌ | ❌ | Directory sync INSERT (UI `/sync`); write-only. |
| chat_directory_contacts | ✅ | ❌ | ❌ | ❌ | Directory sync INSERT (UI `/sync`); write-only. |
| chat_directory_locations | ✅ | ❌ | ❌ | ❌ | Directory sync INSERT (UI `/sync`); write-only. |
| chat_directory_offers | ✅ | ❌ | ❌ | ❌ | Directory sync INSERT (UI `/sync`); write-only. |
| chat_directory_properties | ✅ | ❌ | ❌ | ❌ | Directory sync INSERT (UI `/sync`); write-only. |
| chat_directory_research | ✅ | ❌ | ❌ | ❌ | Directory sync INSERT (UI `/sync`); write-only. |
| chat_directory_snapshots | ✅ | ✅ | ❌ | ✅ | **Most-wired table.** INSERT + DELETE (replace-on-sync) via `POST /backend/chat-app/sync`; SELECT via `GET /backend/chat-app` bootstrap (UI). Missing only Update. |
| chat_directory_units | ✅ | ❌ | ❌ | ❌ | Directory sync INSERT (UI `/sync`); write-only. |
| contact_identities | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| contacts | ❌ | ❌ | ❌ | ❌ | Orphan; CRM owns the live contacts model. |
| conversation_assignments | ❌ | ❌ | ❌ | ❌ | Orphan; superseded by `chat_*`. |
| conversation_participants | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| conversation_tags | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| conversations | ❌ | ❌ | ❌ | ❌ | Orphan; live equivalent is `chat_chats`/`chat_rooms`/`chat_conversation_states`. |
| identity_session_profiles | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| inboxes | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| message_drafts | ❌ | ❌ | ❌ | ❌ | Orphan; UI drafts persist client-side (`usePersistedDraft`), not here. |
| messages | ❌ | ❌ | ❌ | ❌ | Orphan; live equivalent is `chat_messages`. |
| organizations | ✅ | ✅ | ❌ | ❌ | **Directory feature** writes `inbox_os.organizations` (mirror) via UI `/sync`; read via `GET /backend/chat-app` JOIN. (Also a shared platform tenancy table read elsewhere.) |
| outreach_action_queue | 🟡 | ❌ | ❌ | ❌ | INSERT only, from `crm-service` outbound worker. Not chat code, no chat UI. |
| outreach_audit_events | 🟡 | ❌ | ❌ | ❌ | INSERT only, from `crm-service` outbound worker. Not chat code, no chat UI. |
| outreach_campaigns | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| outreach_channel_accounts | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| outreach_health_events | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| outreach_identities | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| outreach_sequence_steps | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| outreach_sequences | ❌ | ❌ | ❌ | ❌ | Orphan; frontend `outreachIdentityOrchestration.ts` is pure client-side logic (no DB/HTTP). |
| outreach_suppression_rules | 🟡 | 🟡 | ❌ | ❌ | INSERT + SELECT from `crm-service` outbound worker. Not chat code, no chat UI. |
| routing_rules | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| sync_cursors | ❌ | ❌ | ❌ | ❌ | Orphan; live sync uses integration-specific cursor tables. |
| tags | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| templates | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| users | ❌ | 🟡 | ❌ | ❌ | Shared platform tenancy table; chat-gateway only READS (JOINs). Writes owned by App-Shell service / shell UI, not chat-app. No `inbox_os.users` write. |
| webhook_endpoints | ❌ | ❌ | ❌ | ❌ | Orphan; no backend reference. |
| workspace_memberships | ❌ | 🟡 | ❌ | ❌ | Shared platform tenancy table; chat-gateway only READS (JOINs). Writes owned by App-Shell service / shell UI. |
| workspaces | ✅ | ✅ | ❌ | ❌ | **Directory feature** writes `inbox_os.workspaces` (mirror) via UI `/sync`; read via `GET /backend/chat-app` JOIN. (Also a shared platform tenancy table read elsewhere.) |

## Gaps & observations

- **Two schemas, one app — the central confusion.** `apps/chat-app/db/` (deployed as the `inbox_os` schema) is mostly a design-time pack; the live chat messaging surface runs on a separate `chat_*` schema owned by Flyway migrations under `services/chat/chat-gateway/src/main/resources/db/migration/chat/`. A coverage view that trusts `apps/chat-app/db/` audits the wrong tables for everything except the Directory feature.
- **Only the Directory feature is wired (11 tables).** All `chat_directory_*` (9) plus the `inbox_os` mirror `organizations`/`workspaces` (2) have real UI-to-DB ops, driven by `GET /backend/chat-app` (bootstrap read) and `POST /backend/chat-app/sync` (rebuild write) — both UI-whitelisted in `route-policy.ts`.
- **Zero full-CRUD, zero Update anywhere.** The best-covered table, `chat_directory_snapshots`, has C/R/D but no Update — the sync is delete-and-replace. No table in the pack supports Update from any code path.
- **Write-only Directory entity tables (8).** `chat_directory_channels/companies/contacts/locations/offers/properties/research/units` are INSERTed on sync but **never read back by name** — only the aggregate `chat_directory_snapshots` JSON is read by the UI. They are populated but effectively unconsumed; likely intended for future drill-down queries.
- **Orphan tables (27 of 43).** No SQL reference in any Kotlin repository and no frontend usage: `attachments`, `audit_logs`, `auth_connections`, `automation_rules`, `channel_accounts`, `channels`, `contact_identities`, `contacts`, `conversation_assignments`, `conversation_participants`, `conversation_tags`, `conversations`, `identity_session_profiles`, `inboxes`, `message_drafts`, `messages`, `outreach_campaigns`, `outreach_channel_accounts`, `outreach_health_events`, `outreach_identities`, `outreach_sequence_steps`, `outreach_sequences`, `routing_rules`, `sync_cursors`, `tags`, `templates`, `webhook_endpoints`.
- **Backend-only / shared (5).** `users` + `workspace_memberships` (read-only JOINs by chat-gateway; writes are shell-owned) and the `outreach_action_queue`/`outreach_audit_events`/`outreach_suppression_rules` trio (written by `crm-service`'s background outbound-queue worker; these tables are physically duplicated across the chat and CRM packs, and the live writer is CRM, with no chat UI trigger).
- **Dead frontend DB client.** `apps/chat-app/src/lib/db/` wires a Drizzle/postgres-js client that is imported nowhere else in `src` and whose schema covers only `base_tables`/`base_fields`. (It would also violate the apps-reach-backend-over-HTTP boundary if used.)
- **Recommendation:** either build out controllers/repositories so the Inbox-OS messaging tables (`conversations`/`messages`/`inboxes`/`channels`/outreach) replace the legacy `chat_*` schema and the write-only `chat_directory_*` entity tables get read paths, or formally mark the unwired portion of `apps/chat-app/db/` as a not-yet-implemented design artifact so CRUD/coverage tooling stops counting 27 phantom owned tables.
