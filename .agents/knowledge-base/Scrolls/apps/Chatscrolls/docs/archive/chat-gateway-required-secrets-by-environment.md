# Chat Gateway: Required Secrets by Environment

This is a minimal “do we have enough creds?” sheet for rollout planning.

Use this with the full credentials inventory in
`chat-gateway-integration-credentials-inventory.md`.

## Baseline for any environment

- If integrations are enabled in UI/backend:
  - `ABLY_API_KEY`
- For chat app visibility:
  - `VITE_CHAT_INTEGRATIONS_ENABLED` (on/off)
  - `VITE_CHAT_SHOW_PLANNED_INTEGRATIONS` (UI-only)
  - `VITE_CHAT_ENABLED_INTEGRATION_PROVIDERS`

## Environment readiness

- `local`
  - Goal: run app locally and wire only the provider(s) you are actively testing.
  - Allowed to be minimal and intentionally incomplete for providers you are not using.
- `staging`
  - Goal: pre-production verification; enable at least one real provider path end-to-end.
  - Recommended to set values for every provider intended to be tested.
- `production`
  - Goal: no-risk release readiness.
  - Required to satisfy all enabled providers and all outbound/inbound flows you claim as supported.

## Required vs optional credentials by provider

Legend:
- **Required** = must exist for that integration to be usable
- **Optional** = should be set only for full feature coverage or hardening

### ably
- local: `ABLY_API_KEY` **Required** if realtime integrations are being tested
- staging: `ABLY_API_KEY` **Required**
- production: `ABLY_API_KEY` **Required**

### google-calendar (OAuth)
- local
  - Required: `GOOGLE_CALENDAR_CLIENT_ID`, `GOOGLE_CALENDAR_CLIENT_SECRET`, `GOOGLE_CALENDAR_REDIRECT_URI`
  - Optional: `GOOGLE_CALENDAR_POST_CONNECT_REDIRECT_PATH`
- staging
  - Required: same three as local
  - Optional: `GOOGLE_CALENDAR_POST_CONNECT_REDIRECT_PATH`
- production
  - Required: same as local
  - Optional: `GOOGLE_CALENDAR_POST_CONNECT_REDIRECT_PATH`

### imessage
- local
  - Required if testing: `IMESSAGE_RELAY_URL`, `IMESSAGE_WEBHOOK_TOKEN`
  - Optional: `IMESSAGE_INBOUND_OWNER_USER_ID`
- staging
  - Required if provider enabled: `IMESSAGE_RELAY_URL`, `IMESSAGE_WEBHOOK_TOKEN`
  - Optional: `IMESSAGE_INBOUND_OWNER_USER_ID`
- production
  - Required if provider enabled: same as staging

### linkedin
- local
  - Required if testing: `LINKEDIN_ACCESS_TOKEN`, `LINKEDIN_COMPANY_PAGE_ID`
  - Optional: `LINKEDIN_API_VERSION`
- staging
  - Required if provider enabled: `LINKEDIN_ACCESS_TOKEN`, `LINKEDIN_COMPANY_PAGE_ID`
  - Optional: `LINKEDIN_API_VERSION`
- production
  - Required if provider enabled: same as staging

### mailgun
- local
  - Required if testing outbound/inbound email: `MAILGUN_API_KEY`, `MAILGUN_DOMAIN_KEY`
  - Optional: `MAILGUN_WEBHOOK_SIGNING_KEY`, `MAILGUN_INBOUND_OWNER_USER_ID`, `MAILGUN_INBOUND_WEBHOOK_URL`, `MAILGUN_VALIDATE_WEBHOOK_SIGNATURE`
- staging
  - Required if provider enabled: `MAILGUN_API_KEY`, `MAILGUN_DOMAIN_KEY`
  - Optional: `MAILGUN_WEBHOOK_SIGNING_KEY`, `MAILGUN_INBOUND_OWNER_USER_ID`, `MAILGUN_INBOUND_WEBHOOK_URL`
- production
  - Required if provider enabled and inbound is used: `MAILGUN_API_KEY`, `MAILGUN_DOMAIN_KEY`
  - Optional: `MAILGUN_WEBHOOK_SIGNING_KEY`, `MAILGUN_INBOUND_OWNER_USER_ID`, `MAILGUN_INBOUND_WEBHOOK_URL`

### paddle
- local
  - Required if testing: `PADDLE_API_KEY`, `PADDLE_CLIENT_TOKEN`, `PADDLE_PRICE_ID_MEDIA_PACK_01`
  - Optional: `PADDLE_WEBHOOK_SECRET_KEY`, `PADDLE_WEBHOOK_URL`, `PADDLE_ENVIRONMENT`
- staging
  - Required if provider enabled: `PADDLE_API_KEY`, `PADDLE_CLIENT_TOKEN`, `PADDLE_PRICE_ID_MEDIA_PACK_01`
  - Optional: `PADDLE_WEBHOOK_SECRET_KEY`, `PADDLE_WEBHOOK_URL`, `PADDLE_ENVIRONMENT`
- production
  - Required if provider enabled: same as staging plus `PADDLE_WEBHOOK_SECRET_KEY` and `PADDLE_WEBHOOK_URL` for webhooks

### sezzle
- local
  - Required if testing: `SEZZLE_PRIVATE_KEY`
  - Optional: `SEZZLE_ENVIRONMENT`, `SEZZLE_WEBHOOK_URL`
- staging
  - Required if provider enabled: `SEZZLE_PRIVATE_KEY`
  - Optional: `SEZZLE_ENVIRONMENT`, `SEZZLE_WEBHOOK_URL`
- production
  - Required if provider enabled: `SEZZLE_PRIVATE_KEY`
  - Optional: `SEZZLE_WEBHOOK_URL`, `SEZZLE_ENVIRONMENT`

### slack
- local
  - Required if testing: `SLACK_WORKSPACE_URL`, `SLACK_BOT_USER_OAUTH_TOKEN`, `SLACK_SIGNING_SECRET`, `SLACK_DEFAULT_CHANNEL_ID`
  - Optional: `SLACK_INBOUND_OWNER_USER_ID`, `SLACK_WEBHOOK_URL`, `SLACK_VALIDATE_WEBHOOK_SIGNATURE`
- staging
  - Required if provider enabled: same as local
  - Optional: `SLACK_WEBHOOK_URL`, `SLACK_VALIDATE_WEBHOOK_SIGNATURE`
- production
  - Required if provider enabled: same as staging

### square
- local
  - Required if testing: `SQUARE_ACCESS_TOKEN`, `SQUARE_APPLICATION_ID`, `SQUARE_LOCATION_ID`
  - Optional: `SQUARE_ENVIRONMENT`, `SQUARE_WEBHOOK_SIGNATURE_KEY`, `SQUARE_WEBHOOK_URL`
- staging
  - Required if provider enabled: `SQUARE_ACCESS_TOKEN`, `SQUARE_APPLICATION_ID`, `SQUARE_LOCATION_ID`
  - Optional: `SQUARE_ENVIRONMENT`, `SQUARE_WEBHOOK_SIGNATURE_KEY`, `SQUARE_WEBHOOK_URL`
- production
  - Required if provider enabled: `SQUARE_ACCESS_TOKEN`, `SQUARE_APPLICATION_ID`, `SQUARE_LOCATION_ID`
  - Optional: `SQUARE_WEBHOOK_SIGNATURE_KEY`, `SQUARE_WEBHOOK_URL`

### telegram
- local
  - Required if testing: `TELEGRAM_BOT_TOKEN`
  - Optional: `TELEGRAM_DEFAULT_CHAT_ID`, `TELEGRAM_INBOUND_OWNER_USER_ID`, `TELEGRAM_WEBHOOK_SECRET_TOKEN`, `TELEGRAM_WEBHOOK_URL`, `TELEGRAM_VALIDATE_WEBHOOK_TOKEN`
- staging
  - Required if provider enabled: `TELEGRAM_BOT_TOKEN`
  - Optional: `TELEGRAM_DEFAULT_CHAT_ID`, `TELEGRAM_WEBHOOK_SECRET_TOKEN`
- production
  - Required if provider enabled: `TELEGRAM_BOT_TOKEN`
  - Optional: `TELEGRAM_WEBHOOK_SECRET_TOKEN`, `TELEGRAM_WEBHOOK_URL`

### twilio
- local
  - Required if testing: `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER`
  - Optional: `TWILIO_INBOUND_OWNER_USER_ID`, `TWILIO_SMS_WEBHOOK_URL`, `TWILIO_VOICE_WEBHOOK_URL`, `TWILIO_CALL_STATUS_WEBHOOK_URL`, `TWILIO_WHATSAPP_FROM_NUMBER`, `TWILIO_VALIDATE_WEBHOOK_SIGNATURE`
- staging
  - Required if provider enabled: `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER`
  - Optional: `TWILIO_INBOUND_OWNER_USER_ID`, `TWILIO_SMS_WEBHOOK_URL`, `TWILIO_VOICE_WEBHOOK_URL`, `TWILIO_CALL_STATUS_WEBHOOK_URL`
- production
  - Required if provider enabled: `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER`
  - Optional: `TWILIO_INBOUND_OWNER_USER_ID`, `TWILIO_SMS_WEBHOOK_URL`, `TWILIO_VOICE_WEBHOOK_URL`, `TWILIO_CALL_STATUS_WEBHOOK_URL`

### whatsapp
- local
  - Required if testing via Meta Cloud:
    - `WHATSAPP_CLOUD_API_ACCESS_TOKEN`, `WHATSAPP_CLOUD_API_PHONE_NUMBER_ID`, `WHATSAPP_CLOUD_API_VERSION`, `WHATSAPP_WEBHOOK_VERIFY_TOKEN`
    - optional runtime: `WHATSAPP_INBOUND_OWNER_USER_ID`
  - Required if testing via Twilio backend mode:
    - `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM_NUMBER`
  - Optional: `WHATSAPP_VALIDATE_WEBHOOK_TOKEN`
- staging
  - Required for Meta path: same as local
  - Required for Twilio path: same as local
  - Optional: `WHATSAPP_VALIDATE_WEBHOOK_TOKEN`
- production
  - Required for selected path: same as staging
  - Optional: `WHATSAPP_VALIDATE_WEBHOOK_TOKEN`

### x
- local
  - Required if testing: `X_ACCESS_TOKEN`
- staging
  - Required if provider enabled: `X_ACCESS_TOKEN`
- production
  - Required if provider enabled: `X_ACCESS_TOKEN`

### whop
- local
  - Required if endpoint receives webhooks: `WHOP_WEBHOOK_SECRET`
- staging
  - Required if webhook enabled: `WHOP_WEBHOOK_SECRET`
- production
  - Required if webhook enabled: `WHOP_WEBHOOK_SECRET`

### authorizenet
- local
  - Required if testing: `AUTHNET_API_LOGIN_ID`, `AUTHNET_TRANSACTION_KEY`, `AUTHNET_SIGNATURE_KEY`
  - Optional: `AUTHNET_ENVIRONMENT`, `AUTHNET_WEBHOOK_URL`
- staging
  - Required if provider enabled: `AUTHNET_API_LOGIN_ID`, `AUTHNET_TRANSACTION_KEY`, `AUTHNET_SIGNATURE_KEY`
  - Optional: `AUTHNET_ENVIRONMENT`, `AUTHNET_WEBHOOK_URL`
- production
  - Required if provider enabled: `AUTHNET_API_LOGIN_ID`, `AUTHNET_TRANSACTION_KEY`, `AUTHNET_SIGNATURE_KEY`
  - Optional: `AUTHNET_WEBHOOK_URL`

## Planned provider credentials

Do not rely on these in any environment until backend runtime is implemented:
- `facebook`, `instagram`, `youtube`, `tiktok`, `threads`, `snapchat`, `reddit`, `teams`, `discord`

## Fast deployment checklist (practical)

- local: set only the provider stack you are actively testing and keep staging/prod-empty fields unset.
- staging: set all required provider keys for each enabled provider and run one inbound + one outbound scenario.
- production: set all required provider keys for each enabled provider, plus matching webhook callback URLs/secrets for inbound flows.
