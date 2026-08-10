# Sandbox-to-App Page Index

Date: 2026-07-16

Execution checklist:
[`sandbox-to-app-page-index-2026-07-16.md`](../../../Scrolls/checklists/sandbox-to-app-page-index-2026-07-16.md)

Focused companion report:
[Customer Success, Product, Legal, Tech, and Game Page Index](SUCCESS_PRODUCT_LEGAL_TECH_GAME_PAGE_INDEX_2026-07-16.md)
[Chat, CRM, Projects, Finance, and Creative Page Index](CHAT_CRM_PROJECTS_FINANCE_CREATIVE_PAGE_INDEX_2026-07-16.md)
[Tools Page Ownership Index](TOOLS_PAGE_OWNERSHIP_INDEX_2026-07-16.md)

Source inventory:
- Current route snapshot: `.agents/reports/data-exports/all-apps-tools-sites-route-asset-index-2026-07-15.csv`
- Canonical route contracts and router inventories listed in the per-app table below.

## Purpose and interpretation

This index answers two separate questions:

1. Which page paths currently exist in the merged Sandbox/Tools router?
2. Which page paths currently exist in the native App Shell and app route inventories?

The crosswalk does not claim feature parity. An explicit Sandbox compatibility redirect is an authoritative ownership handoff. An exact path match is structural evidence. Semantic matches are inferred candidates and remain labeled as such. Runtime/browser readiness was not tested by this indexing pass.

## Inventory totals

| Inventory | Count |
| --- | ---: |
| Unique Sandbox logical page paths | 373 |
| Sandbox canonical paths | 204 |
| Sandbox compatibility redirects | 41 |
| Sandbox legacy redirects | 5 |
| Sandbox implementation/inventory-only paths | 123 |
| Native app route rows in this index | 524 |

## Crosswalk totals

| Mapping class | Count | Meaning |
| --- | ---: | --- |
| `ambiguous-exact-path` | 4 | Removing `/sandbox` produces a path owned by more than one indexed surface. |
| `ambiguous-semantic-match` | 91 | Multiple or weaker semantic candidates exist. |
| `authoritative-redirect` | 46 | The Sandbox route contract explicitly hands the path to another route. |
| `exact-native-path` | 82 | Removing `/sandbox` produces one indexed native app path. |
| `likely-semantic-match` | 64 | One strong route-token match exists; this is an inferred candidate. |
| `sandbox-only` | 86 | No explicit, exact, or strong semantic app match was found. |

## Per-app page inventory

| Surface | Canonical | Redirects | Inventory-only | Total indexed rows | Route source |
| --- | ---: | ---: | ---: | ---: | --- |
| App Shell | 36 | 4 | 1 | 41 | [apps/app-shell-app/src/app/route-contract.ts](../../../../apps/app-shell-app/src/app/route-contract.ts) |
| Public front-end | 36 | 0 | 0 | 36 | [apps/app-shell-app/platform/public-ui/src/routes.ts](../../../../apps/app-shell-app/platform/public-ui/src/routes.ts) |
| Chat | 1 | 0 | 0 | 1 | [apps/chat-app/src/app/route-contract.ts](../../../../apps/chat-app/src/app/route-contract.ts) |
| CRM | 46 | 10 | 47 | 103 | [apps/app-shell-app/contracts/crm/src/routes.ts](../../../../apps/app-shell-app/contracts/crm/src/routes.ts) |
| Projects | 55 | 14 | 0 | 69 | [apps/project-management-app/src/app/route-contract.ts](../../../../apps/project-management-app/src/app/route-contract.ts) |
| Customer Success | 8 | 2 | 0 | 10 | [apps/customer-success-app/src/app/route-contract.ts](../../../../apps/customer-success-app/src/app/route-contract.ts) |
| Finance | 21 | 26 | 0 | 47 | [apps/finance-app/src/app/route-contract.ts](../../../../apps/finance-app/src/app/route-contract.ts) |
| Creative | 54 | 47 | 0 | 101 | [apps/creative-app/src/app/route-contract.ts](../../../../apps/creative-app/src/app/route-contract.ts) |
| Product | 43 | 19 | 0 | 62 | [apps/product-app/src/app/route-contract.ts](../../../../apps/product-app/src/app/route-contract.ts) |
| Legal | 7 | 6 | 0 | 13 | [apps/legal-app/src/app/route-contract.ts](../../../../apps/legal-app/src/app/route-contract.ts) |
| Tech | 39 | 1 | 0 | 40 | [apps/tech-app/src/app/route-contract.ts](../../../../apps/tech-app/src/app/route-contract.ts) |
| Game | 1 | 0 | 0 | 1 | [apps/game-app/src/app/[[...path]]/page.next.tsx](../../../../apps/game-app/src/app/[[...path]]/page.next.tsx) |

## Sandbox-to-app crosswalk — all unique Sandbox paths

| Sandbox route | Provenance | Mapping | Native route candidate(s) | Basis |
| --- | --- | --- | --- | --- |
| `/sandbox` | `canonical` | `ambiguous-exact-path` | App Shell: `/` (canonical)<br>Public front-end: `/` (canonical-public)<br>Tech: `/` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /. |
| `/sandbox/about` | `canonical` | `exact-native-path` | Public front-end: `/about` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /about. |
| `/sandbox/account-management/brand` | `canonical` | `ambiguous-semantic-match` | Creative: `/creative/brand-themes` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/account-management/brand-management` | `canonical` | `ambiguous-semantic-match` | Creative: `/creative/brand-themes` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/account-management/company` | `canonical` | `likely-semantic-match` | CRM: `/crm/companies` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/account-management/company-management` | `canonical` | `likely-semantic-match` | CRM: `/crm/companies` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/account-management/location-management` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/account-management/locations` | `canonical` | `ambiguous-semantic-match` | CRM: `/crm/locations/:locationId` (canonical)<br>Product: `/product/retail-locations/:id` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/account-management/niche-management` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/account-management/niches` | `canonical` | `likely-semantic-match` | CRM: `/crm/niches` (implemented-uncontracted) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/account-management/route-management` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/account-management/routes` | `canonical` | `likely-semantic-match` | App Shell: `/tools/routes` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/account/onboarding` | `canonical` | `likely-semantic-match` | App Shell: `/onboarding` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/accounts-payable` | `implemented-uncontracted` | `ambiguous-semantic-match` | Finance: `/finance/accounts` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/accounts-receivable` | `implemented-uncontracted` | `likely-semantic-match` | Finance: `/finance/accounts-receivable` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/activity-log` | `canonical` | `ambiguous-semantic-match` | Finance: `/finance/log` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/activity/todo` | `canonical` | `ambiguous-semantic-match` | Projects: `/projects/tasks` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/affiliate` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/agents` | `canonical` | `ambiguous-semantic-match` | Tech: `/tech/agents/availability` (canonical)<br>Tech: `/tech/agents/commissions` (canonical)<br>Tech: `/tech/agents/directory` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/agents/availability` | `implemented-uncontracted` | `likely-semantic-match` | Tech: `/tech/agents/availability` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/commissions` | `implemented-uncontracted` | `likely-semantic-match` | Tech: `/tech/agents/commissions` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/data-map` | `implemented-uncontracted` | `likely-semantic-match` | Tech: `/tech/agents/data-map` (canonical) | Route-token similarity 0.86; inferred only, not an ownership contract. |
| `/sandbox/agents/directory` | `implemented-uncontracted` | `likely-semantic-match` | Tech: `/tech/agents/directory` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/fields` | `implemented-uncontracted` | `likely-semantic-match` | Tech: `/tech/agents/fields` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/metrics` | `implemented-uncontracted` | `likely-semantic-match` | Tech: `/tech/agents/metrics` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/performance` | `implemented-uncontracted` | `likely-semantic-match` | Tech: `/tech/agents/performance` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/quality` | `implemented-uncontracted` | `likely-semantic-match` | Tech: `/tech/agents/quality` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/schedules` | `implemented-uncontracted` | `likely-semantic-match` | Tech: `/tech/agents/schedules` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/schema` | `implemented-uncontracted` | `likely-semantic-match` | Tech: `/tech/agents/schema` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/teams` | `implemented-uncontracted` | `likely-semantic-match` | Tech: `/tech/agents/teams` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/training` | `implemented-uncontracted` | `likely-semantic-match` | Tech: `/tech/agents/training` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/airtable` | `implemented-uncontracted` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/analytics/campaigns` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/campaigns` (canonical)<br>Creative: `/creative/campaigns/:id` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/analytics/content` | `implemented-uncontracted` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/analytics/overview` | `implemented-uncontracted` | `ambiguous-semantic-match` | CRM: `/crm/admin/analytics` (implemented-uncontracted)<br>CRM: `/crm/decks/analytics` (implemented-uncontracted) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/analytics/roi` | `implemented-uncontracted` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/api` | `canonical` | `exact-native-path` | Public front-end: `/api` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /api. |
| `/sandbox/appointment-matrix` | `canonical` | `ambiguous-semantic-match` | Projects: `/projects/matrix` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/assets/companies` | `implemented-uncontracted` | `ambiguous-semantic-match` | CRM: `/crm/companies` (canonical)<br>Creative: `/creative/assets` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/assets/devices` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/assets` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/assets/materials` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/assets` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/assets/real-estate` | `implemented-uncontracted` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/assets/tools` | `implemented-uncontracted` | `likely-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/assets/vehicles` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/assets` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/bank-accounts` | `implemented-uncontracted` | `ambiguous-semantic-match` | Finance: `/finance/accounts` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/benefits` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/biz-model` | `canonical` | `ambiguous-semantic-match` | App Shell: `/model-manager.js` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/blog` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/blog/:id` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/blog/article/:id` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/blog/categories` | `canonical` | `ambiguous-semantic-match` | Product: `/product/categories` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/board/equity` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/board/investor-updates` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/board/liabilities` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/board/meetings` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/board/shareholders` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/brand-partnership` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/browse` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/campaigns` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/campaigns` (canonical)<br>Creative: `/creative/campaigns/:id` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/card-management` | `implemented-uncontracted` | `likely-semantic-match` | Finance: `/finance/card-management` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/careers` | `canonical` | `exact-native-path` | Public front-end: `/careers` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /careers. |
| `/sandbox/careers/:id` | `canonical` | `likely-semantic-match` | Public front-end: `/careers` (canonical-public) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/careers/application/expectations` | `canonical` | `ambiguous-semantic-match` | Public front-end: `/careers` (canonical-public) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/changelog` | `canonical` | `exact-native-path` | Public front-end: `/changelog` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /changelog. |
| `/sandbox/cms` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/collection` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/collection/:id` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/community` | `canonical` | `exact-native-path` | Public front-end: `/community` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /community. |
| `/sandbox/companies` | `implemented-uncontracted` | `likely-semantic-match` | CRM: `/crm/companies` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/companies/:id` | `implemented-uncontracted` | `likely-semantic-match` | CRM: `/crm/companies` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/compliance` | `compat-redirect` | `authoritative-redirect` | Legal: `/legal/compliance` (canonical) | Sandbox route contract redirects to /legal/compliance. |
| `/sandbox/contact` | `canonical` | `exact-native-path` | Public front-end: `/contact` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /contact. |
| `/sandbox/contacts` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/contacts` (canonical) | Sandbox route contract redirects to /crm/contacts. |
| `/sandbox/contacts/:id` | `implemented-uncontracted` | `likely-semantic-match` | CRM: `/crm/contacts` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/contract-builder` | `compat-redirect` | `authoritative-redirect` | Legal: `/legal/contracts/new` (canonical) | Sandbox route contract redirects to /legal/contracts/new. |
| `/sandbox/contract-preview` | `compat-redirect` | `authoritative-redirect` | Legal: `/legal/contracts/preview` (canonical) | Sandbox route contract redirects to /legal/contracts/preview. |
| `/sandbox/contracts` | `compat-redirect` | `authoritative-redirect` | Legal: `/legal/contracts` (canonical) | Sandbox route contract redirects to /legal/contracts. |
| `/sandbox/conversation-analytics` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/conversations` | `legacy-redirect` | `authoritative-redirect` | sandbox: `/sandbox/conversation-analytics` (canonical) | Sandbox route contract redirects to /sandbox/conversation-analytics. |
| `/sandbox/cookies` | `canonical` | `exact-native-path` | Public front-end: `/cookies` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /cookies. |
| `/sandbox/crm/fields` | `implemented-uncontracted` | `exact-native-path` | CRM: `/crm/fields` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /crm/fields. |
| `/sandbox/crm/metrics` | `implemented-uncontracted` | `exact-native-path` | CRM: `/crm/metrics` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /crm/metrics. |
| `/sandbox/crm/schema` | `implemented-uncontracted` | `exact-native-path` | CRM: `/crm/schema` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /crm/schema. |
| `/sandbox/currency-commodities` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/dashboard` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/dashboard/biz` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/dashboard/client` | `compat-redirect` | `authoritative-redirect` | Customer Success: `/success/portal` (canonical) | Sandbox route contract redirects to /success/portal. |
| `/sandbox/dashboard/client-success` | `compat-redirect` | `authoritative-redirect` | Customer Success: `/success/overview` (canonical) | Sandbox route contract redirects to /success/overview. |
| `/sandbox/dashboard/counter-surveillance` | `canonical` | `likely-semantic-match` | CRM: `/crm/research/counter-surveillance` (implemented-uncontracted) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/dashboard/device-monitoring` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/dashboard/finance` | `compat-redirect` | `authoritative-redirect` | Finance: `/finance` (canonical) | Sandbox route contract redirects to /finance. |
| `/sandbox/dashboard/live-data` | `canonical` | `ambiguous-semantic-match` | Projects: `/projects/data` (canonical)<br>Creative: `/creative/data` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/dashboard/marketing` | `compat-redirect` | `authoritative-redirect` | Creative: `/creative/marketing` (canonical) | Sandbox route contract redirects to /creative/marketing. |
| `/sandbox/dashboard/offers` | `canonical` | `ambiguous-semantic-match` | CRM: `/crm/offers` (canonical)<br>Product: `/product/offers` (canonical)<br>Product: `/product/offers/create` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/dashboard/product` | `canonical` | `exact-native-path` | Product: `/dashboard/product` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /dashboard/product. |
| `/sandbox/dashboard/sales` | `canonical` | `ambiguous-semantic-match` | CRM: `/crm/sales` (canonical)<br>CRM: `/crm/sales-dashboard` (implemented-uncontracted)<br>CRM: `/crm/sales/management` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/dashboard/team` | `compat-redirect` | `authoritative-redirect` | Projects: `/projects/team/dashboard` (canonical) | Sandbox route contract redirects to /projects/team/dashboard. |
| `/sandbox/data-room` | `canonical` | `ambiguous-semantic-match` | Projects: `/projects/data` (canonical)<br>Creative: `/creative/data` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/data-room/data-map` | `canonical` | `ambiguous-semantic-match` | Product: `/product/data-map` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/data-room/metrics` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/data-room/schema` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/deal-information` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/deals` | `canonical` | `ambiguous-semantic-match` | Projects: `/projects/operations/deals` (canonical)<br>Projects: `/projects/team/deals` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/deals/:id` | `canonical` | `ambiguous-semantic-match` | Projects: `/projects/operations/deals` (canonical)<br>Projects: `/projects/team/deals` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/deliveries` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/docs` | `canonical` | `exact-native-path` | Public front-end: `/docs` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /docs. |
| `/sandbox/editor/ads` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/editor/ai-studio` | `implemented-uncontracted` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/editor/assets` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/assets` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/editor/characters` | `implemented-uncontracted` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/editor/communication-matrix` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/editor/knowledge-base` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/editor/lander` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/editor/list` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/editor/post` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/email-lists` | `implemented-uncontracted` | `likely-semantic-match` | Creative: `/creative/email-lists` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/expenses` | `implemented-uncontracted` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/extra-pages` | `implemented-uncontracted` | `likely-semantic-match` | Tech: `/tech/extra-pages` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/factories/:id` | `canonical` | `exact-native-path` | Product: `/factories/:id` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /factories/:id. |
| `/sandbox/features` | `canonical` | `exact-native-path` | Public front-end: `/features` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /features. |
| `/sandbox/finance` | `compat-redirect` | `authoritative-redirect` | Finance: `/finance` (canonical) | Sandbox route contract redirects to /finance. |
| `/sandbox/forgot-password` | `implemented-uncontracted` | `ambiguous-exact-path` | App Shell: `/forgot-password` (canonical)<br>Public front-end: `/forgot-password` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /forgot-password. |
| `/sandbox/get-started` | `implemented-uncontracted` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/giant-stat-base` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/giant-stat-base/data-map` | `canonical` | `ambiguous-semantic-match` | Product: `/product/data-map` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/giant-stat-base/metrics` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/giant-stat-base/schema` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/help` | `canonical` | `exact-native-path` | Public front-end: `/help` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /help. |
| `/sandbox/home` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/hooks-management` | `implemented-uncontracted` | `likely-semantic-match` | Tech: `/tech/hooks-management` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/inbox` | `compat-redirect` | `authoritative-redirect` | Chat: `/chat` (canonical) | Sandbox route contract redirects to /chat. |
| `/sandbox/income` | `implemented-uncontracted` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/info/overview` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/integrations` | `canonical` | `ambiguous-semantic-match` | Public front-end: `/integrations-marketplace` (canonical-public)<br>CRM: `/crm/integrations` (canonical)<br>Projects: `/projects/integrations` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/integrations-marketplace` | `canonical` | `exact-native-path` | Public front-end: `/integrations-marketplace` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /integrations-marketplace. |
| `/sandbox/intellectual-property` | `compat-redirect` | `authoritative-redirect` | Legal: `/legal/intellectual-property` (canonical) | Sandbox route contract redirects to /legal/intellectual-property. |
| `/sandbox/invoice-customizer` | `implemented-uncontracted` | `likely-semantic-match` | Finance: `/finance/invoice-customizer` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/invoices` | `implemented-uncontracted` | `likely-semantic-match` | Finance: `/finance/invoices` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/labor` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/landing` | `canonical` | `ambiguous-semantic-match` | Creative: `/creative/landing-pages` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/landing-pages` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/landing-pages` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/launchpad` | `canonical` | `exact-native-path` | App Shell: `/launchpad` (canonical) | Removing the /sandbox prefix produces the indexed app path /launchpad. |
| `/sandbox/lead-caravan-interactive` | `canonical` | `likely-semantic-match` | Public front-end: `/lead-caravan` (canonical-public) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/lead-caravan-style` | `canonical` | `likely-semantic-match` | Public front-end: `/lead-caravan` (canonical-public) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/lead-magnet` | `canonical` | `ambiguous-semantic-match` | Public front-end: `/lead-caravan` (canonical-public) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/lead-matrix` | `canonical` | `ambiguous-semantic-match` | Public front-end: `/lead-caravan` (canonical-public)<br>Projects: `/projects/matrix` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/ledger` | `implemented-uncontracted` | `ambiguous-semantic-match` | Product: `/product/inventory/ledger` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/library` | `implemented-uncontracted` | `exact-native-path` | Projects: `/library` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /library. |
| `/sandbox/litigation` | `compat-redirect` | `authoritative-redirect` | Legal: `/legal/litigation` (canonical) | Sandbox route contract redirects to /legal/litigation. |
| `/sandbox/location-information` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/locations/:id` | `canonical` | `ambiguous-semantic-match` | CRM: `/crm/locations/:locationId` (canonical)<br>Product: `/product/retail-locations/:id` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/login` | `implemented-uncontracted` | `ambiguous-exact-path` | App Shell: `/login` (canonical)<br>Public front-end: `/login` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /login. |
| `/sandbox/logs/comment` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/logs/conversation` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/logs/expense` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/logs/income` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/logs/posts` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/management/crm-data-map` | `implemented-uncontracted` | `ambiguous-semantic-match` | CRM: `/crm/sales/data` (canonical)<br>CRM: `/crm/sales/map` (canonical)<br>Product: `/product/data-map` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/manager-information` | `canonical` | `likely-semantic-match` | Projects: `/projects/manager` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/manager/ads` | `implemented-uncontracted` | `ambiguous-semantic-match` | Projects: `/projects/manager` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/manager/utm` | `implemented-uncontracted` | `likely-semantic-match` | Creative: `/creative/utm-manager` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/managers/:id` | `canonical` | `ambiguous-semantic-match` | Projects: `/projects/team/managers` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing-automation` | `canonical` | `ambiguous-semantic-match` | CRM: `/crm/automations` (implemented-uncontracted)<br>Projects: `/projects/automation` (canonical)<br>Creative: `/creative/marketing` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/appearance` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/marketing` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/assets` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/assets` (canonical)<br>Creative: `/creative/marketing` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/charts` | `canonical` | `ambiguous-semantic-match` | Creative: `/creative/marketing` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/custom-tab` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/marketing/design-system` | `implemented-uncontracted` | `ambiguous-semantic-match` | App Shell: `/tools/design-system` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/marketing/direct-mail` | `implemented-uncontracted` | `likely-semantic-match` | Creative: `/creative/direct-mail` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/marketing/email-manager` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/email-manager` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/marketing/icons` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/marketing` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/link-manager` | `implemented-uncontracted` | `likely-semantic-match` | Creative: `/creative/link-manager` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/marketing/maps` | `canonical` | `ambiguous-semantic-match` | Creative: `/creative/marketing` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/objects` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/marketing` (canonical)<br>Creative: `/creative/objects` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/sms-manager` | `implemented-uncontracted` | `likely-semantic-match` | Creative: `/creative/sms-manager` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/marketing/social-accounts` | `implemented-uncontracted` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/marketing/writers-room` | `implemented-uncontracted` | `likely-semantic-match` | Creative: `/creative/writers-room` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/media` | `implemented-uncontracted` | `likely-semantic-match` | Creative: `/creative/media` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/meetings` | `canonical` | `ambiguous-semantic-match` | Projects: `/projects/workload/meetings` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/mentor` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/metrics` | `implemented-uncontracted` | `likely-semantic-match` | Product: `/product/metrics` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/oauth/callback` | `implemented-uncontracted` | `ambiguous-semantic-match` | App Shell: `/auth/callback` (canonical)<br>Public front-end: `/auth/callback` (canonical-public) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/object-library` | `implemented-uncontracted` | `exact-native-path` | Projects: `/object-library` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /object-library. |
| `/sandbox/offboarding` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/offers` | `canonical` | `ambiguous-semantic-match` | CRM: `/crm/offers` (canonical)<br>Product: `/product/offers` (canonical)<br>Product: `/product/offers/create` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/onboarding` | `canonical` | `exact-native-path` | App Shell: `/onboarding` (canonical) | Removing the /sandbox prefix produces the indexed app path /onboarding. |
| `/sandbox/operations/hr/roles` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/people/meeting-matrix` | `canonical` | `likely-semantic-match` | CRM: `/crm/people/meeting-matrix` (canonical) | Route-token similarity 0.86; inferred only, not an ownership contract. |
| `/sandbox/people/route-matrix` | `canonical` | `ambiguous-semantic-match` | Projects: `/projects/matrix` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/people/task-matrix` | `canonical` | `ambiguous-semantic-match` | CRM: `/crm/people/meeting-matrix` (canonical) | Route-token similarity 0.57; inferred only, not an ownership contract. |
| `/sandbox/people/team-matrix` | `canonical` | `likely-semantic-match` | Projects: `/projects/team/matrix` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/press` | `canonical` | `exact-native-path` | Public front-end: `/press` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /press. |
| `/sandbox/pricing` | `canonical` | `exact-native-path` | Public front-end: `/pricing` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /pricing. |
| `/sandbox/privacy` | `canonical` | `exact-native-path` | Public front-end: `/privacy` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /privacy. |
| `/sandbox/product-overview` | `canonical` | `exact-native-path` | Product: `/product-overview` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /product-overview. |
| `/sandbox/product/catalog` | `canonical` | `exact-native-path` | Product: `/product/catalog` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/catalog. |
| `/sandbox/product/catalog/:id` | `canonical` | `exact-native-path` | Product: `/product/catalog/:id` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/catalog/:id. |
| `/sandbox/product/categories` | `canonical` | `exact-native-path` | Product: `/product/categories` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/categories. |
| `/sandbox/product/data-map` | `canonical` | `exact-native-path` | Product: `/product/data-map` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/data-map. |
| `/sandbox/product/fields` | `canonical` | `exact-native-path` | Product: `/product/fields` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/fields. |
| `/sandbox/product/inventory` | `canonical` | `exact-native-path` | Product: `/product/inventory` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/inventory. |
| `/sandbox/product/lending` | `canonical` | `exact-native-path` | Product: `/product/lending` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/lending. |
| `/sandbox/product/management` | `canonical` | `exact-native-path` | Product: `/product/management` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/management. |
| `/sandbox/product/metrics` | `canonical` | `exact-native-path` | Product: `/product/metrics` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/metrics. |
| `/sandbox/product/orders` | `canonical` | `exact-native-path` | Product: `/product/orders` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/orders. |
| `/sandbox/product/payment-processor` | `implemented-uncontracted` | `exact-native-path` | Product: `/product/payment-processor` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/payment-processor. |
| `/sandbox/product/pricing` | `canonical` | `exact-native-path` | Product: `/product/pricing` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/pricing. |
| `/sandbox/product/reviews` | `canonical` | `exact-native-path` | Product: `/product/reviews` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/reviews. |
| `/sandbox/product/schema` | `canonical` | `exact-native-path` | Product: `/product/schema` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/schema. |
| `/sandbox/product/sku/:id` | `canonical` | `exact-native-path` | Product: `/product/sku/:id` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/sku/:id. |
| `/sandbox/product/suppliers` | `canonical` | `exact-native-path` | Product: `/product/suppliers` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/suppliers. |
| `/sandbox/product/tools/ads-manager` | `canonical` | `exact-native-path` | Product: `/product/tools/ads-manager` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/ads-manager. |
| `/sandbox/product/tools/agentic-builder` | `canonical` | `exact-native-path` | Product: `/product/tools/agentic-builder` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/agentic-builder. |
| `/sandbox/product/tools/automations-manager` | `canonical` | `exact-native-path` | Product: `/product/tools/automations-manager` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/automations-manager. |
| `/sandbox/product/tools/lander-manager` | `canonical` | `exact-native-path` | Product: `/product/tools/lander-manager` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/lander-manager. |
| `/sandbox/product/tools/list-manager` | `canonical` | `exact-native-path` | Product: `/product/tools/list-manager` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/list-manager. |
| `/sandbox/product/tools/post-manager` | `canonical` | `exact-native-path` | Product: `/product/tools/post-manager` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/post-manager. |
| `/sandbox/product/tools/workflow-builder` | `canonical` | `exact-native-path` | Product: `/product/tools/workflow-builder` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/workflow-builder. |
| `/sandbox/product/tools/workflow-logs` | `canonical` | `exact-native-path` | Product: `/product/tools/workflow-logs` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/workflow-logs. |
| `/sandbox/product/tools/workflows` | `canonical` | `exact-native-path` | Product: `/product/tools/workflows` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/workflows. |
| `/sandbox/products-page` | `canonical` | `ambiguous-semantic-match` | Product: `/product` (canonical)<br>Product: `/product/management` (canonical)<br>Product: `/product/overview` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/products/:id` | `canonical` | `ambiguous-semantic-match` | Product: `/product` (canonical)<br>Product: `/product/management` (canonical)<br>Product: `/product/overview` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/profile` | `canonical` | `exact-native-path` | App Shell: `/profile` (canonical) | Removing the /sandbox prefix produces the indexed app path /profile. |
| `/sandbox/projects` | `compat-redirect` | `authoritative-redirect` | Projects: `/projects` (canonical) | Sandbox route contract redirects to /projects. |
| `/sandbox/projects-matrix` | `implemented-uncontracted` | `likely-semantic-match` | Projects: `/projects/matrix` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/projects-tasks` | `implemented-uncontracted` | `likely-semantic-match` | Projects: `/projects/tasks` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/projects/schedule` | `implemented-uncontracted` | `exact-native-path` | Projects: `/projects/schedule` (canonical) | Removing the /sandbox prefix produces the indexed app path /projects/schedule. |
| `/sandbox/projects/tasks` | `implemented-uncontracted` | `exact-native-path` | Projects: `/projects/tasks` (canonical) | Removing the /sandbox prefix produces the indexed app path /projects/tasks. |
| `/sandbox/promotions` | `implemented-uncontracted` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/properties` | `implemented-uncontracted` | `likely-semantic-match` | CRM: `/crm/properties` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/properties/:id` | `implemented-uncontracted` | `likely-semantic-match` | CRM: `/crm/properties` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/recruiting` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/refunds` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/regions` | `implemented-uncontracted` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/regions/:id` | `implemented-uncontracted` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/research/company` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/research/competitive` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/research/contact` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/research/customer` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/research/info` | `canonical` | `likely-semantic-match` | CRM: `/crm/research/overview` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/research/market` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/research/overview` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/research/property` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/research/region` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/reset-password` | `implemented-uncontracted` | `ambiguous-exact-path` | App Shell: `/reset-password` (canonical)<br>Public front-end: `/reset-password` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /reset-password. |
| `/sandbox/responsive-demo` | `implemented-uncontracted` | `likely-semantic-match` | Tech: `/tech/responsive-demo` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/retail-locations/:id` | `canonical` | `exact-native-path` | Product: `/retail-locations/:id` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /retail-locations/:id. |
| `/sandbox/reviews` | `canonical` | `exact-native-path` | Product: `/reviews` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /reviews. |
| `/sandbox/sales` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/sales` (canonical) | Sandbox route contract redirects to /crm/sales. |
| `/sandbox/sales/accountability` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/sales/accountability` (canonical) | Sandbox route contract redirects to /crm/sales/accountability. |
| `/sandbox/sales/cold-outreach` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/sales/cold-outreach` (canonical) | Sandbox route contract redirects to /crm/sales/cold-outreach. |
| `/sandbox/sales/conversation-matrix` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/sales` (canonical) | Sandbox route contract redirects to /crm/sales. |
| `/sandbox/sales/data` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/sales/data` (canonical) | Sandbox route contract redirects to /crm/sales/data. |
| `/sandbox/sales/deal-matrix` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/sales` (canonical) | Sandbox route contract redirects to /crm/sales. |
| `/sandbox/sales/farm` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/sales/cold-outreach` (canonical) | Sandbox route contract redirects to /crm/sales/cold-outreach. |
| `/sandbox/sales/hunt` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/sales/cold-outreach` (canonical) | Sandbox route contract redirects to /crm/sales/cold-outreach. |
| `/sandbox/sales/management` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/sales/management` (canonical) | Sandbox route contract redirects to /crm/sales/management. |
| `/sandbox/sales/map` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/sales/map` (canonical) | Sandbox route contract redirects to /crm/sales/map. |
| `/sandbox/sales/meeting-matrix` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/people/meeting-matrix` (canonical) | Sandbox route contract redirects to /crm/people/meeting-matrix. |
| `/sandbox/sales/pipeline` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/sales/pipeline` (canonical) | Sandbox route contract redirects to /crm/sales/pipeline. |
| `/sandbox/sales/resources` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/sales/resources` (canonical) | Sandbox route contract redirects to /crm/sales/resources. |
| `/sandbox/sales/route-matrix` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/sales` (canonical) | Sandbox route contract redirects to /crm/sales. |
| `/sandbox/sales/sources` | `canonical` | `ambiguous-semantic-match` | CRM: `/crm/sales` (canonical)<br>CRM: `/crm/sales-dashboard` (implemented-uncontracted)<br>CRM: `/crm/sales/management` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/sales/tag-matrix` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/sales/tag-matrix` (canonical) | Sandbox route contract redirects to /crm/sales/tag-matrix. |
| `/sandbox/sales/team-matrix` | `compat-redirect` | `authoritative-redirect` | CRM: `/crm/sales/accountability` (canonical) | Sandbox route contract redirects to /crm/sales/accountability. |
| `/sandbox/salespeople/:id` | `canonical` | `ambiguous-semantic-match` | Projects: `/projects/team/salespeople` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/salesperson-information` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/schedule` | `implemented-uncontracted` | `likely-semantic-match` | Projects: `/projects/schedule` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/security` | `canonical` | `exact-native-path` | Public front-end: `/security` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /security. |
| `/sandbox/service` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/service/:id` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/settings` | `canonical` | `likely-semantic-match` | CRM: `/crm/settings` (implemented-uncontracted) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/settings/permissions` | `canonical` | `ambiguous-semantic-match` | CRM: `/crm/settings` (implemented-uncontracted) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/shipments/:id` | `canonical` | `exact-native-path` | Product: `/shipments/:id` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /shipments/:id. |
| `/sandbox/signup` | `implemented-uncontracted` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/sitemap` | `legacy-redirect` | `authoritative-redirect` | sandbox: `/sandbox` (canonical) | Sandbox route contract redirects to /sandbox. |
| `/sandbox/social-posts` | `implemented-uncontracted` | `likely-semantic-match` | Creative: `/creative/social-posts` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/statements` | `implemented-uncontracted` | `likely-semantic-match` | Finance: `/finance/statements` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/stats/locations` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/stats/overview` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/status` | `canonical` | `exact-native-path` | Public front-end: `/status` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /status. |
| `/sandbox/store/cart` | `canonical` | `likely-semantic-match` | Public front-end: `/cart` (canonical-public) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/store/checkout` | `canonical` | `likely-semantic-match` | Public front-end: `/checkout` (canonical-public) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/store/collection` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/store/order-confirmation` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/store/product/:id` | `canonical` | `ambiguous-semantic-match` | Product: `/product` (canonical)<br>Product: `/product/management` (canonical)<br>Product: `/product/overview` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/swipe-file` | `implemented-uncontracted` | `likely-semantic-match` | Creative: `/creative/swipe-file` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/task-log` | `implemented-uncontracted` | `exact-native-path` | Projects: `/task-log` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /task-log. |
| `/sandbox/task-matrix` | `canonical` | `ambiguous-semantic-match` | Projects: `/projects/matrix` (canonical)<br>Projects: `/projects/tasks` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tasks` | `compat-redirect` | `authoritative-redirect` | Projects: `/projects/tasks` (canonical) | Sandbox route contract redirects to /projects/tasks. |
| `/sandbox/team-management` | `implemented-uncontracted` | `likely-semantic-match` | App Shell: `/team` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/team/deals` | `implemented-uncontracted` | `ambiguous-semantic-match` | Projects: `/projects/team/deals` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/team/managers` | `implemented-uncontracted` | `ambiguous-semantic-match` | Projects: `/projects/team/managers` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/team/salespeople` | `implemented-uncontracted` | `ambiguous-semantic-match` | Projects: `/projects/team/salespeople` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/tech` | `compat-redirect` | `authoritative-redirect` | Tech: `/tech` (canonical) | Sandbox route contract redirects to /tech. |
| `/sandbox/tech/api-docs` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/api-docs` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/api-docs. |
| `/sandbox/tech/app-speed` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/app-speed` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/app-speed. |
| `/sandbox/tech/automation-rules` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/automation-rules` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/automation-rules. |
| `/sandbox/tech/cicd` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/cicd` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/cicd. |
| `/sandbox/tech/database-management` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/database-management` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/database-management. |
| `/sandbox/tech/datasets` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/datasets` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/datasets. |
| `/sandbox/tech/debt` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/debt` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/debt. |
| `/sandbox/tech/dns-handler` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/dns-handler` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/dns-handler. |
| `/sandbox/tech/events-manager` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/events-manager` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/events-manager. |
| `/sandbox/tech/ide` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/ide` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/ide. |
| `/sandbox/tech/integration-manager` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/integration-manager` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/integration-manager. |
| `/sandbox/tech/master-schema` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/master-schema` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/master-schema. |
| `/sandbox/tech/modals` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/modals` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/modals. |
| `/sandbox/tech/models` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/models` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/models. |
| `/sandbox/tech/node-manager` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/node-manager` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/node-manager. |
| `/sandbox/tech/page-index` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/page-index` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/page-index. |
| `/sandbox/tech/token-management` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/token-management` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/token-management. |
| `/sandbox/tech/unlinked-pages` | `implemented-uncontracted` | `exact-native-path` | Tech: `/tech/unlinked-pages` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/unlinked-pages. |
| `/sandbox/templates/ads` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/templates` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/templates/content` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/templates` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/templates/landers` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/templates` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/templates/library` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/templates` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/templates/lists` | `implemented-uncontracted` | `ambiguous-semantic-match` | CRM: `/crm/lists` (canonical)<br>Creative: `/creative/templates` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/templates/products` | `implemented-uncontracted` | `ambiguous-semantic-match` | Product: `/product` (canonical)<br>Product: `/product/management` (canonical)<br>Product: `/product/overview` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/templates/social` | `implemented-uncontracted` | `ambiguous-semantic-match` | Creative: `/creative/templates` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/terms` | `canonical` | `exact-native-path` | Public front-end: `/terms` (canonical-public) | Removing the /sandbox prefix produces the indexed app path /terms. |
| `/sandbox/time-log` | `legacy-redirect` | `authoritative-redirect` | sandbox: `/sandbox/timelog` (canonical) | Sandbox route contract redirects to /sandbox/timelog. |
| `/sandbox/timelog` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/to-do` | `legacy-redirect` | `authoritative-redirect` | sandbox: `/sandbox/activity/todo` (canonical) | Sandbox route contract redirects to /sandbox/activity/todo. |
| `/sandbox/tools` | `implemented-uncontracted` | `exact-native-path` | App Shell: `/tools` (canonical) | Removing the /sandbox prefix produces the indexed app path /tools. |
| `/sandbox/tools/agent-builder` | `canonical` | `likely-semantic-match` | App Shell: `/tools/workflow-builder` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/tools/ai-studio` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/airtable-crm-sync` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools/data-operations/airtable` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/airtable-intake` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools/data-operations/airtable` (canonical) | Route-token similarity 0.57; inferred only, not an ownership contract. |
| `/sandbox/tools/auto-meet` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/camera` | `canonical` | `likely-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/tools/characters` | `canonical` | `likely-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/tools/creative-builder` | `implemented-uncontracted` | `ambiguous-semantic-match` | App Shell: `/tools/workflow-builder` (canonical)<br>Creative: `/creative/audiences/builder` (canonical)<br>Creative: `/creative/studios/creative-builder` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/tools/crypto-analyzer` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/currency-commodities-desk` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/tools/dev` | `canonical` | `likely-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/tools/event-management` | `canonical` | `likely-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/tools/hiring-signal-monitor` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/tools/housing-analyzer` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/lead-scoring` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/macro-recorder` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/metahuman-studio` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/micro-app-template` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/tools/prototype-library` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/responsive-qa-lab` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/tools/screen-recording` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/short-key` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/social-accounts` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/space-man` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/tokeneyesyou-com` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/trigger-links` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/ubuntu-server-access` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/tools/utilities-status` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical)<br>Public front-end: `/status` (canonical-public) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/video-editor` | `implemented-uncontracted` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/voice-assistant` | `canonical` | `ambiguous-semantic-match` | App Shell: `/tools` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/workflow-builder` | `canonical` | `exact-native-path` | App Shell: `/tools/workflow-builder` (canonical) | Removing the /sandbox prefix produces the indexed app path /tools/workflow-builder. |
| `/sandbox/tools/world-builder` | `canonical` | `likely-semantic-match` | App Shell: `/tools/workflow-builder` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/user-info` | `legacy-redirect` | `authoritative-redirect` | sandbox: `/sandbox/profile` (canonical) | Sandbox route contract redirects to /sandbox/profile. |
| `/sandbox/view-options` | `implemented-uncontracted` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/view-settings` | `canonical` | `ambiguous-semantic-match` | CRM: `/crm/settings` (implemented-uncontracted) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/vsl` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/vsl/:id` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/waitlist` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/waitlist/thank-you` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/warehouses/:id` | `canonical` | `exact-native-path` | Product: `/warehouses/:id` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /warehouses/:id. |
| `/sandbox/webinar` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/webinar/:id` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/word-of-mouth` | `canonical` | `sandbox-only` | — | No explicit redirect, exact native path, or strong route-token match was found. |
| `/sandbox/workload/agents` | `implemented-uncontracted` | `exact-native-path` | Projects: `/workload/agents` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /workload/agents. |
| `/sandbox/workload/meetings` | `implemented-uncontracted` | `exact-native-path` | Projects: `/workload/meetings` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /workload/meetings. |
| `/sandbox/workload/projects` | `implemented-uncontracted` | `likely-semantic-match` | Projects: `/projects/workload` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/workload/team` | `implemented-uncontracted` | `ambiguous-semantic-match` | Projects: `/projects/team` (canonical)<br>Projects: `/projects/team/dashboard` (canonical)<br>Projects: `/projects/team/management` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/workspace-home` | `canonical` | `likely-semantic-match` | App Shell: `/workspace` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |

## Native app routes — complete compact listing

<details><summary>App Shell — 41 indexed route rows</summary>

```text
canonical                    /
canonical                    /:locale/i18n-example
canonical                    /auth/callback
canonical                    /components/controller/docs/standalone/app
canonical                    /confirm-email
canonical                    /create-account
canonical                    /dashboards
canonical                    /forgot-password
compat-redirect              /front-end
compat-redirect              /front-end/imports
compat-redirect              /front-end/previews/:id
compat-redirect              /front-end/templates
canonical                    /launchpad
canonical                    /login
canonical                    /model-manager.js
canonical                    /onboarding
canonical                    /profile
canonical                    /reset-password
canonical                    /sandbox/:path*
implemented-uncontracted     /sandbox/*path
canonical                    /sign-in
canonical                    /team
canonical                    /team/dns
canonical                    /tools
canonical                    /tools/data-operations/airtable
canonical                    /tools/design-system
canonical                    /tools/driver-license-renewal
canonical                    /tools/front-end
canonical                    /tools/front-end/imports
canonical                    /tools/front-end/previews/:id
canonical                    /tools/front-end/templates
canonical                    /tools/media-organizer
canonical                    /tools/model-manager
canonical                    /tools/routes
canonical                    /tools/tool-workbench
canonical                    /tools/workflow-builder
canonical                    /verify-email
canonical                    /workspace
canonical                    /workspace/:appId
canonical                    /workspace/admin/logs
canonical                    /workspace/admin/view-as
```

</details>

<details><summary>Public front-end — 36 indexed route rows</summary>

```text
canonical-public             /
canonical-public             /about
canonical-public             /api
canonical-public             /auth/callback
canonical-public             /careers
canonical-public             /cart
canonical-public             /changelog
canonical-public             /checkout
canonical-public             /checkout/success
canonical-public             /community
canonical-public             /confirm-email
canonical-public             /contact
canonical-public             /cookies
canonical-public             /create-account
canonical-public             /custom-hostname
canonical-public             /docs
canonical-public             /features
canonical-public             /forgot-password
canonical-public             /help
canonical-public             /hvac
canonical-public             /integrations-marketplace
canonical-public             /lead-caravan
canonical-public             /login
canonical-public             /press
canonical-public             /pricing
canonical-public             /privacy
canonical-public             /reset-password
canonical-public             /roofing
canonical-public             /security
canonical-public             /shopify/editions/winter2026
canonical-public             /sign-in
canonical-public             /site-preview/:shareToken
canonical-public             /solar
canonical-public             /status
canonical-public             /terms
canonical-public             /verify-email
```

</details>

<details><summary>Chat — 1 indexed route rows</summary>

```text
canonical                    /chat
```

</details>

<details><summary>CRM — 103 indexed route rows</summary>

```text
canonical                    /crm
canonical                    /crm/*
canonical                    /crm/accounts
implemented-uncontracted     /crm/admin/ai-review
implemented-uncontracted     /crm/admin/analytics
implemented-uncontracted     /crm/admin/brand-themes
implemented-uncontracted     /crm/admin/dashboard
implemented-uncontracted     /crm/admin/notifications
implemented-uncontracted     /crm/ai-review
implemented-uncontracted     /crm/automations
canonical                    /crm/calendars
canonical                    /crm/companies
canonical                    /crm/companies/:companyId
canonical                    /crm/contacts
canonical                    /crm/contacts/:contactId
canonical                    /crm/dashboard
compat-redirect              /crm/data-map
implemented-uncontracted     /crm/decks
implemented-uncontracted     /crm/decks/:id
implemented-uncontracted     /crm/decks/analytics
implemented-uncontracted     /crm/decks/categories
implemented-uncontracted     /crm/decks/media-kits
implemented-uncontracted     /crm/decks/new
implemented-uncontracted     /crm/decks/pitch-decks
implemented-uncontracted     /crm/decks/property-decks
implemented-uncontracted     /crm/decks/vsl-templates
implemented-uncontracted     /crm/decks/webinar-kits
canonical                    /crm/documents
canonical                    /crm/documents/:id
implemented-uncontracted     /crm/documents/bulk
canonical                    /crm/documents/clause-library
canonical                    /crm/documents/compare
canonical                    /crm/documents/contacts
canonical                    /crm/documents/new
canonical                    /crm/documents/obligations
canonical                    /crm/documents/renewals
canonical                    /crm/documents/templates
implemented-uncontracted     /crm/enrichment
compat-redirect              /crm/fields
implemented-uncontracted     /crm/forms
canonical                    /crm/integrations
canonical                    /crm/invoices
canonical                    /crm/invoices/:invoiceId
implemented-uncontracted     /crm/lead-magnets
implemented-uncontracted     /crm/lead-magnets/:id
implemented-uncontracted     /crm/lead-magnets/analytics
implemented-uncontracted     /crm/lead-magnets/categories
implemented-uncontracted     /crm/lead-magnets/checklists
implemented-uncontracted     /crm/lead-magnets/ebooks
implemented-uncontracted     /crm/lead-magnets/new
implemented-uncontracted     /crm/lead-magnets/templates
implemented-uncontracted     /crm/lead-magnets/toolkits
implemented-uncontracted     /crm/lead-magnets/webinars
implemented-uncontracted     /crm/lead-magnets/whitepapers
compat-redirect              /crm/legal/compliance
compat-redirect              /crm/legal/contracts
compat-redirect              /crm/legal/contracts/new
compat-redirect              /crm/legal/contracts/preview
compat-redirect              /crm/legal/intellectual-property
compat-redirect              /crm/legal/litigation
canonical                    /crm/lists
canonical                    /crm/locations/:locationId
compat-redirect              /crm/metrics
implemented-uncontracted     /crm/niches
canonical                    /crm/notifications
canonical                    /crm/offers
canonical                    /crm/offers/:offerId
canonical                    /crm/payment-links
canonical                    /crm/people/meeting-matrix
canonical                    /crm/properties
canonical                    /crm/properties/:propertyId
implemented-uncontracted     /crm/research/companies
implemented-uncontracted     /crm/research/companies/:id
implemented-uncontracted     /crm/research/competitors
implemented-uncontracted     /crm/research/counter-surveillance
implemented-uncontracted     /crm/research/customers
implemented-uncontracted     /crm/research/investors
implemented-uncontracted     /crm/research/market
canonical                    /crm/research/overview
implemented-uncontracted     /crm/research/property
implemented-uncontracted     /crm/research/teams
implemented-uncontracted     /crm/research/users
implemented-uncontracted     /crm/research/users/:id
canonical                    /crm/sales
implemented-uncontracted     /crm/sales-dashboard
canonical                    /crm/sales/accountability
canonical                    /crm/sales/cold-outreach
canonical                    /crm/sales/contacts
canonical                    /crm/sales/data
canonical                    /crm/sales/management
canonical                    /crm/sales/map
canonical                    /crm/sales/pipeline
canonical                    /crm/sales/resources
canonical                    /crm/sales/sending-domains
canonical                    /crm/sales/tag-matrix
compat-redirect              /crm/schema
implemented-uncontracted     /crm/scripts
canonical                    /crm/segments
implemented-uncontracted     /crm/settings
canonical                    /crm/sign/:id
implemented-uncontracted     /crm/sign/session/:token
canonical                    /crm/suppression
canonical                    /crm/tags
```

</details>

<details><summary>Projects — 69 indexed route rows</summary>

```text
legacy-redirect              /library
legacy-redirect              /object-library
canonical                    /projects
canonical                    /projects/admin/design-system
canonical                    /projects/approvals
canonical                    /projects/automation
canonical                    /projects/automation/builder
canonical                    /projects/automation/builder/:workflowId
canonical                    /projects/automation/builder/:workflowId/runs/:runId
canonical                    /projects/automation/builder/:workflowId/versions/:versionId
legacy-redirect              /projects/dashboard/team
canonical                    /projects/data
canonical                    /projects/docs
canonical                    /projects/email-in
canonical                    /projects/github
canonical                    /projects/goals
canonical                    /projects/hiring/applications
canonical                    /projects/intake
canonical                    /projects/integrations
canonical                    /projects/manager
canonical                    /projects/manager/data-map
canonical                    /projects/manager/library
canonical                    /projects/manager/metrics
canonical                    /projects/manager/object-library
canonical                    /projects/manager/schema
canonical                    /projects/manager/task-log
canonical                    /projects/matrix
canonical                    /projects/merge
canonical                    /projects/mind-maps
canonical                    /projects/operations/agents
canonical                    /projects/operations/conversations
canonical                    /projects/operations/deals
canonical                    /projects/operations/time-log
canonical                    /projects/portfolios
legacy-redirect              /projects/project-manager
legacy-redirect              /projects/project-manager/data-map
legacy-redirect              /projects/project-manager/metrics
legacy-redirect              /projects/project-manager/schema
canonical                    /projects/project/:projectId
legacy-redirect              /projects/projects-matrix
canonical                    /projects/reports/client-report
canonical                    /projects/reports/client-review
canonical                    /projects/reports/eod
canonical                    /projects/reports/monthly
canonical                    /projects/reports/team-updates
canonical                    /projects/reports/weekly
canonical                    /projects/schedule
canonical                    /projects/scrolls
canonical                    /projects/slas
canonical                    /projects/swarms
canonical                    /projects/tasks
canonical                    /projects/team
legacy-redirect              /projects/team-management
canonical                    /projects/team/dashboard
canonical                    /projects/team/deals
canonical                    /projects/team/management
canonical                    /projects/team/managers
canonical                    /projects/team/matrix
canonical                    /projects/team/salespeople
canonical                    /projects/triage
canonical                    /projects/whiteboards
canonical                    /projects/workload
canonical                    /projects/workload/agents
canonical                    /projects/workload/meetings
legacy-redirect              /projects/workload/projects
legacy-redirect              /projects/workload/team
legacy-redirect              /task-log
legacy-redirect              /workload/agents
legacy-redirect              /workload/meetings
```

</details>

<details><summary>Customer Success — 10 indexed route rows</summary>

```text
canonical                    /success
canonical                    /success/accounts
canonical                    /success/accounts/:accountId
compat-redirect              /success/client
compat-redirect              /success/client-portal
canonical                    /success/escalations
canonical                    /success/onboarding
canonical                    /success/overview
canonical                    /success/portal
canonical                    /success/renewals
```

</details>

<details><summary>Finance — 47 indexed route rows</summary>

```text
canonical                    /finance
legacy-redirect              /finance/account-health
canonical                    /finance/accounting
canonical                    /finance/accounting/adjustments
canonical                    /finance/accounting/close
canonical                    /finance/accounting/intercompany
canonical                    /finance/accounting/reconciliation
canonical                    /finance/accounts
legacy-redirect              /finance/accounts-payable
canonical                    /finance/accounts-receivable
canonical                    /finance/approvals
legacy-redirect              /finance/bank-accounts
compat-redirect              /finance/board/equity
compat-redirect              /finance/board/investor-updates
compat-redirect              /finance/board/liabilities
compat-redirect              /finance/board/meetings
compat-redirect              /finance/board/shareholders
canonical                    /finance/card-management
canonical                    /finance/cashflow
legacy-redirect              /finance/expenses
legacy-redirect              /finance/income
canonical                    /finance/invoice-customizer
canonical                    /finance/invoices
legacy-redirect              /finance/ledger
legacy-redirect              /finance/live-approvals
legacy-redirect              /finance/live-cashflow
legacy-redirect              /finance/live-dashboard
legacy-redirect              /finance/live-log
legacy-redirect              /finance/live-reports
canonical                    /finance/log
legacy-redirect              /finance/logs/expense
legacy-redirect              /finance/logs/income
compat-redirect              /finance/memory
canonical                    /finance/merchants
legacy-redirect              /finance/operations-dashboard
legacy-redirect              /finance/overview
legacy-redirect              /finance/payment-processor
canonical                    /finance/planning/budgets
canonical                    /finance/planning/forecast
canonical                    /finance/reports
compat-redirect              /finance/site-payment-providers
canonical                    /finance/statements
canonical                    /finance/taxes
compat-redirect              /finance/tools/crypto-analyzer
compat-redirect              /finance/tools/currency-commodities
compat-redirect              /finance/tools/housing-analyzer
canonical                    /finance/vendors
```

</details>

<details><summary>Creative — 101 indexed route rows</summary>

```text
canonical                    /creative
canonical                    /creative/affiliates
compat-redirect              /creative/airtable-data
compat-redirect              /creative/analytics/campaigns
compat-redirect              /creative/analytics/content
compat-redirect              /creative/analytics/overview
compat-redirect              /creative/analytics/roi
compat-redirect              /creative/api-access
canonical                    /creative/assets
canonical                    /creative/audiences
canonical                    /creative/audiences/builder
canonical                    /creative/audit-log
compat-redirect              /creative/billing
canonical                    /creative/brand-themes
canonical                    /creative/campaigns
canonical                    /creative/campaigns/:id
canonical                    /creative/campaigns/new
compat-redirect              /creative/charts
compat-redirect              /creative/cms
compat-redirect              /creative/color-lab
compat-redirect              /creative/color-pickers
canonical                    /creative/community
canonical                    /creative/conversions
canonical                    /creative/copy-lab
canonical                    /creative/creatives
canonical                    /creative/creatives/studio
compat-redirect              /creative/custom-visuals
canonical                    /creative/data
canonical                    /creative/decks
compat-redirect              /creative/design-system
canonical                    /creative/direct-mail
canonical                    /creative/email-lists
canonical                    /creative/email-manager
canonical                    /creative/email-manager/builder
canonical                    /creative/graphics-lab
canonical                    /creative/headline-lab
compat-redirect              /creative/icons
canonical                    /creative/landing-pages
canonical                    /creative/landing-pages/builder
compat-redirect              /creative/landing-pages/visitor-url-fingerprint-lab
canonical                    /creative/lead-caravan-content
canonical                    /creative/lead-magnets
canonical                    /creative/link-manager
canonical                    /creative/live-streaming
compat-redirect              /creative/maps
canonical                    /creative/marketing
canonical                    /creative/marketing-content
canonical                    /creative/marketing-content/affiliates
canonical                    /creative/marketing-content/creators
canonical                    /creative/marketing-content/influencers
canonical                    /creative/marketing-content/settings
canonical                    /creative/marketing-content/workflows
canonical                    /creative/media
canonical                    /creative/memory
compat-redirect              /creative/metrics
compat-redirect              /creative/motion-lab
canonical                    /creative/objects
canonical                    /creative/paid-ads
canonical                    /creative/pixel-setup
canonical                    /creative/projects-directory
canonical                    /creative/reporting
compat-redirect              /creative/routes
compat-redirect              /creative/sales
compat-redirect              /creative/sales/accounts/:accountId
compat-redirect              /creative/sales/operations
compat-redirect              /creative/sales/operations/meeting-quality
compat-redirect              /creative/sales/operations/tag-governance
compat-redirect              /creative/sales/operations/team-performance
compat-redirect              /creative/sales/outreach
compat-redirect              /creative/sales/pipeline
compat-redirect              /creative/sales/research
compat-redirect              /creative/sales/research/data-pipeline
compat-redirect              /creative/sales/research/territory-analytics
compat-redirect              /creative/sales/resources
compat-redirect              /creative/settings
canonical                    /creative/sms-manager
canonical                    /creative/social-account-ops
canonical                    /creative/social-posts
compat-redirect              /creative/sources-information
compat-redirect              /creative/studios/ai
compat-redirect              /creative/studios/avatar-model
compat-redirect              /creative/studios/camera-capture
compat-redirect              /creative/studios/characters
canonical                    /creative/studios/clip-editor
canonical                    /creative/studios/creative-builder
canonical                    /creative/studios/hook-test
compat-redirect              /creative/studios/social-account-ops
compat-redirect              /creative/studios/voice
compat-redirect              /creative/studios/world-builder
canonical                    /creative/swipe-file
canonical                    /creative/team
canonical                    /creative/templates
compat-redirect              /creative/templates/ads
compat-redirect              /creative/templates/content
compat-redirect              /creative/templates/landers
compat-redirect              /creative/templates/lists
compat-redirect              /creative/templates/products
compat-redirect              /creative/templates/social
canonical                    /creative/utm-manager
compat-redirect              /creative/word-of-mouth
canonical                    /creative/writers-room
```

</details>

<details><summary>Product — 62 indexed route rows</summary>

```text
legacy-redirect              /dashboard/product
legacy-redirect              /factories/:id
canonical                    /product
legacy-redirect              /product-overview
canonical                    /product/catalog
legacy-redirect              /product/catalog-info/:id
canonical                    /product/catalog/:id
canonical                    /product/categories
canonical                    /product/costing
canonical                    /product/data-map
canonical                    /product/factories/:id
canonical                    /product/fields
canonical                    /product/gl-postings
canonical                    /product/inventory
canonical                    /product/inventory/ledger
canonical                    /product/inventory/movements
canonical                    /product/inventory/valuation
canonical                    /product/lending
canonical                    /product/lots
canonical                    /product/management
canonical                    /product/manufacturing
canonical                    /product/metrics
canonical                    /product/offers
canonical                    /product/offers/create
canonical                    /product/offers/manage
canonical                    /product/orders
canonical                    /product/overview
compat-redirect              /product/payment-processor
canonical                    /product/planning
canonical                    /product/planning/runs/:id
canonical                    /product/pricing
canonical                    /product/procurement
canonical                    /product/purchase-orders
canonical                    /product/purchase-orders/:id
canonical                    /product/purchase-orders/:id/receive
canonical                    /product/retail-locations/:id
canonical                    /product/returns
canonical                    /product/returns/:id
legacy-redirect              /product/review-management
canonical                    /product/reviews
canonical                    /product/reviews/moderation
canonical                    /product/schema
canonical                    /product/seasonal-offers
canonical                    /product/seasonal-offers/:id
canonical                    /product/shipments/:id
canonical                    /product/sku/:id
canonical                    /product/suppliers
compat-redirect              /product/tools/ads-manager
compat-redirect              /product/tools/agentic-builder
compat-redirect              /product/tools/automations-manager
compat-redirect              /product/tools/lander-manager
compat-redirect              /product/tools/list-manager
compat-redirect              /product/tools/post-manager
compat-redirect              /product/tools/workflow-builder
compat-redirect              /product/tools/workflow-logs
compat-redirect              /product/tools/workflows
canonical                    /product/tracking
canonical                    /product/warehouses/:id
legacy-redirect              /retail-locations/:id
legacy-redirect              /reviews
legacy-redirect              /shipments/:id
legacy-redirect              /warehouses/:id
```

</details>

<details><summary>Legal — 13 indexed route rows</summary>

```text
canonical                    /legal
canonical                    /legal/compliance
canonical                    /legal/contracts
canonical                    /legal/contracts/new
canonical                    /legal/contracts/preview
compat-redirect              /legal/documents
compat-redirect              /legal/documents/:id
compat-redirect              /legal/documents/clause-library
compat-redirect              /legal/documents/compare
compat-redirect              /legal/documents/obligations
compat-redirect              /legal/documents/templates
canonical                    /legal/intellectual-property
canonical                    /legal/litigation
```

</details>

<details><summary>Tech — 40 indexed route rows</summary>

```text
legacy-redirect              /
canonical                    /tech
canonical                    /tech/agents/availability
canonical                    /tech/agents/commissions
canonical                    /tech/agents/data-map
canonical                    /tech/agents/directory
canonical                    /tech/agents/fields
canonical                    /tech/agents/metrics
canonical                    /tech/agents/performance
canonical                    /tech/agents/quality
canonical                    /tech/agents/schedules
canonical                    /tech/agents/schema
canonical                    /tech/agents/teams
canonical                    /tech/agents/training
canonical                    /tech/api-docs
canonical                    /tech/app-speed
canonical                    /tech/automation-rules
canonical                    /tech/cicd
canonical                    /tech/content-schemas
canonical                    /tech/database-management
canonical                    /tech/datasets
canonical                    /tech/debt
canonical                    /tech/dns-handler
canonical                    /tech/docker-inventory
canonical                    /tech/events-manager
canonical                    /tech/extra-pages
canonical                    /tech/extra-sections
canonical                    /tech/hooks-management
canonical                    /tech/ide
canonical                    /tech/integration-manager
canonical                    /tech/master-schema
canonical                    /tech/modals
canonical                    /tech/models
canonical                    /tech/node-manager
canonical                    /tech/page-index
canonical                    /tech/responsive-demo
canonical                    /tech/servers
canonical                    /tech/token-management
canonical                    /tech/unlinked-pages
canonical                    /tech/workflow-builder
```

</details>

<details><summary>Game — 1 indexed route rows</summary>

```text
canonical                    /game
```

</details>

## Main ownership observations

- Explicit Sandbox redirects are the strongest migration evidence and should be preferred over name similarity.
- Exact `/product/**` and `/tech/**` overlaps show that substantial native Product and Tech route families coexist with Sandbox implementations; route presence alone does not prove the native version has identical controls or data.
- Public/company paths such as About, Careers, Contact, Docs, Pricing, Privacy, Security, Status, and Terms also exist in the public front-end inventory.
- App Shell owns workspace/account/tool entry paths such as Launchpad, Onboarding, Profile, `/tools`, and `/tools/workflow-builder`.
- Sandbox-only and ambiguous rows are the review queue for future promotion, consolidation, or deletion decisions.

## Source and proof limits

- The route snapshot was regenerated from current source during this task. Normal writes to `.agents/reports/**` were blocked by the checkout's read-only process view, so the generator was redirected to a temporary output for reconciliation.
- The Markdown and CSV are source indexes. They do not prove local, authenticated, browser, backend, or public runtime readiness.
- `implemented-uncontracted` means a router/model inventory path was found outside the canonical route contract. It may be active, stale, aliased, or intentionally internal.
- Semantic matches are deliberately conservative and should be reviewed before changing route ownership.

