# Chat Gateway Integrations Inventory

This inventory summarizes the backend integration surface in `services/chat/chat-gateway`:

- Integration IDs tracked by the chat service
- Which IDs are enabled for credentials and channel directory sync
- Status registration in `ChatService`
- Generic controller coverage for all integrations
- Dedicated integration controllers and the routes they expose

## 1) Integration source of truth

`services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatService.kt` owns integration metadata and status resolution:

- `supportedIntegrationProviderIds`: canonical list of provider IDs returned by integration settings.
- `credentialEnabledProviderIds`: IDs that accept credentials via `/backend/chat/settings/integrations/{providerId}/credentials`.
- `channelDirectoryProviderIds`: provider IDs that participate in channel directory snapshot generation.
- `integrationStatuses(session)` composes the full integration status list by calling one status method per supported provider.

## 2) Current counts

- Supported provider IDs: **150**
- Credential-enabled IDs: **150** (same set as supported)
- Channel directory IDs: **24**
- Status method coverage: **150** provider-status methods in `integrationStatuses(...)`
- Generic integration controller (`ChatController`): handles all provider-scoped settings/credential/runtime/manual-sync actions.
- Dedicated integration controllers: **14 supported providers**

## 3) Generic integration controller surface

All provider-specific settings are handled by `[ChatController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatController.kt)`:

- `GET /backend/chat/settings/integrations`
- `GET /backend/chat/settings/integration-management`
- `POST /backend/chat/settings/integrations/{providerId}/credentials`
- `GET /backend/chat/settings/integrations/{providerId}/runtime`
- `POST /backend/chat/settings/integrations/{providerId}/credentials/delete`
- `POST /backend/chat/settings/permissions/{providerId}`
- `POST /backend/chat/settings/manual-sync`
- `POST /backend/chat/settings/custom-webhooks`
- `POST /backend/chat/settings/api-keys`

## 4) Status and validation model

`integrationStatuses(session)` calls a dedicated `private fun <provider>NameStatus(...)` for each provider in `supportedIntegrationProviderIds`.

### Status IDs supported

- Every supported provider has a status method and a defined status `id` used in UI/runtime payloads.
- Status payloads are based on credential presence (missing/ready), with provider-specific configured detail text.

## 5) Supported provider IDs (`supportedIntegrationProviderIds`)

```text
ably
abstract
abstract-phone-intelligence
adyen
airtable
ally-lending
amazon-ads
amazon-ses
amplitude
android-studio
applied-epic
asana
attom
aurora-solar
authorizenet
autofi
aws-s3
boomi
bouncer
capital-one-auto
celigo
certn-background-checks
certn-social-media-check
checkr
claude
clearbit
clickup
coresignal
credit-acceptance
criteo
crunchbase
cursor
dealertrack
discord
duck-creek
dynamics-365
dynamics-business-central
eagleview
enerflo
energy-toolbase
ezlynx
facebook
freshbooks
gemini
global-lending-services
gohighlevel
goodleap
google-ads
google-analytics
guidewire
helioscope
hubspot
hunter
imessage
instagram
insurity
intercom
ivans
jetbrains
jira
jitterbit
jobnimbus
linkedin
linkedin-ads
loqate-phone-validation
mailgun
make
meta-ads
microsoft-advertising
mixpanel
monday
mulesoft
myob
n8n
neovim
netsuite
neverbounce
notion
numverify
one-inc
open-lending
openai
opensolar
oracle-financials
pabbly-connect
paddle
paypal-braintree
people-data-labs
persona-background-checks
pinterest-ads
pipedrive
plaid
postmark
proxycurl
quickbooks-online
reddit
reddit-ads
regrid
rentcast
ringcentral
routeone
sage-intacct
salesforce
salesrabbit
santander-auto
scanifly
sendgrid
sezzle
shopify
slack
snapchat
snapchat-ads
snapsheet
snowflake
socotra
solargraf
solarnexus
solo
square
stripe
sunbase
sungage
sunlight-financial
teams
telegram
threads
tiktok
tiktok-ads
tray
twilio
twilio-lookup
vertafore
visual-studio
vscode
wave
webhook
westlake-financial
whatsapp
windsurf
workato
x
xcode
xero
youtube
zapier
zed
zendesk
zerobounce
zoho-books
zoho-crm
```

## 6) Credential-enabled provider IDs (`credentialEnabledProviderIds`)

This list is currently identical to supported IDs.

```text
ably
abstract
abstract-phone-intelligence
adyen
airtable
ally-lending
amazon-ads
amazon-ses
amplitude
android-studio
applied-epic
asana
attom
aurora-solar
authorizenet
autofi
aws-s3
boomi
bouncer
capital-one-auto
celigo
certn-background-checks
certn-social-media-check
checkr
claude
clearbit
clickup
coresignal
credit-acceptance
criteo
crunchbase
cursor
dealertrack
discord
duck-creek
dynamics-365
dynamics-business-central
eagleview
enerflo
energy-toolbase
ezlynx
facebook
freshbooks
gemini
global-lending-services
gohighlevel
goodleap
google-ads
google-analytics
guidewire
helioscope
hubspot
hunter
imessage
instagram
insurity
intercom
ivans
jetbrains
jira
jitterbit
jobnimbus
linkedin
linkedin-ads
loqate-phone-validation
mailgun
make
meta-ads
microsoft-advertising
mixpanel
monday
mulesoft
myob
n8n
neovim
netsuite
neverbounce
notion
numverify
one-inc
open-lending
openai
opensolar
oracle-financials
pabbly-connect
paddle
paypal-braintree
people-data-labs
persona-background-checks
pinterest-ads
pipedrive
plaid
postmark
proxycurl
quickbooks-online
reddit
reddit-ads
regrid
rentcast
ringcentral
routeone
sage-intacct
salesforce
salesrabbit
santander-auto
scanifly
sendgrid
sezzle
shopify
slack
snapchat
snapchat-ads
snapsheet
snowflake
socotra
solargraf
solarnexus
solo
square
stripe
sunbase
sungage
sunlight-financial
teams
telegram
threads
tiktok
tiktok-ads
tray
twilio
twilio-lookup
vertafore
visual-studio
vscode
wave
webhook
westlake-financial
whatsapp
windsurf
workato
x
xcode
xero
youtube
zapier
zed
zendesk
zerobounce
zoho-books
zoho-crm
```

## 7) Channel directory provider IDs

These are used in channel directory sync logic and `is directory` behavior.

```text
ably
amazon-ses
discord
facebook
imessage
instagram
intercom
linkedin
mailgun
postmark
reddit
ringcentral
sendgrid
slack
snapchat
teams
telegram
threads
tiktok
twilio
whatsapp
x
youtube
zendesk
```

## 8) Dedicated integration controllers (provider-specific)

These controllers are in `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/**` and are not generic ChatController paths. They typically handle webhooks, inbound/outbound messaging callbacks, or frontend sync workflows.

- [AblyTokenController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/ably/AblyTokenController.kt)
  - base path: `/backend/ably`
  - endpoint(s): `GET /token`

- [AirtableSyncController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/AirtableSyncController.kt)
  - base path: `/backend/airtable`
  - endpoint(s): `GET /sync`, `GET /sync/{baseId}`, `POST /import-cache`

- [AirtableFrontend controllers]
  - [AirtableCrmFrontendController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendController.kt)
    - base path: `/backend/crm`
  - [AirtableChatAppFrontendController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableChatAppFrontendController.kt)
    - base path: `/backend/chat-app`
  - [AirtableProjectsFrontendController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableProjectsFrontendController.kt)
    - base path: `/backend/projects`

- [AuthorizeNetWebhookController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/authorizenet/AuthorizeNetWebhookController.kt)
  - base path: `/backend/authorizenet`
  - endpoint(s): webhook POST only

- [DiscordController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/discord/DiscordController.kt)
  - base path: `/backend/discord`
  - endpoint(s): `POST /chat/{chatId}/messages`, message/webhook route

- [GoogleCalendarController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/googlecalendar/GoogleCalendarController.kt)
  - base path: `/backend/google-calendar`
  - endpoint(s): OAuth and calendar event routes

- [IMessageController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/imessage/IMessageController.kt)
  - base path: `/backend/imessage`
  - endpoint(s): `POST /chat/{chatId}/messages`, inbound/status webhook routes

- [LinkedInController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/linkedin/LinkedInController.kt)
  - base path: `/backend/linkedin`
  - endpoint(s): `POST /chat/{chatId}/messages`, post route

- [MailgunWebhookController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunWebhookController.kt)
  - base path: `/backend/mailgun`
  - endpoint(s): inbound/events messaging route

- [PaddleWebhookController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/paddle/PaddleWebhookController.kt)
  - base path: `/backend/paddle`

- [SezzleWebhookController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/sezzle/SezzleWebhookController.kt)
  - base path: `/backend/sezzle`

- [SlackController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/slack/SlackController.kt)
  - base path: `/backend/slack`
  - endpoint(s): `POST /chat/{chatId}/messages`, app event/auth routes

- [SquareWebhookController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/square/SquareWebhookController.kt)
  - base path: `/backend/square`

- [TeamsController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/teams/TeamsController.kt)
  - base path: `/backend/teams`
  - endpoint(s): `POST /chat/{chatId}/messages`

- [TelegramController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/telegram/TelegramController.kt)
  - base path: `/backend/telegram`
  - endpoint(s): `POST /chat/{chatId}/messages`, inbound webhook

- [TwilioWebhookController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioWebhookController.kt)
  - base path: `/backend/twilio`
  - endpoint(s): phone #s, billing, call logs, calls/messages, webhook endpoints

- [TwilioWhatsAppWebhookController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioWhatsAppWebhookController.kt)
  - base path: `/backend/whatsapp`
  - endpoint(s): messages/webhook/meta routes

- [WhopWebhookController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/whop/WhopWebhookController.kt)
  - base path: `/backend/whop`
  - endpoint(s): webhook route

- [XController](/home/benjamin/workspace/WA-AAS/services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/x/XController.kt)
  - base path: `/backend/x`
  - endpoint(s): `POST /chat/{chatId}/messages`

## 9) Coverage status summary

- `supportedIntegrationProviderIds` has **150** providers and all are represented by status methods in `ChatService`.
- Only **14** of those providers have dedicated integration controllers (`ably`, `airtable`, `authorizenet`, `discord`, `imessage`, `linkedin`, `mailgun`, `paddle`, `sezzle`, `slack`, `square`, `teams`, `telegram`, `twilio`, `whatsapp`, `x`).
- The remaining providers are **not** separately wired via dedicated controllers; they are still available through the generic settings/runtime/credential endpoints in `ChatController`.

