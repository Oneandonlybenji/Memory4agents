# Team And Profile Integrations Inventory

Status date: April 29, 2026.

This inventory covers the integrations rendered by the Profile page `Integrations` section and the Team page `Integrations` tab. Both pages use the same catalog from `apps/app-shell-app/src/app/data/profile-integrations.ts` through `ProfileIntegrationsWorkspace`; the page difference is ownership scope and permissions, not provider coverage.

## Page Coverage

| Page | Route | Integration surface | Owner scopes shown | Notes |
| --- | --- | --- | --- | --- |
| Profile | `/profile?section=integrations` | `ProfileIntegrationsWorkspace` | User always; Org if the user can manage organization integrations; Team/workspace if the user can manage workspace integrations | Personal and shared credentials are managed from the profile settings flow. |
| Team | `/team?tab=integrations` | `ProfileIntegrationsWorkspace` | User always; Org if the user can manage organization integrations; Team/workspace if the user can manage workspace integrations | Same provider catalog, presented in the organization/team setup flow. |

## Catalog Summary

- Total integrations: 129
- Defined category labels: 22
- Populated categories: 21
- Backend-managed integrations: 16
- Manual-sync capable integrations: 30
- Finance subcategories: Cars (`cars`), Solar (`solar`)
- Note: `solar` is a defined top-level category label, but the current catalog stores solar providers under the `finance` category with `solar` as the subcategory.

## Integration List

### Ecommerce Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `shopify` | Shopify | no | yes | api | user, workspace, team | Shop Domain (`shop_domain`), Access Token (`access_token`) | API Version (`api_version`) |

### Support Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `zendesk` | Zendesk | no | yes | api | user, workspace, team | Subdomain (`subdomain`), Email (`email`), API Token (`api_token`) | - |
| `intercom` | Intercom | no | yes | api | user, workspace, team | Access Token (`access_token`) | Workspace ID (`workspace_id`), API Base URL (`api_base_url`), API Version (`api_version`) |

### Project Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `jira` | Jira | no | no | api | user, workspace, team | Site URL (`site_url`), Email (`email`), API Token (`api_token`) | - |
| `asana` | Asana | no | no | api | user, workspace, team | Access Token (`access_token`) | Workspace GID (`workspace_gid`) |
| `monday` | monday.com | no | no | api | user, workspace, team | API Token (`api_token`) | Board ID (`board_id`) |
| `clickup` | ClickUp | no | no | api | user, workspace, team | API Token (`api_token`) | Team ID (`team_id`) |

### Integration Platforms

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `zapier` | Zapier | no | no | api | user, workspace, team | API Key (`api_key`) | Workspace ID (`workspace_id`) |
| `make` | Make | no | no | api | user, workspace, team | API Token (`api_token`) | Organization ID (`organization_id`) |
| `workato` | Workato | no | no | api | user, workspace, team | API Token (`api_token`) | Workspace ID (`workspace_id`) |
| `tray` | Tray.io | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`) | - |
| `n8n` | n8n | no | no | api | user, workspace, team | Base URL (`base_url`), API Key (`api_key`) | - |
| `mulesoft` | MuleSoft | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`) | Organization ID (`organization_id`) |
| `boomi` | Boomi | no | no | api | user, workspace, team | Account ID (`account_id`), API Token (`api_token`) | - |
| `celigo` | Celigo | no | no | api | user, workspace, team | API Token (`api_token`) | Integrator.io Account (`integrator_io_account`) |
| `jitterbit` | Jitterbit | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`) | - |
| `pabbly-connect` | Pabbly Connect | no | no | api | user, workspace, team | API Key (`api_key`) | Workspace ID (`workspace_id`) |

### Knowledge Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `notion` | Notion | no | no | api | user, workspace, team | Integration Token (`integration_token`) | Workspace ID (`workspace_id`) |

### Data Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `snowflake` | Snowflake | no | no | api | user, workspace, team | Account Identifier (`account_identifier`), User (`user`), Password (`password`) | Warehouse (`warehouse`), Database (`database`) |

### Banking Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `plaid` | Plaid | no | yes | api | user, workspace, team | Client ID (`client_id`), Secret (`secret`), Access Token (`access_token`), Environment (`environment`) | Item ID (`item_id`) |

### Accounting Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `quickbooks-online` | QuickBooks Online | no | no | api, oauth | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Refresh Token (`refresh_token`), Realm ID (`realm_id`) | - |
| `xero` | Xero | no | no | api, oauth | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Refresh Token (`refresh_token`), Tenant ID (`tenant_id`) | - |
| `netsuite` | Oracle NetSuite | no | no | api | user, workspace, team | Account ID (`account_id`), Consumer Key (`consumer_key`), Consumer Secret (`consumer_secret`), Token ID (`token_id`), Token Secret (`token_secret`) | - |
| `sage-intacct` | Sage Intacct | no | no | api | user, workspace, team | Sender ID (`sender_id`), Sender Password (`sender_password`), Company ID (`company_id`), User ID (`user_id`), User Password (`user_password`) | - |
| `freshbooks` | FreshBooks | no | no | api, oauth | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Refresh Token (`refresh_token`) | Business ID (`business_id`) |
| `wave` | Wave | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Access Token (`access_token`) | Business ID (`business_id`) |
| `zoho-books` | Zoho Books | no | no | api, oauth | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Refresh Token (`refresh_token`), Organization ID (`organization_id`) | - |
| `myob` | MYOB | no | no | api, oauth | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Refresh Token (`refresh_token`), Company File ID (`company_file_id`) | - |
| `oracle-financials` | Oracle Financials | no | no | api | user, workspace, team | Base URL (`base_url`), Client ID (`client_id`), Client Secret (`client_secret`) | Refresh Token (`refresh_token`) |
| `dynamics-business-central` | Dynamics 365 Business Central | no | no | api | user, workspace, team | Tenant ID (`tenant_id`), Client ID (`client_id`), Client Secret (`client_secret`), Environment (`environment`), Company ID (`company_id`) | - |

### Insurance Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `guidewire` | Guidewire | no | no | api | user, workspace, team | Base URL (`base_url`), Client ID (`client_id`), Client Secret (`client_secret`) | Tenant ID (`tenant_id`) |
| `duck-creek` | Duck Creek | no | no | api | user, workspace, team | Base URL (`base_url`), Client ID (`client_id`), Client Secret (`client_secret`) | Tenant ID (`tenant_id`) |
| `applied-epic` | Applied Epic | no | no | api | user, workspace, team | Base URL (`base_url`), Client ID (`client_id`), Client Secret (`client_secret`) | Enterprise ID (`enterprise_id`) |
| `vertafore` | Vertafore | no | no | api | user, workspace, team | Base URL (`base_url`), Client ID (`client_id`), Client Secret (`client_secret`) | Agency ID (`agency_id`) |
| `ezlynx` | EZLynx | no | no | api | user, workspace, team | Base URL (`base_url`), API Key (`api_key`) | Agency ID (`agency_id`) |
| `ivans` | IVANS | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`) | Base URL (`base_url`), Agency ID (`agency_id`) |
| `insurity` | Insurity | no | no | api | user, workspace, team | Base URL (`base_url`), Client ID (`client_id`), Client Secret (`client_secret`) | Tenant ID (`tenant_id`) |
| `snapsheet` | Snapsheet | no | no | api | user, workspace, team | Base URL (`base_url`), Client ID (`client_id`), Client Secret (`client_secret`) | Organization ID (`organization_id`) |
| `socotra` | Socotra | no | no | api | user, workspace, team | Base URL (`base_url`), Client ID (`client_id`), Client Secret (`client_secret`) | Tenant Locator (`tenant_locator`) |
| `one-inc` | One Inc | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`) | Base URL (`base_url`), Account ID (`account_id`) |

### Finance Integrations

| ID | Name | Subcategory | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `routeone` | RouteOne | cars | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Dealer ID (`dealer_id`) | - |
| `dealertrack` | Dealertrack | cars | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Dealer ID (`dealer_id`) | - |
| `autofi` | AutoFi | cars | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`) | Dealer ID (`dealer_id`) |
| `ally-lending` | Ally Lending | cars | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`) | Dealer Code (`dealer_code`) |
| `capital-one-auto` | Capital One Auto Finance | cars | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`) | Dealer ID (`dealer_id`) |
| `santander-auto` | Santander Consumer Auto | cars | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`) | Dealer ID (`dealer_id`) |
| `westlake-financial` | Westlake Financial | cars | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`) | Dealer Code (`dealer_code`) |
| `global-lending-services` | Global Lending Services | cars | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`) | Dealer ID (`dealer_id`) |
| `credit-acceptance` | Credit Acceptance | cars | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`) | Dealer ID (`dealer_id`) |
| `open-lending` | Open Lending | cars | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`) | Partner ID (`partner_id`) |
| `aurora-solar` | Aurora Solar | solar | no | no | api | user, workspace, team | API Key (`api_key`) | Workspace ID (`workspace_id`), Default User ID (`default_user_id`) |
| `opensolar` | OpenSolar | solar | no | no | api | user, workspace, team | API Token (`api_token`), Organization ID (`organization_id`) | Default User ID (`default_user_id`) |
| `solo` | Solo | solar | no | no | api | user, workspace, team | API Key (`api_key`), Organization ID (`organization_id`) | Default Rep ID (`default_rep_id`) |
| `sunbase` | Sunbase | solar | no | no | api | user, workspace, team | API Key (`api_key`) | Workspace ID (`workspace_id`), Default Team ID (`default_team_id`) |
| `enerflo` | Enerflo | solar | no | no | api | user, workspace, team | API Key (`api_key`) | Organization ID (`organization_id`), Default User ID (`default_user_id`) |
| `solargraf` | Solargraf | solar | no | no | api | user, workspace, team | API Key (`api_key`) | Organization ID (`organization_id`), Default User ID (`default_user_id`) |
| `scanifly` | Scanifly | solar | no | no | api | user, workspace, team | API Key (`api_key`) | Account ID (`account_id`) |
| `salesrabbit` | SalesRabbit | solar | no | no | api | user, workspace, team | API Key (`api_key`) | Team ID (`team_id`) |
| `jobnimbus` | JobNimbus | solar | no | no | api | user, workspace, team | API Key (`api_key`) | Account ID (`account_id`) |
| `solarnexus` | SolarNexus | solar | no | no | api | user, workspace, team | API Key (`api_key`) | Account ID (`account_id`) |
| `helioscope` | HelioScope | solar | no | no | api | user, workspace, team | API Key (`api_key`) | Organization ID (`organization_id`) |
| `energy-toolbase` | Energy Toolbase | solar | no | no | api | user, workspace, team | API Key (`api_key`) | Account ID (`account_id`) |
| `eagleview` | EagleView | solar | no | no | api | user, workspace, team | API Key (`api_key`) | Account ID (`account_id`) |
| `goodleap` | GoodLeap | solar | no | no | api | user, workspace, team | API Key (`api_key`), Dealer ID (`dealer_id`) | Environment (`environment`) |
| `sunlight-financial` | Sunlight Financial | solar | no | no | api | user, workspace, team | API Key (`api_key`), Dealer ID (`dealer_id`) | Environment (`environment`) |
| `sungage` | Sungage Financial | solar | no | no | api | user, workspace, team | API Key (`api_key`), Partner ID (`partner_id`) | Environment (`environment`) |
| `sezzle` | Sezzle | cars | yes | no | api, webhook | user, org, workspace, team | Private Key (`private_key`), Environment (`environment`) | Webhook URL (`webhook_url`) |

### Advertising Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `google-ads` | Google Ads | no | no | api, oauth | user, workspace, team | Developer Token (`developer_token`), Client ID (`client_id`), Client Secret (`client_secret`), Refresh Token (`refresh_token`), Customer ID (`customer_id`) | - |
| `meta-ads` | Meta Ads | no | no | api | user, workspace, team | App ID (`app_id`), App Secret (`app_secret`), Access Token (`access_token`), Ad Account ID (`ad_account_id`) | - |
| `tiktok-ads` | TikTok Ads | no | no | api | user, workspace, team | App ID (`app_id`), Secret (`secret`), Access Token (`access_token`), Advertiser ID (`advertiser_id`) | - |
| `linkedin-ads` | LinkedIn Ads | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Access Token (`access_token`), Ad Account ID (`ad_account_id`) | - |
| `microsoft-advertising` | Microsoft Advertising | no | no | api | user, workspace, team | Developer Token (`developer_token`), Client ID (`client_id`), Client Secret (`client_secret`), Refresh Token (`refresh_token`), Customer ID (`customer_id`) | - |
| `amazon-ads` | Amazon Ads | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Refresh Token (`refresh_token`), Profile ID (`profile_id`) | - |
| `pinterest-ads` | Pinterest Ads | no | no | api | user, workspace, team | App ID (`app_id`), App Secret (`app_secret`), Access Token (`access_token`), Ad Account ID (`ad_account_id`) | - |
| `snapchat-ads` | Snapchat Ads | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Refresh Token (`refresh_token`), Ad Account ID (`ad_account_id`) | - |
| `reddit-ads` | Reddit Ads | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Refresh Token (`refresh_token`), Ad Account ID (`ad_account_id`) | - |
| `criteo` | Criteo | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Refresh Token (`refresh_token`), Account ID (`account_id`) | - |

### IDE & Editor Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `vscode` | Visual Studio Code | no | no | api | user, workspace, team | Publisher ID (`publisher_id`), Extension ID (`extension_id`), Marketplace Token (`marketplace_token`) | - |
| `cursor` | Cursor | no | no | api | user, workspace, team | API Key (`api_key`) | Workspace ID (`workspace_id`), Organization ID (`organization_id`) |
| `windsurf` | Windsurf | no | no | api | user, workspace, team | API Key (`api_key`) | Workspace ID (`workspace_id`), Default User ID (`default_user_id`) |
| `jetbrains` | JetBrains IDEs | no | no | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`) | Hub URL (`hub_url`), Plugin ID (`plugin_id`) |
| `visual-studio` | Visual Studio | no | no | api | user, workspace, team | Tenant ID (`tenant_id`), Client ID (`client_id`), Client Secret (`client_secret`) | Organization (`organization`) |
| `zed` | Zed | no | no | api | user, workspace, team | API Key (`api_key`) | Workspace ID (`workspace_id`) |
| `neovim` | Neovim | no | no | api | user, workspace, team | API Key (`api_key`) | Socket Path (`socket_path`) |
| `xcode` | Xcode | no | no | api | user, workspace, team | Team ID (`team_id`), Issuer ID (`issuer_id`), Private Key ID (`private_key_id`), Private Key (`private_key`) | - |
| `android-studio` | Android Studio | no | no | api | user, workspace, team | Project ID (`project_id`), Service Account Email (`service_account_email`), Service Account Key (`service_account_key`) | - |

### CRM Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `salesforce` | Salesforce CRM | no | yes | api, oauth | user, workspace, team | Instance URL (`instance_url`), Client ID (`client_id`), Client Secret (`client_secret`), Refresh Token (`refresh_token`) | API Version (`api_version`) |
| `hubspot` | HubSpot CRM | no | yes | api | user, workspace, team | Portal ID (`portal_id`), Private App Token (`private_app_token`) | Default Owner ID (`default_owner_id`) |
| `zoho-crm` | Zoho CRM | no | no | api, oauth | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Refresh Token (`refresh_token`), Accounts URL (`accounts_url`) | - |
| `dynamics-365` | Microsoft Dynamics 365 | no | no | api | user, workspace, team | Tenant ID (`tenant_id`), Client ID (`client_id`), Client Secret (`client_secret`), Environment URL (`environment_url`) | - |
| `pipedrive` | Pipedrive | no | yes | api | user, workspace, team | API Token (`api_token`), Company Domain (`company_domain`) | Default Owner ID (`default_owner_id`) |
| `gohighlevel` | GoHighLevel | no | yes | api | user, workspace, team | Access Token (`access_token`), Location ID (`location_id`) | API Base URL (`api_base_url`) |

### Messaging Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ably` | Realtime Chat | yes | yes | api | user, org, workspace, team | API Key (`api_key`) | - |
| `mailgun` | Email | yes | yes | api, webhook | user, org, workspace, team | API Key (`api_key`), Domain (`domain`), Webhook Signing Key (`webhook_signing_key`), Inbound Owner User ID (`inbound_owner_user_id`), From Address (`from_address`) | Webhook URL (`webhook_url`) |
| `imessage` | iMessage | yes | yes | api, webhook | user, org, workspace, team | Relay URL (`relay_url`), Webhook Token (`webhook_token`), Inbound Owner User ID (`inbound_owner_user_id`) | - |
| `whatsapp` | WhatsApp | yes | yes | api, webhook | user, org, workspace, team | Inbound Owner User ID (`inbound_owner_user_id`) | Twilio Account SID (`twilio_account_sid`), Twilio Auth Token (`twilio_auth_token`), Twilio WhatsApp From Number (`twilio_from_number`), Meta Access Token (`meta_access_token`), Meta Phone Number ID (`meta_phone_number_id`), Webhook Verify Token (`webhook_verify_token`) |
| `telegram` | Telegram | yes | yes | api, webhook | user, org, workspace, team | Bot Token (`bot_token`), Inbound Owner User ID (`inbound_owner_user_id`) | Default Chat ID (`default_chat_id`), Webhook Secret Token (`webhook_secret_token`), Webhook URL (`webhook_url`) |
| `sendgrid` | SendGrid | no | yes | api, webhook | user, workspace, team | API Key (`api_key`), From Email (`from_email`) | From Name (`from_name`), Event Webhook URL (`webhook_url`) |
| `amazon-ses` | Amazon SES | no | yes | api | user, workspace, team | Access Key ID (`access_key_id`), Secret Access Key (`secret_access_key`), Region (`region`), From Email (`from_email`) | - |
| `postmark` | Postmark | no | yes | api | user, workspace, team | Server Token (`server_token`), From Email (`from_email`) | Message Stream (`message_stream`) |
| `ringcentral` | RingCentral | no | yes | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Server URL (`server_url`), JWT Token (`jwt_token`) | - |

### Team Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `twilio` | Phone | yes | yes | api, webhook | user, org, workspace, team | Account SID (`account_sid`), Auth Token (`auth_token`), Phone Number (`from_number`), Inbound Owner User ID (`inbound_owner_user_id`) | Voice API Key SID (`api_key_sid`), Voice API Key Secret (`api_key_secret`), Voice TwiML App SID (`twiml_app_sid`), SMS Webhook URL (`sms_webhook_url`), Voice Webhook URL (`voice_webhook_url`), Browser Voice Webhook URL (`browser_voice_webhook_url`), Call Status Webhook URL (`call_status_webhook_url`) |
| `bland-ai` | Bland.ai | yes | no | api, webhook | user, org, workspace, team | API Key (`api_key`) | From Number (`from_number`), Default Voice (`default_voice`), Post-call Webhook URL (`webhook_url`) |
| `slack` | Slack | yes | yes | api, oauth, webhook | user, org, workspace, team | Bot User OAuth Token (`bot_user_oauth_token`), Signing Secret (`signing_secret`), Inbound Owner User ID (`inbound_owner_user_id`) | Workspace URL (`workspace_url`), Default Channel ID (`default_channel_id`), Webhook URL (`webhook_url`) |
| `teams` | Teams | yes | yes | api | user, org, workspace, team | Tenant ID (`tenant_id`), Client ID (`client_id`), Client Secret (`client_secret`), Inbound Owner User ID (`inbound_owner_user_id`) | Default Chat ID (`default_chat_id`), Bot Endpoint (`bot_endpoint`) |
| `discord` | Discord | yes | yes | api | user, org, workspace, team | Bot Token (`bot_token`), Application ID (`application_id`), Server (Guild) ID (`guild_id`), Inbound Owner User ID (`inbound_owner_user_id`) | Default Channel ID (`default_channel_id`) |

### Social Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `facebook` | Facebook | no | yes | api, webhook | user, workspace, team | Page ID (`page_id`), Page Access Token (`page_access_token`), App Secret (`app_secret`) | Webhook Callback URL (`webhook_callback_url`) |
| `x` | X | yes | yes | api | user, org, workspace, team | Access Token (`access_token`) | - |
| `instagram` | Instagram | no | yes | api | user, workspace, team | Business Account ID (`business_account_id`), Access Token (`access_token`), App ID (`app_id`) | - |
| `youtube` | YouTube | no | yes | api, oauth | user, workspace, team | Channel ID (`channel_id`), API Key (`api_key`) | OAuth Client ID (`oauth_client_id`) |
| `tiktok` | TikTok | no | yes | api | user, workspace, team | App ID (`app_id`), App Secret (`app_secret`), Access Token (`access_token`) | - |
| `linkedin` | LinkedIn | yes | yes | api | user, org, workspace, team | Company Page ID (`company_page_id`), Access Token (`access_token`) | API Version (`api_version`) |
| `threads` | Threads | no | yes | api | user, workspace, team | User ID (`user_id`), Access Token (`access_token`) | - |
| `snapchat` | Snapchat | no | yes | api | user, workspace, team | Organization ID (`organization_id`), Client ID (`client_id`), Client Secret (`client_secret`) | - |
| `reddit` | Reddit | no | yes | api | user, workspace, team | Client ID (`client_id`), Client Secret (`client_secret`), Redirect URI (`redirect_uri`) | Subreddit (`subreddit`) |

### Analytics Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `google-analytics` | Google Analytics | no | no | api | user, workspace, team | Property ID (`property_id`) | Measurement ID (`measurement_id`), Service Account Email (`service_account_email`), Service Account Key (`service_account_key`) |
| `mixpanel` | Mixpanel | no | no | api | user, workspace, team | Project ID (`project_id`), Service Account Username (`service_account_username`), Service Account Secret (`service_account_secret`) | - |
| `amplitude` | Amplitude | no | no | api | user, workspace, team | API Key (`api_key`), Secret Key (`secret_key`) | - |

### Storage Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `aws-s3` | AWS S3 | no | no | api | user, workspace, team | Access Key ID (`access_key_id`), Secret Access Key (`secret_access_key`), Region (`region`), Bucket Name (`bucket_name`) | - |

### Payment Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `square` | Square | yes | no | api, webhook | user, org, workspace, team | Access Token (`access_token`), Application ID (`application_id`), Location ID (`location_id`), Environment (`environment`) | Webhook Signature Key (`webhook_signature_key`), Webhook URL (`webhook_url`) |
| `stripe` | Stripe | no | no | api, webhook | user, workspace, team | Secret Key (`secret_key`) | Publishable Key (`publishable_key`), Webhook Secret (`webhook_secret`), Account ID (`account_id`) |
| `paypal-braintree` | PayPal Braintree | no | no | api, webhook | user, workspace, team | Merchant ID (`merchant_id`), Public Key (`public_key`), Private Key (`private_key`), Environment (`environment`) | - |
| `adyen` | Adyen | no | no | api, webhook | user, workspace, team | API Key (`api_key`), Merchant Account (`merchant_account`), Environment (`environment`) | Webhook HMAC Key (`webhook_hmac_key`) |
| `authorizenet` | Authorize.net | yes | no | api, webhook | user, org, workspace, team | API Login ID (`api_login_id`), Transaction Key (`transaction_key`), Signature Key (`signature_key`), Environment (`environment`) | Webhook URL (`webhook_url`) |
| `paddle` | Paddle | yes | no | api, webhook | user, org, workspace, team | API Key (`api_key`), Client-side Token (`client_token`), Price ID (`price_id`), Webhook Secret Key (`webhook_secret_key`), Environment (`environment`) | Webhook URL (`webhook_url`) |

### AI Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `openai` | OpenAI | no | no | api | user, workspace, team | API Key (`api_key`) | Organization ID (`organization_id`), Project ID (`project_id`), Default Model (`default_model`) |
| `claude` | Claude | no | no | api | user, workspace, team | API Key (`api_key`) | - |
| `gemini` | Gemini | no | no | api | user, workspace, team | API Key (`api_key`) | - |

### Webhook Integrations

| ID | Name | Backend managed | Manual sync | Methods | Scopes | Required fields | Optional fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `webhook` | Custom Webhook | no | no | api, webhook | user, workspace, team | Target URL (`target_url`) | Signing Secret (`signing_secret`), Auth Header (`auth_header`), Event Filter (`event_filter`) |

## Category Counts

| Category | Label | Count |
| --- | --- | ---: |
| `ecommerce` | Ecommerce Integrations | 1 |
| `support` | Support Integrations | 2 |
| `project` | Project Integrations | 4 |
| `integration` | Integration Platforms | 10 |
| `knowledge` | Knowledge Integrations | 1 |
| `data` | Data Integrations | 1 |
| `banking` | Banking Integrations | 1 |
| `accounting` | Accounting Integrations | 10 |
| `insurance` | Insurance Integrations | 10 |
| `finance` | Finance Integrations | 27 |
| `advertising` | Advertising Integrations | 10 |
| `ide` | IDE & Editor Integrations | 9 |
| `crm` | CRM Integrations | 6 |
| `messaging` | Messaging Integrations | 9 |
| `team` | Team Integrations | 5 |
| `social` | Social Integrations | 9 |
| `analytics` | Analytics Integrations | 3 |
| `storage` | Storage Integrations | 1 |
| `payment` | Payment Integrations | 6 |
| `ai` | AI Integrations | 3 |
| `webhook` | Webhook Integrations | 1 |

## Source Files

- `apps/app-shell-app/src/app/data/profile-integrations.ts`: canonical provider definitions, labels, field definitions, connection methods, and permission scopes.
- `apps/app-shell-app/src/app/components/backend/ProfileIntegrationsWorkspace.tsx`: shared integrations UI used by both pages.
- `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`: Profile page integration section.
- `apps/app-shell-app/src/app/components/backend/TeamPage.tsx`: Team page integration tab.
