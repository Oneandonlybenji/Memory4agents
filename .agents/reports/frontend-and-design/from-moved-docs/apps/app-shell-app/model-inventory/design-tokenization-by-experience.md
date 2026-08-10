# Design Tokenization by Experience

Generated: `2026-06-04T09:57:42.706Z`
Report: apps/app-shell-app/model-inventory/experience-route-map.csv
Rerun: `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens:experience`

## Summary
- Experiences: 10
- Scoped files: 1381
- Scoped files with findings: 0
- Debt files: 0
- Debt findings: 0
- Debt score: 0
- Status: `pass`

## Experience summary
| Experience | Status | Scoped files | Files with findings | Debt files | Debt findings | Debt score |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| app-shell-auth | pass | 7 | 0 | 0 | 0 | 0 |
| app-shell-core | pass | 15 | 0 | 0 | 0 | 0 |
| app-shell-launchpad | pass | 1 | 0 | 0 | 0 | 0 |
| app-shell-onboarding | pass | 1 | 0 | 0 | 0 | 0 |
| chat | pass | 161 | 0 | 0 | 0 | 0 |
| creative | pass | 336 | 0 | 0 | 0 | 0 |
| crm | pass | 103 | 0 | 0 | 0 | 0 |
| finance | pass | 98 | 0 | 0 | 0 | 0 |
| project-management | pass | 135 | 0 | 0 | 0 | 0 |
| sandbox | pass | 524 | 0 | 0 | 0 | 0 |

## Notes
- This is a CSV-scoped merge over the core design tokenization findings.
- Coverage status is based on route-map scopes resolving to scannable source files.
- Use `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens` to refresh base findings before reruns.

## Per-experience detail
### app-shell-auth
- File scopes: `apps/app-shell-app/src/app/components/auth/CreateAccountPage.tsx`, `apps/app-shell-app/src/app/components/auth/SignInPage.tsx`, `apps/app-shell-app/src/app/components/auth/ForgotPasswordPage.tsx`, `apps/app-shell-app/src/app/components/auth/ResetPasswordPage.tsx`, `apps/app-shell-app/src/app/components/auth/VerifyEmailResultPage.tsx`, `apps/app-shell-app/src/app/components/auth/ConfirmEmailPage.tsx`, `apps/app-shell-app/src/app/components/auth/OAuthCallbackPage.tsx`
- Route paths: `/auth/callback`, `/confirm-email`, `/create-account`, `/forgot-password`, `/login`, `/reset-password`, `/sign-in`, `/verify-email`
- Route definition files: `apps/app-shell-app/src/app/components/auth/ConfirmEmailPage.tsx`, `apps/app-shell-app/src/app/components/auth/CreateAccountPage.tsx`, `apps/app-shell-app/src/app/components/auth/ForgotPasswordPage.tsx`, `apps/app-shell-app/src/app/components/auth/OAuthCallbackPage.tsx`, `apps/app-shell-app/src/app/components/auth/ResetPasswordPage.tsx`, `apps/app-shell-app/src/app/components/auth/SignInPage.tsx`, `apps/app-shell-app/src/app/components/auth/VerifyEmailResultPage.tsx`
- No files with matching tokenization findings in this scope.

### app-shell-core
- File scopes: `apps/app-shell-app/src/app/components/CartPage.tsx`, `apps/app-shell-app/src/app/components/checkout`, `apps/app-shell-app/src/app/components/CookiePage.tsx`, `apps/app-shell-app/src/app/components/PricingPage.tsx`, `apps/app-shell-app/src/app/components/PrivacyPage.tsx`, `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`, `apps/app-shell-app/src/app/components/backend/TeamPage.tsx`, `apps/app-shell-app/src/app/components/ToolsPage.tsx`, `apps/app-shell-app/src/app/components/TermsOfServicePage.tsx`, `apps/app-shell-app/src/app/page.tsx`
- Route paths: `/`, `/cart`, `/checkout`, `/checkout/success`, `/cookies`, `/pricing`, `/privacy`, `/profile`, `/team`, `/terms`, `/tools`
- Route definition files: `apps/app-shell-app/src/app/components/CartPage.tsx`, `apps/app-shell-app/src/app/components/CookiePage.tsx`, `apps/app-shell-app/src/app/components/PricingPage.tsx`, `apps/app-shell-app/src/app/components/PrivacyPage.tsx`, `apps/app-shell-app/src/app/components/TermsOfServicePage.tsx`, `apps/app-shell-app/src/app/components/checkout/CheckoutProviderPanel.tsx`, `apps/app-shell-app/src/app/page.tsx`, `apps/app-shell-app/src/app/profile/page.tsx`, `apps/app-shell-app/src/app/team/page.tsx`, `apps/app-shell-app/src/app/tools/page.tsx`
- No files with matching tokenization findings in this scope.

### app-shell-launchpad
- File scopes: `apps/app-shell-app/src/app/launchpad/page.tsx`
- Route paths: `/launchpad`
- Route definition files: `apps/app-shell-app/src/app/launchpad/page.tsx`
- No files with matching tokenization findings in this scope.

### app-shell-onboarding
- File scopes: `apps/app-shell-app/src/app/onboarding/page.tsx`
- Route paths: `/onboarding`
- Route definition files: `apps/app-shell-app/src/app/onboarding/page.tsx`
- No files with matching tokenization findings in this scope.

### chat
- File scopes: `apps/chat-app/src/app`
- Route paths: `/chat`
- Route definition files: `apps/chat-app/src/app/route-contract.ts`
- No files with matching tokenization findings in this scope.

### creative
- File scopes: `apps/creative-app/src/app`
- Route paths: `/creative`, `/creative/airtable-schema`, `/creative/api-access`, `/creative/assets`, `/creative/audiences`, `/creative/audiences/builder`, `/creative/audit-log`, `/creative/billing`, `/creative/brand-themes`, `/creative/campaigns`, `/creative/campaigns/:id`, `/creative/campaigns/new`, `/creative/conversions`, `/creative/creatives`, `/creative/creatives/studio`, `/creative/decks`, `/creative/icons`, `/creative/lead-magnets`, `/creative/media`, `/creative/objects`, `/creative/pixel-setup`, `/creative/reporting`, `/creative/sales`, `/creative/sales/accounts/:accountId`, `/creative/sales/operations`, `/creative/sales/operations/meeting-quality`, `/creative/sales/operations/tag-governance`, `/creative/sales/operations/team-performance`, `/creative/sales/outreach`, `/creative/sales/pipeline`, `/creative/sales/research`, `/creative/sales/research/data-pipeline`, `/creative/sales/research/territory-analytics`, `/creative/sales/resources`, `/creative/settings`, `/creative/swipe-file`, `/creative/team`, `/creative/templates`, `/creative/writers-room`
- Route definition files: `apps/creative-app/src/app/route-registry.ts`
- No files with matching tokenization findings in this scope.

### crm
- File scopes: `apps/crm-app/src/app`
- Route paths: `/crm`, `/crm/accounts`, `/crm/admin/ai-review`, `/crm/admin/analytics`, `/crm/admin/brand-themes`, `/crm/admin/dashboard`, `/crm/admin/notifications`, `/crm/ai-review`, `/crm/automations`, `/crm/calendars`, `/crm/companies`, `/crm/companies/:companyId`, `/crm/contacts`, `/crm/contacts/:contactId`, `/crm/dashboard`, `/crm/decks`, `/crm/decks/:id`, `/crm/decks/analytics`, `/crm/decks/categories`, `/crm/decks/media-kits`, `/crm/decks/new`, `/crm/decks/pitch-decks`, `/crm/decks/property-decks`, `/crm/decks/vsl-templates`, `/crm/decks/webinar-kits`, `/crm/documents`, `/crm/documents/:id`, `/crm/documents/bulk`, `/crm/documents/clause-library`, `/crm/documents/compare`, `/crm/documents/contacts`, `/crm/documents/new`, `/crm/documents/obligations`, `/crm/documents/renewals`, `/crm/documents/templates`, `/crm/enrichment`, `/crm/forms`, `/crm/integrations`, `/crm/lead-magnets`, `/crm/lead-magnets/:id`, `/crm/lead-magnets/analytics`, `/crm/lead-magnets/categories`, `/crm/lead-magnets/checklists`, `/crm/lead-magnets/ebooks`, `/crm/lead-magnets/new`, `/crm/lead-magnets/templates`, `/crm/lead-magnets/toolkits`, `/crm/lead-magnets/webinars`, `/crm/lead-magnets/whitepapers`, `/crm/lists`, `/crm/niches`, `/crm/notifications`, `/crm/offers`, `/crm/offers/:offerId`, `/crm/payment-links`, `/crm/properties`, `/crm/properties/:propertyId`, `/crm/research/companies`, `/crm/research/companies/:id`, `/crm/research/competitors`, `/crm/research/counter-surveillance`, `/crm/research/customers`, `/crm/research/investors`, `/crm/research/market`, `/crm/research/property`, `/crm/research/teams`, `/crm/research/users`, `/crm/research/users/:id`, `/crm/sales-dashboard`, `/crm/scripts`, `/crm/segments`, `/crm/settings`, `/crm/sign/:id`, `/crm/suppression`, `/crm/tags`
- Route definition files: `apps/crm-app/src/app/crm-route-manifest.ts`
- No files with matching tokenization findings in this scope.

### finance
- File scopes: `apps/finance-app/src/app`
- Route paths: `/finance`, `/finance/accounts`, `/finance/cashflow`, `/finance/vendors`
- Route definition files: `apps/finance-app/src/app/routes.ts`
- No files with matching tokenization findings in this scope.

### project-management
- File scopes: `apps/project-management-app/src/app`
- Route paths: `/projects`, `/projects/dashboard/team`, `/projects/manager`, `/projects/manager/data-map`, `/projects/manager/metrics`, `/projects/manager/schema`, `/projects/matrix`, `/projects/merge`, `/projects/operations/agents`, `/projects/operations/conversations`, `/projects/operations/deals`, `/projects/operations/time-log`, `/projects/project-manager`, `/projects/project-manager/data-map`, `/projects/project-manager/metrics`, `/projects/project-manager/schema`, `/projects/project/:projectId`, `/projects/projects-matrix`, `/projects/schedule`, `/projects/tasks`, `/projects/team`, `/projects/team-management`, `/projects/team/dashboard`, `/projects/team/management`, `/projects/team/managers`, `/projects/team/matrix`, `/projects/team/salespeople`, `/projects/workload`, `/projects/workload/projects`, `/projects/workload/team`
- Route definition files: `apps/project-management-app/src/app/routes.ts`
- No files with matching tokenization findings in this scope.

### sandbox
- File scopes: `apps/sandbox/src`
- Route paths: `/`, `/about`, `/account-management/brand`, `/account-management/brand-management`, `/account-management/company`, `/account-management/company-management`, `/account-management/location-management`, `/account-management/locations`, `/account-management/niche-management`, `/account-management/niches`, `/account-management/route-management`, `/account-management/routes`, `/account/onboarding`, `/accounts-payable`, `/accounts-receivable`, `/activity-log`, `/activity/todo`, `/affiliate`, `/agents`, `/agents/availability`, `/agents/commissions`, `/agents/data-map`, `/agents/directory`, `/agents/fields`, `/agents/metrics`, `/agents/performance`, `/agents/quality`, `/agents/schedules`, `/agents/schema`, `/agents/teams`, `/agents/training`, `/airtable`, `/analytics/campaigns`, `/analytics/content`, `/analytics/overview`, `/analytics/roi`, `/api`, `/appointment-matrix`, `/assets/companies`, `/assets/devices`, `/assets/materials`, `/assets/real-estate`, `/assets/tools`, `/assets/vehicles`, `/bank-accounts`, `/benefits`, `/biz-model`, `/blog`, `/blog/:id`, `/blog/article/:id`, `/blog/categories`, `/board/equity`, `/board/investor-updates`, `/board/liabilities`, `/board/meetings`, `/board/shareholders`, `/brand-partnership`, `/browse`, `/campaigns`, `/card-management`, `/careers`, `/careers/:id`, `/careers/application/expectations`, `/changelog`, `/cms`, `/collection/:id`, `/community`, `/companies`, `/companies/:id`, `/compliance`, `/contact`, `/contacts`, `/contacts/:id`, `/contract-builder`, `/contract-preview`, `/contracts`, `/conversation-analytics`, `/conversations`, `/cookies`, `/crm/fields`, `/crm/metrics`, `/crm/schema`, `/currency-commodities`, `/dashboard`, `/dashboard/biz`, `/dashboard/client`, `/dashboard/client-success`, `/dashboard/counter-surveillance`, `/dashboard/device-monitoring`, `/dashboard/finance`, `/dashboard/live-data`, `/dashboard/marketing`, `/dashboard/offers`, `/dashboard/product`, `/dashboard/sales`, `/dashboard/team`, `/deals`, `/deals/:id`, `/deliveries`, `/docs`, `/editor/ads`, `/editor/ai-studio`, `/editor/assets`, `/editor/characters`, `/editor/communication-matrix`, `/editor/knowledge-base`, `/editor/lander`, `/editor/list`, `/editor/post`, `/email-lists`, `/expenses`, `/extra-pages`, `/factories/:id`, `/features`, `/finance`, `/forgot-password`, `/get-started`, `/giant-stat-base`, `/giant-stat-base/data-map`, `/giant-stat-base/metrics`, `/giant-stat-base/schema`, `/help`, `/home`, `/hooks-management`, `/inbox`, `/income`, `/info/overview`, `/integrations`, `/integrations-marketplace`, `/intellectual-property`, `/invoice-customizer`, `/invoices`, `/labor`, `/landing`, `/landing-pages`, `/launchpad`, `/lead-magnet`, `/lead-matrix`, `/ledger`, `/library`, `/litigation`, `/locations/:id`, `/login`, `/logs/comment`, `/logs/conversation`, `/logs/expense`, `/logs/income`, `/logs/posts`, `/management/crm-data-map`, `/manager/ads`, `/manager/utm`, `/managers/:id`, `/marketing-automation`, `/marketing/appearance`, `/marketing/assets`, `/marketing/charts`, `/marketing/custom-tab`, `/marketing/design-system`, `/marketing/direct-mail`, `/marketing/email-manager`, `/marketing/icons`, `/marketing/link-manager`, `/marketing/maps`, `/marketing/objects`, `/marketing/sms-manager`, `/marketing/social-accounts`, `/marketing/writers-room`, `/media`, `/meetings`, `/mentor`, `/metrics`, `/oauth/callback`, `/object-library`, `/offboarding`, `/offers`, `/onboarding`, `/operations/hr/roles`, `/people/meeting-matrix`, `/people/route-matrix`, `/people/task-matrix`, `/people/team-matrix`, `/press`, `/pricing`, `/privacy`, `/product-overview`, `/product/catalog`, `/product/catalog/:id`, `/product/categories`, `/product/data-map`, `/product/fields`, `/product/inventory`, `/product/lending`, `/product/management`, `/product/metrics`, `/product/orders`, `/product/payment-processor`, `/product/pricing`, `/product/reviews`, `/product/schema`, `/product/sku/:id`, `/product/suppliers`, `/product/tools/ads-manager`, `/product/tools/agentic-builder`, `/product/tools/automations-manager`, `/product/tools/lander-manager`, `/product/tools/list-manager`, `/product/tools/post-manager`, `/product/tools/workflow-builder`, `/product/tools/workflow-logs`, `/product/tools/workflows`, `/products/:id`, `/projects`, `/projects-matrix`, `/projects-tasks`, `/projects/schedule`, `/projects/tasks`, `/promotions`, `/properties`, `/properties/:id`, `/recruiting`, `/refunds`, `/regions`, `/regions/:id`, `/research/company`, `/research/competitive`, `/research/contact`, `/research/customer`, `/research/info`, `/research/market`, `/research/overview`, `/research/property`, `/research/region`, `/reset-password`, `/responsive-demo`, `/retail-locations/:id`, `/reviews`, `/sales`, `/sales/accountability`, `/sales/cold-outreach`, `/sales/conversation-matrix`, `/sales/data`, `/sales/deal-matrix`, `/sales/farm`, `/sales/hunt`, `/sales/management`, `/sales/map`, `/sales/meeting-matrix`, `/sales/pipeline`, `/sales/resources`, `/sales/route-matrix`, `/sales/sources`, `/sales/tag-matrix`, `/sales/team-matrix`, `/salespeople/:id`, `/schedule`, `/security`, `/service/:id`, `/settings`, `/settings/permissions`, `/shipments/:id`, `/signup`, `/sitemap`, `/social-posts`, `/statements`, `/stats/locations`, `/stats/overview`, `/status`, `/store/cart`, `/store/checkout`, `/store/collection`, `/store/order-confirmation`, `/store/product/:id`, `/swipe-file`, `/task-log`, `/task-matrix`, `/tasks`, `/team-management`, `/team/deals`, `/team/managers`, `/team/salespeople`, `/tech/api-docs`, `/tech/app-speed`, `/tech/automation-rules`, `/tech/cicd`, `/tech/database-management`, `/tech/datasets`, `/tech/debt`, `/tech/dns-handler`, `/tech/events-manager`, `/tech/ide`, `/tech/integration-manager`, `/tech/master-schema`, `/tech/modals`, `/tech/models`, `/tech/node-manager`, `/tech/page-index`, `/tech/token-management`, `/tech/unlinked-pages`, `/templates/ads`, `/templates/content`, `/templates/landers`, `/templates/library`, `/templates/lists`, `/templates/products`, `/templates/social`, `/terms`, `/time-log`, `/timelog`, `/to-do`, `/tools`, `/tools/agent-builder`, `/tools/ai-studio`, `/tools/camera`, `/tools/characters`, `/tools/creative-builder`, `/tools/crypto-analyzer`, `/tools/dev`, `/tools/housing-analyzer`, `/tools/lead-scoring`, `/tools/macro-recorder`, `/tools/metahuman-studio`, `/tools/screen-recording`, `/tools/short-key`, `/tools/social-accounts`, `/tools/trigger-links`, `/tools/utilities-status`, `/tools/video-editor`, `/tools/voice-assistant`, `/tools/workflow-builder`, `/tools/world-builder`, `/user-info`, `/view-options`, `/view-settings`, `/vsl/:id`, `/waitlist`, `/waitlist/thank-you`, `/warehouses/:id`, `/webinar/:id`, `/word-of-mouth`, `/workload/agents`, `/workload/meetings`, `/workload/projects`, `/workload/team`, `/workspace-home`
- Route definition files: `apps/sandbox/src/app/App.tsx`
- No files with matching tokenization findings in this scope.

