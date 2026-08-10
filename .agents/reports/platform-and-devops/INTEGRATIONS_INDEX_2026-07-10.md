# Integrations Index — WA-AAS

_Generated 2026-07-10. Index of every third-party integration wired in code (not doc-only), where it lives, its readiness, the config that enables it, and which surface (shell vs app) consumes it._

**Canonical status registries** (trust these over prose):
- App-Shell readiness tiers (PRODUCTION / BETA / STUB): `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/health/IntegrationHealthController.kt`
- Chat provider status: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationStatusCatalog.kt` (+ `ChatIntegrationProviderCatalog.kt` for the credential-only "generic" catalog: Jira, Asana, Monday, Zapier, Notion, Snowflake, etc. — scaffolded config, no runtime code).

Legend: **Shell** = shared platform (`services/App-Shell/**` backend or `apps/app-shell-app/platform/**` UI). **App** = wired into one app surface. Status: 🟢 live/PRODUCTION · 🟡 BETA/gated/dev-disabled · ⚪ scaffold/stub.

---

## 1. Payments & billing

| Integration | Status | Where it lives | Config / flag | Consuming surface |
|---|---|---|---|---|
| **Square** (card + Apple/Google/Cash App wallets) | 🟢 live (sandbox default) | `services/App-Shell/.../integrations/square/` (`SquareConfiguration`, `SquareApiClient`, `SquareWebhookVerifier`); frontend `sites/leadcarvan/src/lib/checkout/` | `SQUARE_*` (env, app/location id, access token, `SQUARE_WEBHOOK_SIGNATURE_KEY`) | **leadcarvan site** checkout (default provider). Wallets ride on Square + express-checkout flag |
| **Authorize.Net** (Accept.js) | 🟢 live, gated | `services/App-Shell/.../integrations/authorizenet/` | `lead-caravan.authorizenet.*` / `INTEGRATION_AUTHORIZENET_*` | leadcarvan checkout (when active provider = authorizenet) |
| **NMI** (Collect.js) | 🟢 live, gated | `services/App-Shell/.../integrations/nmi/` | `LEADCARAVAN_NMI_*` (security-key, tokenization-key, environment) | leadcarvan checkout (when active = nmi) |
| **Provider selector** | 🟢 | `.../frontend/LeadCaravanPaymentProviderConfig.kt`, `SitePaymentProviderRegistry.kt`, `LeadCaravanPaymentService.kt` | `LEADCARAVAN_PAYMENT_PROVIDER` (default `square`) + runtime table `site_payment_provider_settings` (V249) — switchable from Finance, no restart | admin UI: `apps/finance-app/src/app/pages/site-payment-providers.tsx` |
| **Stripe Connect** (managed payfac: onboarding, payouts, disputes) | 🟡 wired, inert w/o creds | `services/App-Shell/.../finance/StripeConnectClient.kt`, `StripeConnectConfiguration.kt`, `FinanceMerchantStripeWebhookController.kt`, `FinanceStripeWebhookVerifier.kt` | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_CONNECT_ONBOARDING_*` (not in repo `.env` yet) | **finance-app** — `MerchantsPage`, `MerchantOnboardingWizard`, `/backend/finance/merchants` |
| **Card-provider webhook ingestion** | 🟢 contract | `apps/app-shell-app/contracts/finance/src/api-contract.ts` → `cardProviderWebhook` `/cards/webhooks/{provider}` | provider webhook signing, PCI token scope | finance (`CARD_WEBHOOK_INGESTED` event) |
| **Sezzle, Paddle** (webhook verifiers) | 🟢 | `services/chat/chat-gateway/.../integrations/{sezzle,paddle}/` | per-provider webhook keys | billing/finance |
| **Plaid** (bank/finance sync) | 🟡 BETA | `services/chat/chat-gateway/.../integrations/plaid/PlaidFinanceSyncService.kt` | `access_token` | finance |
| Starter-template checkout (Square-only scaffold) | ⚪ scaffold | `sites/_starter-template/src/lib/checkout/` | — | generated sites |

_Not payment-wired:_ **PayPal / Braintree** — only a `"paypal-braintree"` label in the chat provider catalog; no checkout code.

---

## 2. Realtime & messaging channels (chat)

| Integration | Status | Where it lives | Config | Surface |
|---|---|---|---|---|
| **Ably** (realtime transport) | 🟢 | `services/chat/chat-gateway/.../platform/realtime/` (`AblyConfiguration`, `AblyAuthService`, `AblyChatPublisher`, `AblyTokenController`) | `ably.key` / `ABLY_API_KEY` (empty = disabled) | **chat-app** (`AblyChatContext`); shell wrapper `@wa-aas/realtime` |
| **Twilio** (SMS, voice dialer, WhatsApp) | 🟢 | `services/chat/chat-gateway/.../integrations/twilio/` | `twilio.account-sid`, `twilio.auth-token` (+ webhook URLs) | chat / **CRM** |
| **Discord** | 🟢 | `.../integrations/discord/` (BotService, ChatBridgeService, WebhookVerifier) | `discord.bot-token`, `discord.application-id` | chat bridge |
| **Slack** | 🟢 | `.../integrations/slack/` | `slack.bot-user-oauth-token`, `slack.signing-secret` | chat bridge |
| **Telegram** | 🟢 | `.../integrations/telegram/` | `telegram.bot-token`, `telegram.webhook-secret-token` | chat |
| **Microsoft Teams** | 🟢 | `.../integrations/teams/` | `teams.tenant-id/client-id/client-secret` | chat |
| **Messenger (Meta)** | 🟢 | `.../integrations/messenger/` | `page_access_token`, `webhook_verify_token` | chat |
| **iMessage, LinkedIn, X/Twitter, WhatsApp, Infobip** | 🟢 | `.../integrations/{imessage,linkedin,x,whatsapp,infobip}/` | per-provider | chat (Infobip = voice+SMS bridge) |
| **Bland.ai** (AI outbound dialer) | 🟢 | `.../integrations/blandai/` | `bland-ai.api-key`, `.from-number`, `.webhook-url` | CRM outbound calling |

---

## 3. Email

| Integration | Status | Where it lives | Config | Surface |
|---|---|---|---|---|
| **Mailgun** (in/out + domain provisioning) | 🟢 | chat: `.../integrations/mailgun/`; shell: `services/App-Shell/.../integrations/mailgun/` (`MailgunMailService`, `MailgunDirectSendService`, `MailgunDomainGateway`) | `mailgun.key`, `mailgun.webhook-signing-key` | chat/email, transactional email |
| **Gmail / Mailbox** (OAuth sync) | 🟢 | `.../integrations/mailbox/` (`GmailMailboxClient`, `MailboxSyncService`) | OAuth `access_token` | chat/email |

_Not wired:_ **SendGrid** — provider-catalog label only; email is Mailgun-based.

---

## 4. CRM sync, scheduling & enrichment

| Integration | Status | Where it lives | Surface |
|---|---|---|---|
| **HubSpot, Salesforce, Pipedrive, GoHighLevel, Intercom, Zendesk, Shopify** | 🟡 BETA (sync services exist, freshness checks pending) | `services/chat/chat-gateway/.../integrations/{hubspot,salesforce,pipedrive,gohighlevel,intercom,zendesk,shopify}/` | CRM |
| **Google Calendar** (OAuth, events, freebusy) | 🟢 | `.../integrations/googlecalendar/` | CRM scheduling |
| **Contact/company enrichment** (multi-provider, incl. twilio-lookup) | 🟢 | `.../integrations/enrichment/CrmContact/CompanyEnrichmentService.kt` | CRM |
| **Twilio Lookup** (phone verification) | 🟢 | `apps/crm-app/src/features/ops/data/phone-verification-providers.ts` | CRM ops |
| CRM data source | — | Postgres, **not** Airtable API — `PostgresCrmFrontendRepository.kt` (`airtable/frontend/` package name is legacy) | CRM |

---

## 5. Data / Finance sourcing

| Integration | Status | Where it lives | Surface |
|---|---|---|---|
| **Airtable** (JSON API + CRM frontend access guard) | 🟢 | `services/App-Shell/.../integrations/airtable/`; finance data pack `apps/finance-app/db/airtable-raw-postgres/**`; sync endpoint `contracts/creative/.../syncAirtable` `/sync-airtable` | finance (data), creative (sync endpoint) |

---

## 6. AI / LLM

| Integration | Status | Where it lives | Config | Surface |
|---|---|---|---|---|
| **OpenAI / Google Gemini / Anthropic Claude** (LLM plugin) | 🟢 per-key | `services/chat/chat-service/llm-plugin/src/providers.js`; gateway `chat/gateway/tools/ChatToolRunService.kt` | `OPENAI_API_KEY`, `GEMINI_API_KEY`, `ANTHROPIC_API_KEY`, `LLM_PLUGIN_DEFAULT_PROVIDER` | chat tools / creative copy-gen |
| **OpenAI audio transcription** | 🟢 (throws w/o key) | `services/chat/chat-service/communication-matrix/src/transcription.js` (`gpt-4o-transcribe`) | `OPENAI_API_KEY`, `COMMUNICATION_MATRIX_TRANSCRIBE_*` | comms matrix / voice |
| **ChatGPT desktop local sync** | 🟡 local-only | `services/chat/chat-service/chatgpt-sync-pipeline/src/profile.js` | `CHATGPT_DESKTOP_PROFILE_DIR` | chat |

---

## 7. Analytics & server-side conversions

| Integration | Status | Where it lives | Config | Surface |
|---|---|---|---|---|
| **Meta CAPI + GA4 Measurement Protocol + TikTok Events API** | 🟡 per-platform gated | `services/App-Shell/.../integrations/conversions/ServerSideConversionEmitter.kt`; `chat/gateway/events/conversions/ConversionForwardingService.kt` (clients `meta-graph`, `google-ads-conversions`, `tiktok-events`) | `isMetaConfigured`/`isTiktokConfigured` + pixel ids/tokens | landers, finance charge events |

---

## 8. Infrastructure & storage

| Integration | Status | Where it lives | Config | Surface |
|---|---|---|---|---|
| **Cloudflare for SaaS** (custom domains) | 🟡 default-disabled | `services/App-Shell/.../companysettings/CloudflareForSaasConfiguration.kt`, `CloudflareForSaasGateway.kt` | `cloudflare.saas.enabled` (false), `.api-token`, `.zone-id` | company settings / custom domains |
| **Cloudflare R2 / S3** (object storage policy) | ⚪ policy layer, no live client | `services/App-Shell/platform/assets/asset-storage-policy.ts` (`local-dev`\|`r2`\|`s3`) | `ASSET_PUBLIC_BASE_URL` | creative / assets |

_Not code-wired:_ Cloudflare Tunnel/`cloudflared` (config-only, no service code), Supabase (Postgres used directly).

---

## 9. Shell-level embeddable UI (shared, mounted per-app)

No single shared Layout mounts these globally — the shell **publishes** the packages under `apps/app-shell-app/platform/**`; each app **mounts them itself** in its own `Layout.tsx`.

| Package | Path | What it does | Mounted by |
|---|---|---|---|
| `@wa-aas/department-chat` | `platform/department-chat/src/DepartmentChatPanel.tsx` | Embeddable team-chat side panel (`department:<key>` rooms, no backend code) | crm, creative, finance, legal, product, projects, customer-success |
| `@wa-aas/hotkeys` | `platform/hotkeys/src/react.tsx` | `ShortcutHelpOverlay` + hotkey registry | crm, finance, projects (all Layouts) |
| `@wa-aas/realtime` | `platform/realtime/src/{client,react,events}.ts` | Managed Ably realtime transport wrapper | chat |
| Notifications drawer | `platform/workspace-ui/src/NotificationDrawer.tsx` + `content/notifications/` | Global notifications drawer in shell header | shell `Header.tsx` |
| Global search palette | `platform/app-shell/src/components/global-search-palette.tsx` | Cross-app command/search palette | shell |

---

## 10. App-level integration surfaces (unique to one app)

| App | Integration | Path |
|---|---|---|
| **chat** | Ably realtime chat | `apps/chat-app/src/app/contexts/AblyChatContext.tsx` |
| **crm** | Twilio (SMS/lookup), integrations catalog | `apps/crm-app/src/features/ops/data/` |
| **finance** | Airtable data pack; Stripe merchant UI; payment-provider admin | `apps/finance-app/db/airtable-raw-postgres/`, `.../pages/site-payment-providers.tsx` |
| **creative** | Discord/community assets; swipe files | `apps/creative-app/src/app/features/roadmap-creative/` |

---

### Bottom line
- **Live buyer payments:** Square (default) + Authorize.Net + NMI, one active per site via `LEADCARAVAN_PAYMENT_PROVIDER` / `site_payment_provider_settings`, consumed by the leadcarvan site; wallets ride on Square.
- **Stripe** = merchant payfac for finance-app (gated on creds).
- **Chat channels** (Ably + ~12 messaging providers), **email** (Mailgun/Gmail), **CRM sync** (7 BETA CRMs + Calendar + enrichment), **LLM** (OpenAI/Gemini/Claude), and **conversions** (Meta/GA4/TikTok) are all PRODUCTION-tier backend integrations in `services/chat` and `services/App-Shell`.
- **Shell-shared UI** = department-chat, hotkeys, realtime, notifications, global search.
