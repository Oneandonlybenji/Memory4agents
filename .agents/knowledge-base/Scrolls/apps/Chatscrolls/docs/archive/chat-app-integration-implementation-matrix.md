# Chat Integration Implementation Matrix

This matrix lists each provider visible or relevant to the chat integration surface, what kind of integration it is, what is required to make it work, and what still needs to be done before it should be treated as production-ready.

## Shared Rules

- Generic chat integration credentials can be saved at `user`, `org`, or `team` scope.
- Generic runtime credential merge order is:
  - user-scoped request: `org -> team -> user`
  - team-scoped request: `org -> team`
  - org-scoped request: `org`
- Backend env vars act as defaults.
- Runtime-saved credentials override backend defaults.
- Google Calendar uses OAuth-owned connections rather than the generic key-value credential store, but it uses the same `user / org / team` ownership vocabulary.

## Backend-Supported Providers

| Provider | Category | Auth Model | Scope Support | Required Keys / Setup | Webhook / Callback Needed | Backend Status | What To Do To Make It Work | Primary Test Steps |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ably` | Realtime | Static key or runtime key | `user`, `org`, `team` | `api_key` | No external webhook | Supported | Set `ABLY_API_KEY` or save runtime `api_key`; verify token issuance and channel auth | Connect realtime, open conversation, receive live message |
| `airtable` | CRM sync | Static key or runtime key | `user`, `org`, `team` | `api_key`, `base_id`; optional `webhook_token` | Optional Airtable webhook | Supported | Configure Airtable API access and base id; wire webhook if using sync callbacks | Load CRM-backed data, verify sync/cache, verify webhook if enabled |
| `twilio` | SMS / voice | Static key or runtime key | `user`, `org`, `team` | `account_sid`, `auth_token`, `from_number`, `inbound_owner_user_id`; usually `sms_webhook_url`, `voice_webhook_url`, `call_status_webhook_url` | Yes | Supported | Configure Twilio account, assign phone number, point Twilio webhooks at backend, verify owner mapping | Send SMS, receive inbound SMS, list numbers, start test call if in scope |
| `whatsapp` | Messaging | Static key or runtime key | `user`, `org`, `team` | Twilio mode: `twilio_account_sid`, `twilio_auth_token`, `twilio_from_number`, `inbound_owner_user_id`; Meta mode: `meta_access_token`, `meta_phone_number_id`, `meta_api_version`, `webhook_verify_token`, `inbound_owner_user_id` | Yes | Supported | Choose either Twilio or Meta path for the environment, configure webhook, verify sender identity | Send outbound WhatsApp, receive inbound WhatsApp, verify provider path used |
| `messenger` | Messaging | Static key or runtime key | `user`, `org`, `team` | `page_id`, `page_access_token`, `api_version`, `webhook_verify_token`, `inbound_owner_user_id`, `webhook_url` | Yes | Supported | Configure a Meta app, connect a Facebook Page, subscribe page webhooks, and use the owner-scoped callback URL | Send outbound Messenger text, receive inbound Messenger webhook events, verify page-scoped conversation appears in Chat |
| `mailgun` | Email | Static key or runtime key | `user`, `org`, `team` | `api_key`, `domain`, `webhook_signing_key`, `inbound_owner_user_id`, `webhook_url`, `from_address` | Yes | Supported | Configure Mailgun domain and signing key, point inbound route/webhook to backend | Send outbound email, receive inbound email thread, verify signature handling |
| `imessage` | Messaging | Static key or runtime key | `user`, `org`, `team` | `relay_url`, `webhook_token`, `inbound_owner_user_id` | Yes | Supported | Run reachable relay service, configure inbound and status webhooks, verify relay auth token | Send iMessage through relay, receive inbound webhook, receive delivery-status webhook |
| `telegram` | Messaging | Static key or runtime key | `user`, `org`, `team` | `bot_token`, `inbound_owner_user_id`; optional `default_chat_id`, `webhook_secret_token`, `webhook_url` | Yes | Supported | Create a bot token, choose the owner scope, and configure the webhook path with `{ownerScope}/{ownerKey}` | Receive inbound Telegram message, reply from chat, verify webhook secret handling |
| `slack` | Team chat | Static key or runtime key | `user`, `org`, `team` | `bot_user_oauth_token`, `signing_secret`, `inbound_owner_user_id`; optional `workspace_url`, `default_channel_id`, `webhook_url` | Yes | Supported setup | Configure Slack bot credentials and event delivery, then verify owner routing | Connect credentials, receive inbound Slack event, send thread or channel reply |
| `teams` | Team chat | Static key or runtime key | `user`, `org`, `team` | `tenant_id`, `client_id`, `client_secret`, `inbound_owner_user_id`; optional `default_chat_id`, `bot_endpoint` | Yes | Supported setup | Configure Microsoft Teams bot credentials and tenant routing, then verify owner routing | Connect credentials, receive inbound Teams event, verify read-only UI until send bridge is proven |
| `discord` | Team chat | Static key or runtime key | `user`, `org`, `team` | `bot_token`, `application_id`, `guild_id`, `inbound_owner_user_id`; optional `default_channel_id` | Yes | Supported setup | Configure Discord bot credentials and server routing, then verify owner routing | Connect credentials, receive inbound Discord event, verify read-only UI until send bridge is proven |
| `google-calendar` | Calendar | OAuth | `user`, `org`, `team` | `GOOGLE_CALENDAR_CLIENT_ID`, `GOOGLE_CALENDAR_CLIENT_SECRET`, `GOOGLE_CALENDAR_REDIRECT_URI`, `GOOGLE_CALENDAR_POST_CONNECT_REDIRECT_PATH` | OAuth callback | Supported | Configure Google OAuth app, complete connect flow for chosen `ownerScope` and `ownerKey` | Connect account, list connections, list events, create event |
| `linkedin` | Social | Static key or runtime key | `user`, `org`, `team` | `access_token`, `company_page_id`; optional `api_version` | No webhook in current path | Supported | Provision LinkedIn page token with required permissions and correct page id | List page posts, sync comments, create outbound comment |
| `x` | Social / DMs | Static key or runtime key | `user`, `org`, `team` | `access_token` | No webhook in current path | Supported | Provision DM-capable token and verify target account access | Fetch authenticated user, send DM, run manual sync |
| `square` | Commerce | Static key or runtime key | `user`, `org`, `team` | `access_token`, `application_id`, `location_id`; usually `environment`, `webhook_signature_key`, `webhook_url` | Usually yes | Supported | Configure Square app, location, environment, and webhook signing | Verify configured status, exercise webhook-backed payment flow if in scope |
| `authorizenet` | Commerce | Static key or runtime key | `user`, `org`, `team` | `api_login_id`, `transaction_key`, `signature_key`; usually `environment`, `webhook_url` | Usually yes | Supported | Configure merchant credentials and webhook destination | Verify configured status, exercise webhook/payment callback path |
| `paddle` | Billing | Static key or runtime key | `user`, `org`, `team` | `api_key`, `client_token`, `price_id`, `webhook_secret_key`; usually `environment`, `webhook_url` | Yes | Supported | Configure product/price and webhook secret in Paddle | Verify configured status, run checkout/webhook flow |
| `sezzle` | Commerce | Static key or runtime key | `user`, `org`, `team` | `private_key`; usually `environment`, `webhook_url` | Usually yes | Supported | Configure private key and webhook path | Verify configured status, run checkout/webhook flow if implemented in environment |

## UI-Listed / Planned Providers

These providers can appear in the UI, but they should not be treated as implemented just because they are listed.

| Provider | Category | Current State | What Is Missing Before Real Use |
| --- | --- | --- | --- |
| `facebook` | Social | UI-listed / planned | Backend auth model, webhook verification, inbound/outbound messaging support |
| `instagram` | Social | UI-listed / planned | Backend auth model, webhook handling, messaging/comment routing |
| `youtube` | Social | UI-listed / planned | Backend API integration, auth, comment/thread sync, outbound moderation actions |
| `tiktok` | Social | UI-listed / planned | Backend API integration, auth, webhook/sync model |
| `threads` | Social | UI-listed / planned | Backend API integration, auth, post/thread sync, outbound actions |
| `snapchat` | Social | UI-listed / planned | Backend auth, webhook/event model, chat/media support |
| `reddit` | Social | UI-listed / planned | Backend auth, thread sync, outbound comment/reply path |
| `gmail` | Personal inbox | Manual sync implemented | Full OAuth connect/callback/refresh, Gmail history/watch renewal, attachment import, native `inbox_os` mapping, send/reply path, user-scoped connection UI |
| `microsoft-mail` | Personal inbox | Manual sync implemented | Full OAuth connect/callback/refresh, Microsoft Graph delta/subscription renewal, attachment import, native `inbox_os` mapping, send/reply path, user-scoped connection UI |

## Scope And Ownership By Provider

| Provider | Generic Runtime Creds | OAuth-Owned Connection | Scope Notes |
| --- | --- | --- | --- |
| `ably` | Yes | No | Uses generic runtime credential storage |
| `airtable` | Yes | No | Uses generic runtime credential storage |
| `twilio` | Yes | No | Uses generic runtime credential storage |
| `whatsapp` | Yes | No | Uses generic runtime credential storage for both Twilio and Meta key sets |
| `messenger` | Yes | No | Uses generic runtime credential storage for Facebook Page Messenger credentials and owner-scoped webhook routing |
| `mailgun` | Yes | No | Uses generic runtime credential storage |
| `imessage` | Yes | No | Uses generic runtime credential storage |
| `telegram` | Yes | No | Webhook configuration must use the exact `ownerScope` and `ownerKey` in the path |
| `slack` | Yes | No | Uses generic runtime credential storage and App Shell provider setup |
| `teams` | Yes | No | Uses generic runtime credential storage and App Shell provider setup |
| `discord` | Yes | No | Uses generic runtime credential storage and App Shell provider setup |
| `google-calendar` | No | Yes | Uses owned OAuth connections keyed by `ownerScope` and `ownerKey` |
| `gmail` | Yes | Planned | First pass uses runtime credential keys `access_token`, `mailbox_address`, and `max_results`; durable OAuth should move to owned connections keyed by `ownerScope=user` and `ownerKey=<userId>` |
| `microsoft-mail` | Yes | Planned | First pass uses runtime credential keys `access_token`, `mailbox_address`, and `max_results`; durable OAuth should move to owned connections keyed by `ownerScope=user` and `ownerKey=<userId>` |
| `linkedin` | Yes | No | Uses generic runtime credential storage |
| `x` | Yes | No | Uses generic runtime credential storage |
| `square` | Yes | No | Uses generic runtime credential storage |
| `authorizenet` | Yes | No | Uses generic runtime credential storage |
| `paddle` | Yes | No | Uses generic runtime credential storage |
| `sezzle` | Yes | No | Uses generic runtime credential storage |

## Recommended Enablement Order

1. `ably`
   Needed for live chat behavior.
2. `twilio` or `mailgun`
   Pick one real external channel first.
3. `airtable`
   If CRM-linked chat context is required.
4. `google-calendar`
   If scheduling is part of the test round.
5. `linkedin` and `x`
   Only after the core messaging stack is stable.
6. `square`, `authorizenet`, `paddle`, `sezzle`
   Only if the commerce flows are in scope for the release.

## Minimum Provider Checklist

Use this for any provider before you call it test-ready:

- Choose `user`, `org`, or `team` ownership.
- Choose one config source:
  - backend env defaults
  - runtime-saved credentials
- Set every required key for that provider.
- Configure any required webhook or OAuth callback at the third-party provider.
- Verify `/backend/chat/settings/integrations` reports the provider as configured.
- Run one outbound and one inbound flow where applicable.
- Verify the active session has the expected org/workspace context if using non-user scope.
