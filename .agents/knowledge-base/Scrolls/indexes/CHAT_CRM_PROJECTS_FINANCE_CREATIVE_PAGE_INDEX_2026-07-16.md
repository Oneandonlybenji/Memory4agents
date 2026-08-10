# Chat, CRM, Projects, Finance, and Creative Page Index

Date: 2026-07-16

Companion artifacts:
- [Sandbox-to-App Page Index](SANDBOX_TO_APP_PAGE_INDEX_2026-07-16.md)
- [`chat-crm-projects-finance-creative-page-index-2026-07-16.md`](../../../Scrolls/checklists/chat-crm-projects-finance-creative-page-index-2026-07-16.md)

## Purpose and proof boundary

This focused report reverses the main Sandbox crosswalk for five native apps. It lists every indexed native route, shows which Sandbox pages point to or resemble that route, and identifies native pages with no Sandbox association.

Explicit Sandbox redirects are authoritative. Exact matches are structural evidence. Semantic matches are inferred. Native-only routes are not automatically gaps, and this source inventory does not prove authenticated, backend, browser, or deployed runtime readiness.

## Executive inventory

| Surface | Canonical | Redirects | Inventory-only or missing-contract | Native rows | Rows with Sandbox association | Native-only rows | Sandbox association occurrences | Route source |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Chat | 1 | 0 | 0 | 1 | 1 | 0 | 1 | [apps/chat-app/src/app/route-contract.ts](../../../../apps/chat-app/src/app/route-contract.ts) |
| CRM | 46 | 10 | 47 | 103 | 28 | 75 | 61 | [apps/app-shell-app/contracts/crm/src/routes.ts](../../../../apps/app-shell-app/contracts/crm/src/routes.ts) |
| Projects | 55 | 14 | 0 | 69 | 23 | 46 | 40 | [apps/project-management-app/src/app/route-contract.ts](../../../../apps/project-management-app/src/app/route-contract.ts) |
| Finance | 21 | 26 | 0 | 47 | 8 | 39 | 10 | [apps/finance-app/src/app/route-contract.ts](../../../../apps/finance-app/src/app/route-contract.ts) |
| Creative | 54 | 47 | 0 | 101 | 21 | 80 | 43 | [apps/creative-app/src/app/route-contract.ts](../../../../apps/creative-app/src/app/route-contract.ts) |

## Strongest Sandbox evidence by native route

Each native route is counted once under its strongest association class.

| Surface | Authoritative redirect | Exact native path | Ambiguous exact | Likely semantic | Ambiguous semantic | No association |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Chat | 1 | 0 | 0 | 0 | 0 | 0 |
| CRM | 12 | 3 | 0 | 5 | 8 | 75 |
| Projects | 3 | 6 | 0 | 4 | 10 | 46 |
| Finance | 1 | 0 | 0 | 5 | 2 | 39 |
| Creative | 1 | 0 | 0 | 9 | 11 | 80 |

## Main findings

- **Chat:** 1 native route rows; 1 have at least one Sandbox association (1 authoritative, 0 exact-path, 0 inferred), leaving 0 native-only rows.
- **CRM:** 103 native route rows; 28 have at least one Sandbox association (12 authoritative, 3 exact-path, 13 inferred), leaving 75 native-only rows.
- **Projects:** 69 native route rows; 23 have at least one Sandbox association (3 authoritative, 6 exact-path, 14 inferred), leaving 46 native-only rows.
- **Finance:** 47 native route rows; 8 have at least one Sandbox association (1 authoritative, 0 exact-path, 7 inferred), leaving 39 native-only rows.
- **Creative:** 101 native route rows; 21 have at least one Sandbox association (1 authoritative, 0 exact-path, 20 inferred), leaving 80 native-only rows.
- Chat has one canonical app entry route and no current Sandbox association; its internal inbox states are handled inside that app route rather than indexed as separate URL pages.
- CRM has the largest native-app contract-to-router drift in this group: 47 routes are implementation-inventoried outside the canonical contract and owner-classified as contract candidates.
- Projects now contracts every router-served path; collaboration and Scrolls pages are backend-owned previews, while the workflow builder remains internal.
- Finance has a smaller, mostly inferred Sandbox lineage, while Creative has the broadest association count in this group.

## Focused source verification

| Surface or guard | Command | Result | Interpretation |
| --- | --- | --- | --- |
| Chat route contract | `bun test route-contract.test.ts` from `apps/chat-app/src/app` | 3 pass, 0 fail | The canonical entry route, readiness metadata, and release-smoke paths are aligned. |
| CRM route contract | `bun test route-contract.test.ts` from `apps/crm-app/src/app` | 7 pass, 0 fail | The shared 46-route production scope, readiness, redirects, and standalone Legal handoffs are aligned. |
| Projects route contract | `bun test route-contract.test.ts` from `apps/project-management-app/src/app` | 9 pass, 0 fail | Every router-served path is contracted and classified as ready, preview, internal, or hidden. |
| Finance route contract | `bun test route-contract.test.ts` from `apps/finance-app/src/app` | 7 pass, 0 fail | Canonical routes, retained aliases, readiness coverage, personal-taxes policy, and card-management policy are aligned. |
| Creative route contract | `bun test route-contract.test.ts` from `apps/creative-app/src/app` | 3 pass, 0 fail | Canonical routes, readiness coverage, and GA versus non-GA data policy are aligned. |
| Shell manifest | `bun run quality:shell-manifest` | Passed; 12 apps checked | The five apps remain structurally represented in the shell manifest set. |

## Chat — complete native page inventory

| Native route | Kind | State | Source status | Strongest Sandbox evidence | Associated Sandbox routes |
| --- | --- | --- | --- | --- | --- |
| `/chat` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/inbox` (authoritative-redirect) |

### Chat Sandbox association detail

| Sandbox route | Sandbox kind | Mapping class | Native target | Basis |
| --- | --- | --- | --- | --- |
| `/sandbox/inbox` | `compat-redirect` | `authoritative-redirect` | `/chat` (canonical) | Sandbox route contract redirects to /chat. |

## CRM — complete native page inventory

| Native route | Kind | State | Source status | Strongest Sandbox evidence | Associated Sandbox routes |
| --- | --- | --- | --- | --- | --- |
| `/crm` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/*` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/accounts` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/admin/ai-review` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/admin/analytics` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `ambiguous-semantic-match` | `/sandbox/analytics/overview` (ambiguous-semantic-match) |
| `/crm/admin/brand-themes` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/admin/dashboard` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/admin/notifications` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/ai-review` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/automations` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `ambiguous-semantic-match` | `/sandbox/marketing-automation` (ambiguous-semantic-match) |
| `/crm/calendars` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/companies` | `canonical` | `ready` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/account-management/company` (likely-semantic-match)<br>`/sandbox/account-management/company-management` (likely-semantic-match)<br>`/sandbox/assets/companies` (ambiguous-semantic-match)<br>`/sandbox/companies` (likely-semantic-match)<br>`/sandbox/companies/:id` (likely-semantic-match) |
| `/crm/companies/:companyId` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/contacts` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/contacts` (authoritative-redirect)<br>`/sandbox/contacts/:id` (likely-semantic-match) |
| `/crm/contacts/:contactId` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/dashboard` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/data-map` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/crm/decks` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/decks/:id` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/decks/analytics` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `ambiguous-semantic-match` | `/sandbox/analytics/overview` (ambiguous-semantic-match) |
| `/crm/decks/categories` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/decks/media-kits` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/decks/new` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/decks/pitch-decks` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/decks/property-decks` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/decks/vsl-templates` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/decks/webinar-kits` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/documents` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/documents/:id` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/documents/bulk` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/documents/clause-library` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/documents/compare` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/documents/contacts` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/documents/new` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/documents/obligations` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/documents/renewals` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/documents/templates` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/enrichment` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/fields` | `compat-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/crm/fields` (exact-native-path) |
| `/crm/forms` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/integrations` | `canonical` | `ready` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/integrations` (ambiguous-semantic-match) |
| `/crm/invoices` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/invoices/:invoiceId` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/lead-magnets` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/lead-magnets/:id` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/lead-magnets/analytics` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/lead-magnets/categories` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/lead-magnets/checklists` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/lead-magnets/ebooks` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/lead-magnets/new` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/lead-magnets/templates` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/lead-magnets/toolkits` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/lead-magnets/webinars` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/lead-magnets/whitepapers` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/legal/compliance` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/crm/legal/contracts` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/crm/legal/contracts/new` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/crm/legal/contracts/preview` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/crm/legal/intellectual-property` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/crm/legal/litigation` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/crm/lists` | `canonical` | `ready` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/templates/lists` (ambiguous-semantic-match) |
| `/crm/locations/:locationId` | `canonical` | `ready` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/account-management/locations` (ambiguous-semantic-match)<br>`/sandbox/locations/:id` (ambiguous-semantic-match) |
| `/crm/metrics` | `compat-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/crm/metrics` (exact-native-path) |
| `/crm/niches` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `likely-semantic-match` | `/sandbox/account-management/niches` (likely-semantic-match) |
| `/crm/notifications` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/offers` | `canonical` | `ready` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/dashboard/offers` (ambiguous-semantic-match)<br>`/sandbox/offers` (ambiguous-semantic-match) |
| `/crm/offers/:offerId` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/payment-links` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/people/meeting-matrix` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/people/meeting-matrix` (likely-semantic-match)<br>`/sandbox/people/task-matrix` (ambiguous-semantic-match)<br>`/sandbox/sales/meeting-matrix` (authoritative-redirect) |
| `/crm/properties` | `canonical` | `ready` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/properties` (likely-semantic-match)<br>`/sandbox/properties/:id` (likely-semantic-match) |
| `/crm/properties/:propertyId` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/research/companies` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/research/companies/:id` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/research/competitors` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/research/counter-surveillance` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `likely-semantic-match` | `/sandbox/dashboard/counter-surveillance` (likely-semantic-match) |
| `/crm/research/customers` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/research/investors` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/research/market` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/research/overview` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/research/company` (authoritative-redirect)<br>`/sandbox/research/competitive` (authoritative-redirect)<br>`/sandbox/research/contact` (authoritative-redirect)<br>`/sandbox/research/customer` (authoritative-redirect)<br>`/sandbox/research/info` (likely-semantic-match)<br>`/sandbox/research/market` (authoritative-redirect)<br>`/sandbox/research/overview` (authoritative-redirect)<br>`/sandbox/research/property` (authoritative-redirect)<br>`/sandbox/research/region` (authoritative-redirect) |
| `/crm/research/property` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/research/teams` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/research/users` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/research/users/:id` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/sales` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/dashboard/sales` (ambiguous-semantic-match)<br>`/sandbox/sales` (authoritative-redirect)<br>`/sandbox/sales/conversation-matrix` (authoritative-redirect)<br>`/sandbox/sales/deal-matrix` (authoritative-redirect)<br>`/sandbox/sales/route-matrix` (authoritative-redirect)<br>`/sandbox/sales/sources` (ambiguous-semantic-match) |
| `/crm/sales-dashboard` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `ambiguous-semantic-match` | `/sandbox/dashboard/sales` (ambiguous-semantic-match)<br>`/sandbox/sales/sources` (ambiguous-semantic-match) |
| `/crm/sales/accountability` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/sales/accountability` (authoritative-redirect)<br>`/sandbox/sales/team-matrix` (authoritative-redirect) |
| `/crm/sales/cold-outreach` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/sales/cold-outreach` (authoritative-redirect)<br>`/sandbox/sales/farm` (authoritative-redirect)<br>`/sandbox/sales/hunt` (authoritative-redirect) |
| `/crm/sales/contacts` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/sales/data` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/management/crm-data-map` (ambiguous-semantic-match)<br>`/sandbox/sales/data` (authoritative-redirect) |
| `/crm/sales/management` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/dashboard/sales` (ambiguous-semantic-match)<br>`/sandbox/sales/management` (authoritative-redirect)<br>`/sandbox/sales/sources` (ambiguous-semantic-match) |
| `/crm/sales/map` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/management/crm-data-map` (ambiguous-semantic-match)<br>`/sandbox/sales/map` (authoritative-redirect) |
| `/crm/sales/pipeline` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/sales/pipeline` (authoritative-redirect) |
| `/crm/sales/resources` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/sales/resources` (authoritative-redirect) |
| `/crm/sales/sending-domains` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/sales/tag-matrix` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/sales/tag-matrix` (authoritative-redirect) |
| `/crm/schema` | `compat-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/crm/schema` (exact-native-path) |
| `/crm/scripts` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `none` | — |
| `/crm/segments` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/settings` | `implemented-uncontracted` | `unknown` | `implementation-inventory-only` | `likely-semantic-match` | `/sandbox/settings` (likely-semantic-match)<br>`/sandbox/settings/permissions` (ambiguous-semantic-match)<br>`/sandbox/view-settings` (ambiguous-semantic-match) |
| `/crm/sign/:id` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/sign/session/:token` | `implemented-uncontracted` | `public-signing` | `implementation-only` | `none` | — |
| `/crm/suppression` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/crm/tags` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |

### CRM Sandbox association detail

| Sandbox route | Sandbox kind | Mapping class | Native target | Basis |
| --- | --- | --- | --- | --- |
| `/sandbox/account-management/company` | `canonical` | `likely-semantic-match` | `/crm/companies` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/account-management/company-management` | `canonical` | `likely-semantic-match` | `/crm/companies` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/account-management/locations` | `canonical` | `ambiguous-semantic-match` | `/crm/locations/:locationId` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/account-management/niches` | `canonical` | `likely-semantic-match` | `/crm/niches` (implemented-uncontracted) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/analytics/overview` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/crm/admin/analytics` (implemented-uncontracted) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/analytics/overview` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/crm/decks/analytics` (implemented-uncontracted) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/assets/companies` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/crm/companies` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/companies` | `implemented-uncontracted` | `likely-semantic-match` | `/crm/companies` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/companies/:id` | `implemented-uncontracted` | `likely-semantic-match` | `/crm/companies` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/contacts` | `compat-redirect` | `authoritative-redirect` | `/crm/contacts` (canonical) | Sandbox route contract redirects to /crm/contacts. |
| `/sandbox/contacts/:id` | `implemented-uncontracted` | `likely-semantic-match` | `/crm/contacts` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/crm/fields` | `implemented-uncontracted` | `exact-native-path` | `/crm/fields` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /crm/fields. |
| `/sandbox/crm/metrics` | `implemented-uncontracted` | `exact-native-path` | `/crm/metrics` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /crm/metrics. |
| `/sandbox/crm/schema` | `implemented-uncontracted` | `exact-native-path` | `/crm/schema` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /crm/schema. |
| `/sandbox/dashboard/counter-surveillance` | `canonical` | `likely-semantic-match` | `/crm/research/counter-surveillance` (implemented-uncontracted) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/dashboard/offers` | `canonical` | `ambiguous-semantic-match` | `/crm/offers` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/dashboard/sales` | `canonical` | `ambiguous-semantic-match` | `/crm/sales` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/dashboard/sales` | `canonical` | `ambiguous-semantic-match` | `/crm/sales-dashboard` (implemented-uncontracted) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/dashboard/sales` | `canonical` | `ambiguous-semantic-match` | `/crm/sales/management` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/integrations` | `canonical` | `ambiguous-semantic-match` | `/crm/integrations` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/locations/:id` | `canonical` | `ambiguous-semantic-match` | `/crm/locations/:locationId` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/management/crm-data-map` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/crm/sales/data` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/management/crm-data-map` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/crm/sales/map` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/marketing-automation` | `canonical` | `ambiguous-semantic-match` | `/crm/automations` (implemented-uncontracted) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/offers` | `canonical` | `ambiguous-semantic-match` | `/crm/offers` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/people/meeting-matrix` | `canonical` | `likely-semantic-match` | `/crm/people/meeting-matrix` (canonical) | Route-token similarity 0.86; inferred only, not an ownership contract. |
| `/sandbox/people/task-matrix` | `canonical` | `ambiguous-semantic-match` | `/crm/people/meeting-matrix` (canonical) | Route-token similarity 0.57; inferred only, not an ownership contract. |
| `/sandbox/properties` | `implemented-uncontracted` | `likely-semantic-match` | `/crm/properties` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/properties/:id` | `implemented-uncontracted` | `likely-semantic-match` | `/crm/properties` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/research/company` | `compat-redirect` | `authoritative-redirect` | `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/research/competitive` | `compat-redirect` | `authoritative-redirect` | `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/research/contact` | `compat-redirect` | `authoritative-redirect` | `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/research/customer` | `compat-redirect` | `authoritative-redirect` | `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/research/info` | `canonical` | `likely-semantic-match` | `/crm/research/overview` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/research/market` | `compat-redirect` | `authoritative-redirect` | `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/research/overview` | `compat-redirect` | `authoritative-redirect` | `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/research/property` | `compat-redirect` | `authoritative-redirect` | `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/research/region` | `compat-redirect` | `authoritative-redirect` | `/crm/research/overview` (canonical) | Sandbox route contract redirects to /crm/research/overview. |
| `/sandbox/sales` | `compat-redirect` | `authoritative-redirect` | `/crm/sales` (canonical) | Sandbox route contract redirects to /crm/sales. |
| `/sandbox/sales/accountability` | `compat-redirect` | `authoritative-redirect` | `/crm/sales/accountability` (canonical) | Sandbox route contract redirects to /crm/sales/accountability. |
| `/sandbox/sales/cold-outreach` | `compat-redirect` | `authoritative-redirect` | `/crm/sales/cold-outreach` (canonical) | Sandbox route contract redirects to /crm/sales/cold-outreach. |
| `/sandbox/sales/conversation-matrix` | `compat-redirect` | `authoritative-redirect` | `/crm/sales` (canonical) | Sandbox route contract redirects to /crm/sales. |
| `/sandbox/sales/data` | `compat-redirect` | `authoritative-redirect` | `/crm/sales/data` (canonical) | Sandbox route contract redirects to /crm/sales/data. |
| `/sandbox/sales/deal-matrix` | `compat-redirect` | `authoritative-redirect` | `/crm/sales` (canonical) | Sandbox route contract redirects to /crm/sales. |
| `/sandbox/sales/farm` | `compat-redirect` | `authoritative-redirect` | `/crm/sales/cold-outreach` (canonical) | Sandbox route contract redirects to /crm/sales/cold-outreach. |
| `/sandbox/sales/hunt` | `compat-redirect` | `authoritative-redirect` | `/crm/sales/cold-outreach` (canonical) | Sandbox route contract redirects to /crm/sales/cold-outreach. |
| `/sandbox/sales/management` | `compat-redirect` | `authoritative-redirect` | `/crm/sales/management` (canonical) | Sandbox route contract redirects to /crm/sales/management. |
| `/sandbox/sales/map` | `compat-redirect` | `authoritative-redirect` | `/crm/sales/map` (canonical) | Sandbox route contract redirects to /crm/sales/map. |
| `/sandbox/sales/meeting-matrix` | `compat-redirect` | `authoritative-redirect` | `/crm/people/meeting-matrix` (canonical) | Sandbox route contract redirects to /crm/people/meeting-matrix. |
| `/sandbox/sales/pipeline` | `compat-redirect` | `authoritative-redirect` | `/crm/sales/pipeline` (canonical) | Sandbox route contract redirects to /crm/sales/pipeline. |
| `/sandbox/sales/resources` | `compat-redirect` | `authoritative-redirect` | `/crm/sales/resources` (canonical) | Sandbox route contract redirects to /crm/sales/resources. |
| `/sandbox/sales/route-matrix` | `compat-redirect` | `authoritative-redirect` | `/crm/sales` (canonical) | Sandbox route contract redirects to /crm/sales. |
| `/sandbox/sales/sources` | `canonical` | `ambiguous-semantic-match` | `/crm/sales` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/sales/sources` | `canonical` | `ambiguous-semantic-match` | `/crm/sales-dashboard` (implemented-uncontracted) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/sales/sources` | `canonical` | `ambiguous-semantic-match` | `/crm/sales/management` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/sales/tag-matrix` | `compat-redirect` | `authoritative-redirect` | `/crm/sales/tag-matrix` (canonical) | Sandbox route contract redirects to /crm/sales/tag-matrix. |
| `/sandbox/sales/team-matrix` | `compat-redirect` | `authoritative-redirect` | `/crm/sales/accountability` (canonical) | Sandbox route contract redirects to /crm/sales/accountability. |
| `/sandbox/settings` | `canonical` | `likely-semantic-match` | `/crm/settings` (implemented-uncontracted) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/settings/permissions` | `canonical` | `ambiguous-semantic-match` | `/crm/settings` (implemented-uncontracted) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/templates/lists` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/crm/lists` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/view-settings` | `canonical` | `ambiguous-semantic-match` | `/crm/settings` (implemented-uncontracted) | Route-token similarity 0.50; inferred only, not an ownership contract. |

## Projects — complete native page inventory

| Native route | Kind | State | Source status | Strongest Sandbox evidence | Associated Sandbox routes |
| --- | --- | --- | --- | --- | --- |
| `/library` | `legacy-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/library` (exact-native-path) |
| `/object-library` | `legacy-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/object-library` (exact-native-path) |
| `/projects` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/projects` (authoritative-redirect) |
| `/projects/admin/design-system` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/projects/approvals` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/automation` | `canonical` | `internal` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/marketing-automation` (ambiguous-semantic-match) |
| `/projects/automation/builder` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/projects/automation/builder/:workflowId` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/projects/automation/builder/:workflowId/runs/:runId` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/projects/automation/builder/:workflowId/versions/:versionId` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/projects/dashboard/team` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/projects/data` | `canonical` | `preview` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/dashboard/live-data` (ambiguous-semantic-match)<br>`/sandbox/data-room` (ambiguous-semantic-match) |
| `/projects/docs` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/email-in` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/github` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/projects/goals` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/projects/hiring/applications` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/intake` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/projects/integrations` | `canonical` | `preview` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/integrations` (ambiguous-semantic-match) |
| `/projects/manager` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/manager-information` (likely-semantic-match)<br>`/sandbox/manager/ads` (ambiguous-semantic-match) |
| `/projects/manager/data-map` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/manager/library` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/projects/manager/metrics` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/manager/object-library` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/projects/manager/schema` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/manager/task-log` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/projects/matrix` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/appointment-matrix` (ambiguous-semantic-match)<br>`/sandbox/lead-matrix` (ambiguous-semantic-match)<br>`/sandbox/people/route-matrix` (ambiguous-semantic-match)<br>`/sandbox/projects-matrix` (likely-semantic-match)<br>`/sandbox/task-matrix` (ambiguous-semantic-match) |
| `/projects/merge` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/mind-maps` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/operations/agents` | `canonical` | `hidden` | `contracted-and-wired` | `none` | — |
| `/projects/operations/conversations` | `canonical` | `hidden` | `contracted-and-wired` | `none` | — |
| `/projects/operations/deals` | `canonical` | `hidden` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/deals` (ambiguous-semantic-match)<br>`/sandbox/deals/:id` (ambiguous-semantic-match) |
| `/projects/operations/time-log` | `canonical` | `hidden` | `contracted-and-wired` | `none` | — |
| `/projects/portfolios` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/projects/project-manager` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/projects/project-manager/data-map` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/projects/project-manager/metrics` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/projects/project-manager/schema` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/projects/project/:projectId` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/projects/projects-matrix` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/projects/reports/client-report` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/reports/client-review` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/reports/eod` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/reports/monthly` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/reports/team-updates` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/reports/weekly` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/schedule` | `canonical` | `preview` | `contracted-and-wired` | `exact-native-path` | `/sandbox/projects/schedule` (exact-native-path)<br>`/sandbox/schedule` (likely-semantic-match) |
| `/projects/scrolls` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/slas` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/swarms` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/tasks` | `canonical` | `preview` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/activity/todo` (ambiguous-semantic-match)<br>`/sandbox/projects-tasks` (likely-semantic-match)<br>`/sandbox/projects/tasks` (exact-native-path)<br>`/sandbox/task-matrix` (ambiguous-semantic-match)<br>`/sandbox/tasks` (authoritative-redirect) |
| `/projects/team` | `canonical` | `preview` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/workload/team` (ambiguous-semantic-match) |
| `/projects/team-management` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/projects/team/dashboard` | `canonical` | `preview` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/dashboard/team` (authoritative-redirect)<br>`/sandbox/workload/team` (ambiguous-semantic-match) |
| `/projects/team/deals` | `canonical` | `preview` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/deals` (ambiguous-semantic-match)<br>`/sandbox/deals/:id` (ambiguous-semantic-match)<br>`/sandbox/team/deals` (ambiguous-semantic-match) |
| `/projects/team/management` | `canonical` | `preview` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/workload/team` (ambiguous-semantic-match) |
| `/projects/team/managers` | `canonical` | `preview` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/managers/:id` (ambiguous-semantic-match)<br>`/sandbox/team/managers` (ambiguous-semantic-match) |
| `/projects/team/matrix` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/people/team-matrix` (likely-semantic-match) |
| `/projects/team/salespeople` | `canonical` | `preview` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/salespeople/:id` (ambiguous-semantic-match)<br>`/sandbox/team/salespeople` (ambiguous-semantic-match) |
| `/projects/triage` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/projects/whiteboards` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/projects/workload` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/workload/projects` (likely-semantic-match) |
| `/projects/workload/agents` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/projects/workload/meetings` | `canonical` | `internal` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/meetings` (ambiguous-semantic-match) |
| `/projects/workload/projects` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/projects/workload/team` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/task-log` | `legacy-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/task-log` (exact-native-path) |
| `/workload/agents` | `legacy-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/workload/agents` (exact-native-path) |
| `/workload/meetings` | `legacy-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/workload/meetings` (exact-native-path) |

### Projects Sandbox association detail

| Sandbox route | Sandbox kind | Mapping class | Native target | Basis |
| --- | --- | --- | --- | --- |
| `/sandbox/activity/todo` | `canonical` | `ambiguous-semantic-match` | `/projects/tasks` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/appointment-matrix` | `canonical` | `ambiguous-semantic-match` | `/projects/matrix` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/dashboard/live-data` | `canonical` | `ambiguous-semantic-match` | `/projects/data` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/dashboard/team` | `compat-redirect` | `authoritative-redirect` | `/projects/team/dashboard` (canonical) | Sandbox route contract redirects to /projects/team/dashboard. |
| `/sandbox/data-room` | `canonical` | `ambiguous-semantic-match` | `/projects/data` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/deals` | `canonical` | `ambiguous-semantic-match` | `/projects/operations/deals` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/deals` | `canonical` | `ambiguous-semantic-match` | `/projects/team/deals` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/deals/:id` | `canonical` | `ambiguous-semantic-match` | `/projects/operations/deals` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/deals/:id` | `canonical` | `ambiguous-semantic-match` | `/projects/team/deals` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/integrations` | `canonical` | `ambiguous-semantic-match` | `/projects/integrations` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/lead-matrix` | `canonical` | `ambiguous-semantic-match` | `/projects/matrix` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/library` | `implemented-uncontracted` | `exact-native-path` | `/library` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /library. |
| `/sandbox/manager-information` | `canonical` | `likely-semantic-match` | `/projects/manager` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/manager/ads` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/projects/manager` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/managers/:id` | `canonical` | `ambiguous-semantic-match` | `/projects/team/managers` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing-automation` | `canonical` | `ambiguous-semantic-match` | `/projects/automation` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/meetings` | `canonical` | `ambiguous-semantic-match` | `/projects/workload/meetings` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/object-library` | `implemented-uncontracted` | `exact-native-path` | `/object-library` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /object-library. |
| `/sandbox/people/route-matrix` | `canonical` | `ambiguous-semantic-match` | `/projects/matrix` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/people/team-matrix` | `canonical` | `likely-semantic-match` | `/projects/team/matrix` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/projects` | `compat-redirect` | `authoritative-redirect` | `/projects` (canonical) | Sandbox route contract redirects to /projects. |
| `/sandbox/projects-matrix` | `implemented-uncontracted` | `likely-semantic-match` | `/projects/matrix` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/projects-tasks` | `implemented-uncontracted` | `likely-semantic-match` | `/projects/tasks` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/projects/schedule` | `implemented-uncontracted` | `exact-native-path` | `/projects/schedule` (canonical) | Removing the /sandbox prefix produces the indexed app path /projects/schedule. |
| `/sandbox/projects/tasks` | `implemented-uncontracted` | `exact-native-path` | `/projects/tasks` (canonical) | Removing the /sandbox prefix produces the indexed app path /projects/tasks. |
| `/sandbox/salespeople/:id` | `canonical` | `ambiguous-semantic-match` | `/projects/team/salespeople` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/schedule` | `implemented-uncontracted` | `likely-semantic-match` | `/projects/schedule` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/task-log` | `implemented-uncontracted` | `exact-native-path` | `/task-log` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /task-log. |
| `/sandbox/task-matrix` | `canonical` | `ambiguous-semantic-match` | `/projects/matrix` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/task-matrix` | `canonical` | `ambiguous-semantic-match` | `/projects/tasks` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tasks` | `compat-redirect` | `authoritative-redirect` | `/projects/tasks` (canonical) | Sandbox route contract redirects to /projects/tasks. |
| `/sandbox/team/deals` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/projects/team/deals` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/team/managers` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/projects/team/managers` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/team/salespeople` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/projects/team/salespeople` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/workload/agents` | `implemented-uncontracted` | `exact-native-path` | `/workload/agents` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /workload/agents. |
| `/sandbox/workload/meetings` | `implemented-uncontracted` | `exact-native-path` | `/workload/meetings` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /workload/meetings. |
| `/sandbox/workload/projects` | `implemented-uncontracted` | `likely-semantic-match` | `/projects/workload` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/workload/team` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/projects/team` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/workload/team` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/projects/team/dashboard` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/workload/team` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/projects/team/management` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |

## Finance — complete native page inventory

| Native route | Kind | State | Source status | Strongest Sandbox evidence | Associated Sandbox routes |
| --- | --- | --- | --- | --- | --- |
| `/finance` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/dashboard/finance` (authoritative-redirect)<br>`/sandbox/finance` (authoritative-redirect) |
| `/finance/account-health` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/accounting` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/finance/accounting/adjustments` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/finance/accounting/close` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/finance/accounting/intercompany` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/finance/accounting/reconciliation` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/finance/accounts` | `canonical` | `ready` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/accounts-payable` (ambiguous-semantic-match)<br>`/sandbox/bank-accounts` (ambiguous-semantic-match) |
| `/finance/accounts-payable` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/accounts-receivable` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/accounts-receivable` (likely-semantic-match) |
| `/finance/approvals` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/finance/bank-accounts` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/board/equity` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/board/investor-updates` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/board/liabilities` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/board/meetings` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/board/shareholders` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/card-management` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/card-management` (likely-semantic-match) |
| `/finance/cashflow` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/finance/expenses` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/income` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/invoice-customizer` | `canonical` | `hidden` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/invoice-customizer` (likely-semantic-match) |
| `/finance/invoices` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/invoices` (likely-semantic-match) |
| `/finance/ledger` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/live-approvals` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/live-cashflow` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/live-dashboard` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/live-log` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/live-reports` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/log` | `canonical` | `ready` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/activity-log` (ambiguous-semantic-match) |
| `/finance/logs/expense` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/logs/income` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/memory` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/merchants` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/finance/operations-dashboard` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/overview` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/payment-processor` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/planning/budgets` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/finance/planning/forecast` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/finance/reports` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/finance/site-payment-providers` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/statements` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/statements` (likely-semantic-match) |
| `/finance/taxes` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/finance/tools/crypto-analyzer` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/tools/currency-commodities` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/tools/housing-analyzer` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/finance/vendors` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |

### Finance Sandbox association detail

| Sandbox route | Sandbox kind | Mapping class | Native target | Basis |
| --- | --- | --- | --- | --- |
| `/sandbox/accounts-payable` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/finance/accounts` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/accounts-receivable` | `implemented-uncontracted` | `likely-semantic-match` | `/finance/accounts-receivable` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/activity-log` | `canonical` | `ambiguous-semantic-match` | `/finance/log` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/bank-accounts` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/finance/accounts` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/card-management` | `implemented-uncontracted` | `likely-semantic-match` | `/finance/card-management` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/dashboard/finance` | `compat-redirect` | `authoritative-redirect` | `/finance` (canonical) | Sandbox route contract redirects to /finance. |
| `/sandbox/finance` | `compat-redirect` | `authoritative-redirect` | `/finance` (canonical) | Sandbox route contract redirects to /finance. |
| `/sandbox/invoice-customizer` | `implemented-uncontracted` | `likely-semantic-match` | `/finance/invoice-customizer` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/invoices` | `implemented-uncontracted` | `likely-semantic-match` | `/finance/invoices` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/statements` | `implemented-uncontracted` | `likely-semantic-match` | `/finance/statements` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |

## Creative — complete native page inventory

| Native route | Kind | State | Source status | Strongest Sandbox evidence | Associated Sandbox routes |
| --- | --- | --- | --- | --- | --- |
| `/creative` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/creative/affiliates` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/airtable-data` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/analytics/campaigns` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/analytics/content` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/analytics/overview` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/analytics/roi` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/api-access` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/assets` | `canonical` | `ready` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/assets/companies` (ambiguous-semantic-match)<br>`/sandbox/assets/devices` (ambiguous-semantic-match)<br>`/sandbox/assets/materials` (ambiguous-semantic-match)<br>`/sandbox/assets/vehicles` (ambiguous-semantic-match)<br>`/sandbox/editor/assets` (ambiguous-semantic-match)<br>`/sandbox/marketing/assets` (ambiguous-semantic-match) |
| `/creative/audiences` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/creative/audiences/builder` | `canonical` | `preview` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/tools/creative-builder` (ambiguous-semantic-match) |
| `/creative/audit-log` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/creative/billing` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/brand-themes` | `canonical` | `preview` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/account-management/brand` (ambiguous-semantic-match)<br>`/sandbox/account-management/brand-management` (ambiguous-semantic-match) |
| `/creative/campaigns` | `canonical` | `preview` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/analytics/campaigns` (ambiguous-semantic-match)<br>`/sandbox/campaigns` (ambiguous-semantic-match) |
| `/creative/campaigns/:id` | `canonical` | `preview` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/analytics/campaigns` (ambiguous-semantic-match)<br>`/sandbox/campaigns` (ambiguous-semantic-match) |
| `/creative/campaigns/new` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/charts` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/cms` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/color-lab` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/color-pickers` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/community` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/conversions` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/creative/copy-lab` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/creatives` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/creative/creatives/studio` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/creative/custom-visuals` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/data` | `canonical` | `ready` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/dashboard/live-data` (ambiguous-semantic-match)<br>`/sandbox/data-room` (ambiguous-semantic-match) |
| `/creative/decks` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/design-system` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/direct-mail` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/marketing/direct-mail` (likely-semantic-match) |
| `/creative/email-lists` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/email-lists` (likely-semantic-match) |
| `/creative/email-manager` | `canonical` | `preview` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/marketing/email-manager` (ambiguous-semantic-match) |
| `/creative/email-manager/builder` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/graphics-lab` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/headline-lab` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/icons` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/landing-pages` | `canonical` | `preview` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/landing` (ambiguous-semantic-match)<br>`/sandbox/landing-pages` (ambiguous-semantic-match) |
| `/creative/landing-pages/builder` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/creative/landing-pages/visitor-url-fingerprint-lab` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/lead-caravan-content` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/lead-magnets` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/link-manager` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/marketing/link-manager` (likely-semantic-match) |
| `/creative/live-streaming` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/maps` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/marketing` | `canonical` | `preview` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/dashboard/marketing` (authoritative-redirect)<br>`/sandbox/marketing-automation` (ambiguous-semantic-match)<br>`/sandbox/marketing/appearance` (ambiguous-semantic-match)<br>`/sandbox/marketing/assets` (ambiguous-semantic-match)<br>`/sandbox/marketing/charts` (ambiguous-semantic-match)<br>`/sandbox/marketing/icons` (ambiguous-semantic-match)<br>`/sandbox/marketing/maps` (ambiguous-semantic-match)<br>`/sandbox/marketing/objects` (ambiguous-semantic-match) |
| `/creative/marketing-content` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/marketing-content/affiliates` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/marketing-content/creators` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/marketing-content/influencers` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/marketing-content/settings` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/marketing-content/workflows` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/media` | `canonical` | `ready` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/media` (likely-semantic-match) |
| `/creative/memory` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/metrics` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/motion-lab` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/objects` | `canonical` | `ready` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/marketing/objects` (ambiguous-semantic-match) |
| `/creative/paid-ads` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/pixel-setup` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/creative/projects-directory` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/reporting` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/creative/routes` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/sales` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/sales/accounts/:accountId` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/sales/operations` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/sales/operations/meeting-quality` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/sales/operations/tag-governance` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/sales/operations/team-performance` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/sales/outreach` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/sales/pipeline` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/sales/research` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/sales/research/data-pipeline` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/sales/research/territory-analytics` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/sales/resources` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/settings` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/sms-manager` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/marketing/sms-manager` (likely-semantic-match) |
| `/creative/social-account-ops` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/social-posts` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/social-posts` (likely-semantic-match) |
| `/creative/sources-information` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/studios/ai` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/studios/avatar-model` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/studios/camera-capture` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/studios/characters` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/studios/clip-editor` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/studios/creative-builder` | `canonical` | `preview` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/tools/creative-builder` (ambiguous-semantic-match) |
| `/creative/studios/hook-test` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/creative/studios/social-account-ops` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/studios/voice` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/studios/world-builder` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/swipe-file` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/swipe-file` (likely-semantic-match) |
| `/creative/team` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/creative/templates` | `canonical` | `ready` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/templates/ads` (ambiguous-semantic-match)<br>`/sandbox/templates/content` (ambiguous-semantic-match)<br>`/sandbox/templates/landers` (ambiguous-semantic-match)<br>`/sandbox/templates/library` (ambiguous-semantic-match)<br>`/sandbox/templates/lists` (ambiguous-semantic-match)<br>`/sandbox/templates/social` (ambiguous-semantic-match) |
| `/creative/templates/ads` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/templates/content` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/templates/landers` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/templates/lists` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/templates/products` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/templates/social` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/utm-manager` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/manager/utm` (likely-semantic-match) |
| `/creative/word-of-mouth` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/creative/writers-room` | `canonical` | `preview` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/marketing/writers-room` (likely-semantic-match) |

### Creative Sandbox association detail

| Sandbox route | Sandbox kind | Mapping class | Native target | Basis |
| --- | --- | --- | --- | --- |
| `/sandbox/account-management/brand` | `canonical` | `ambiguous-semantic-match` | `/creative/brand-themes` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/account-management/brand-management` | `canonical` | `ambiguous-semantic-match` | `/creative/brand-themes` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/analytics/campaigns` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/campaigns` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/analytics/campaigns` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/campaigns/:id` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/assets/companies` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/assets` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/assets/devices` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/assets` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/assets/materials` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/assets` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/assets/vehicles` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/assets` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/campaigns` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/campaigns` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/campaigns` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/campaigns/:id` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/dashboard/live-data` | `canonical` | `ambiguous-semantic-match` | `/creative/data` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/dashboard/marketing` | `compat-redirect` | `authoritative-redirect` | `/creative/marketing` (canonical) | Sandbox route contract redirects to /creative/marketing. |
| `/sandbox/data-room` | `canonical` | `ambiguous-semantic-match` | `/creative/data` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/editor/assets` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/assets` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/email-lists` | `implemented-uncontracted` | `likely-semantic-match` | `/creative/email-lists` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/landing` | `canonical` | `ambiguous-semantic-match` | `/creative/landing-pages` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/landing-pages` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/landing-pages` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/manager/utm` | `implemented-uncontracted` | `likely-semantic-match` | `/creative/utm-manager` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/marketing-automation` | `canonical` | `ambiguous-semantic-match` | `/creative/marketing` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/appearance` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/marketing` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/assets` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/assets` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/assets` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/marketing` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/charts` | `canonical` | `ambiguous-semantic-match` | `/creative/marketing` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/direct-mail` | `implemented-uncontracted` | `likely-semantic-match` | `/creative/direct-mail` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/marketing/email-manager` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/email-manager` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/marketing/icons` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/marketing` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/link-manager` | `implemented-uncontracted` | `likely-semantic-match` | `/creative/link-manager` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/marketing/maps` | `canonical` | `ambiguous-semantic-match` | `/creative/marketing` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/objects` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/marketing` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/objects` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/objects` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/marketing/sms-manager` | `implemented-uncontracted` | `likely-semantic-match` | `/creative/sms-manager` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/marketing/writers-room` | `implemented-uncontracted` | `likely-semantic-match` | `/creative/writers-room` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/media` | `implemented-uncontracted` | `likely-semantic-match` | `/creative/media` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/social-posts` | `implemented-uncontracted` | `likely-semantic-match` | `/creative/social-posts` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/swipe-file` | `implemented-uncontracted` | `likely-semantic-match` | `/creative/swipe-file` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/templates/ads` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/templates` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/templates/content` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/templates` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/templates/landers` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/templates` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/templates/library` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/templates` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/templates/lists` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/templates` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/templates/social` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/templates` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/tools/creative-builder` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/audiences/builder` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/tools/creative-builder` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/creative/studios/creative-builder` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |

## Source and interpretation notes

- `canonical` means the route is in the app's route contract.
- `compat-redirect` and `legacy-redirect` are indexed aliases, not distinct destination pages.
- `canonical-missing-contract` means the mounted page was inventoried without an app-local route contract.
- A Sandbox association can appear against more than one native route when the original match was ambiguous.
- Unresolved focused association targets: 0.

