# Chat Gateway Integration Credentials Inventory

This document tracks every integration currently wired in `services/chat-gateway` and the credentials required to make each integration functional.

Last updated: 2026-04-11

## Source of truth for this list
- `services/chat-gateway/.env.integrations.example`
- `services/chat-gateway/src/main/resources/application.yml`
- `services/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationRuntimeCredentialsService.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/integrations/*/` configuration classes
- `apps/chat-app/.env.integrations.example`
- `apps/chat-app/src/app/data/settings/mock-data-integrations.tsx`

## Integration groups and required credentials

All providers below are implemented in backend code and represented in integration settings.

| Provider | Auth model | Required runtime credential keys | Backend env defaults (shared in `env.integrations.example`) | Webhook/Callback required |
| --- | --- | --- | --- | --- |
| `ably` | Static key | `api_key` | `ABLY_API_KEY` | No |
| `authorizenet` | Static key | `api_login_id`, `transaction_key`, `signature_key` (plus optional `environment`) | `AUTHNET_API_LOGIN_ID`, `AUTHNET_TRANSACTION_KEY`, `AUTHNET_SIGNATURE_KEY`, `AUTHNET_ENVIRONMENT`, `AUTHNET_WEBHOOK_URL` | Usually yes (`AUTHNET_WEBHOOK_URL`) |
| `google-calendar` | OAuth | **Not runtime credentials**; owned OAuth connection | `GOOGLE_CALENDAR_CLIENT_ID`, `GOOGLE_CALENDAR_CLIENT_SECRET`, `GOOGLE_CALENDAR_REDIRECT_URI`, `GOOGLE_CALENDAR_POST_CONNECT_REDIRECT_PATH` | OAuth callback + provider callback handling |
| `imessage` | Static key | `relay_url`, `webhook_token` (+ optional `inbound_owner_user_id`) | `IMESSAGE_RELAY_URL`, `IMESSAGE_WEBHOOK_TOKEN`, `IMESSAGE_INBOUND_OWNER_USER_ID` | Yes (`IMESSAGE_WEBHOOK_TOKEN` / webhook endpoints) |
| `linkedin` | Static token | `access_token`, `company_page_id`, optional `api_version` | `LINKEDIN_ACCESS_TOKEN`, `LINKEDIN_COMPANY_PAGE_ID`, `LINKEDIN_API_VERSION` | No required webhook in current path |
| `mailgun` | Static key | `api_key`, `domain`, `webhook_signing_key`, `from_address`, `inbound_owner_user_id`, optional `webhook_url` | `MAILGUN_API_KEY`, `MAILGUN_DOMAIN_KEY`, `MAILGUN_WEBHOOK_SIGNING_KEY`, `MAILGUN_INBOUND_OWNER_USER_ID`, `MAILGUN_INBOUND_WEBHOOK_URL` | Yes |
| `paddle` | Static key | `api_key`, `client_token`, `price_id`, `webhook_secret_key`, optional `environment`, `webhook_url` | `PADDLE_API_KEY`, `PADDLE_CLIENT_TOKEN`, `PADDLE_ENVIRONMENT`, `PADDLE_PRICE_ID_MEDIA_PACK_01`, `PADDLE_WEBHOOK_SECRET_KEY`, `PADDLE_WEBHOOK_URL` | Usually yes |
| `sezzle` | Static key | `private_key`, optional `environment`, `webhook_url` | `SEZZLE_PRIVATE_KEY`, `SEZZLE_ENVIRONMENT`, `SEZZLE_WEBHOOK_URL` | Usually yes |
| `slack` | Static key (token/signing based) | `workspace_url`, `bot_user_oauth_token`, `signing_secret`, `default_channel_id`, optional `inbound_owner_user_id`, `webhook_url` | `SLACK_WORKSPACE_URL`, `SLACK_BOT_USER_OAUTH_TOKEN`, `SLACK_SIGNING_SECRET`, `SLACK_DEFAULT_CHANNEL_ID`, `SLACK_INBOUND_OWNER_USER_ID`, `SLACK_WEBHOOK_URL` | Usually yes |
| `square` | Static key | `access_token`, `application_id`, `location_id`, optional `environment`, `webhook_signature_key`, `webhook_url` | `SQUARE_ACCESS_TOKEN`, `SQUARE_APPLICATION_ID`, `SQUARE_LOCATION_ID`, `SQUARE_ENVIRONMENT`, `SQUARE_WEBHOOK_SIGNATURE_KEY`, `SQUARE_WEBHOOK_URL` | Usually yes |
| `telegram` | Static token + webhook | `bot_token`, optional `default_chat_id`, `inbound_owner_user_id`, `webhook_secret_token`, optional `webhook_url` | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_DEFAULT_CHAT_ID`, `TELEGRAM_INBOUND_OWNER_USER_ID`, `TELEGRAM_WEBHOOK_SECRET_TOKEN`, `TELEGRAM_WEBHOOK_URL` | Yes |
| `twilio` | Static key | `account_sid`, `auth_token`, `from_number`, optional `inbound_owner_user_id`, `sms_webhook_url`, `voice_webhook_url`, `call_status_webhook_url` | `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER`, `TWILIO_INBOUND_OWNER_USER_ID`, `TWILIO_SMS_WEBHOOK_URL`, `TWILIO_VOICE_WEBHOOK_URL`, `TWILIO_CALL_STATUS_WEBHOOK_URL`, `TWILIO_WHATSAPP_FROM_NUMBER`, `TWILIO_VALIDATE_WEBHOOK_SIGNATURE` | Usually yes |
| `whatsapp` | Static key (Meta cloud API or Twilio path) | **Meta path:** `meta_access_token`, `meta_phone_number_id`, `meta_api_version`, `webhook_verify_token`, `inbound_owner_user_id`<br>**Twilio path:** `twilio_account_sid`, `twilio_auth_token`, `twilio_from_number`, `inbound_owner_user_id` | `WHATSAPP_CLOUD_API_ACCESS_TOKEN`, `WHATSAPP_CLOUD_API_PHONE_NUMBER_ID`, `WHATSAPP_CLOUD_API_VERSION`, `WHATSAPP_WEBHOOK_VERIFY_TOKEN`, `WHATSAPP_INBOUND_OWNER_USER_ID`, `TWILIO_...` keys if Twilio mode is used | Yes |
| `x` | Static key | `access_token` | `X_ACCESS_TOKEN` | No required webhook in current path |
| `whop` | Static shared secret (controller/webhook) | `webhook_secret` (backend-managed integration metadata) | `WHOP_WEBHOOK_SECRET` | Yes, webhook callback |

## Frontend integration flags (chat app)
These control what is visible and/or exposed in the UI settings.

- `VITE_CHAT_INTEGRATIONS_ENABLED`
- `VITE_CHAT_SHOW_PLANNED_INTEGRATIONS`
- `VITE_CHAT_ENABLED_INTEGRATION_PROVIDERS`

Default values are defined in `apps/chat-app/.env.integrations.example`.

## Planned but not implemented in backend runtime yet

These are visible in UI planning metadata but are not wired in runtime provider handlers yet.

- `facebook`
- `instagram`
- `youtube`
- `tiktok`
- `threads`
- `snapchat`
- `reddit`
- `teams`
- `discord`

## Additional cross-cutting integration controls

These are not provider credentials but must be present for integration environments:

- `ABLY_*` values for realtime infrastructure used by integration messaging flows
- `FINANCE_*`:
  - `FINANCE_INGESTION_TOKEN`
  - `FINANCE_INTEGRATIONS_ENABLED`
  - `FINANCE_INGESTION_WRITE_ENABLED`
  - `FINANCE_SEEDED_FALLBACK_ENABLED`
  - `FINANCE_TESTING_BANNER_ENABLED`
  - `FINANCE_MAX_SNAPSHOT_AGE_DAYS`
- `CRM_INTEGRATIONS_TESTING_ENABLED`
- `CRM_INTEGRATIONS_TESTING_BANNER_ENABLED`
- `CRM_INTEGRATIONS_TESTING_ORGANIZATION_IDS`
- `CRM_INTEGRATIONS_TESTING_WORKSPACE_IDS`

## What to have before enabling an integration in production

1. Confirm backend integration env defaults are set in the target environment.
2. Add provider credentials at the selected scope (`user`, `org`, or `team`) using `/backend/chat/settings/integrations`.
3. Ensure required webhook endpoints are reachable and route through the service.
4. Configure OAuth callback paths for `google-calendar` if enabled.
5. Validate provider status and run an outbound and inbound flow per provider before release.

## Note on scope precedence

Runtime credentials are resolved by ownership scope order:
- For user-scope requests: `org -> team -> user`
- For team-scope requests: `org -> team`
- For org-scope requests: `org`

If runtime credentials are present, they override backend env defaults for that key.
