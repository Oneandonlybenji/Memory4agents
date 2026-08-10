# Customer Success, Product, Legal, Tech, and Game Page Index

Date: 2026-07-16

Companion artifacts:
- [Sandbox-to-App Page Index](SANDBOX_TO_APP_PAGE_INDEX_2026-07-16.md)
- [`success-product-legal-tech-game-page-index-2026-07-16.md`](../../../Scrolls/checklists/success-product-legal-tech-game-page-index-2026-07-16.md)

## Purpose and proof boundary

This focused report reverses the main Sandbox crosswalk for five native apps. It lists every indexed native route, shows which Sandbox pages point to or resemble that route, and identifies native pages with no Sandbox association.

Explicit Sandbox redirects are authoritative. Exact matches are structural evidence. Semantic matches are inferred. Native-only routes are not automatically gaps, and this source inventory does not prove authenticated, backend, browser, or deployed runtime readiness.

## Executive inventory

| Surface | Canonical | Redirects | Inventory-only or missing-contract | Native rows | Rows with Sandbox association | Native-only rows | Sandbox association occurrences | Route source |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Customer Success | 8 | 2 | 0 | 10 | 2 | 8 | 2 | [apps/customer-success-app/src/app/route-contract.ts](../../../../apps/customer-success-app/src/app/route-contract.ts) |
| Product | 43 | 19 | 0 | 62 | 38 | 24 | 56 | [apps/product-app/src/app/route-contract.ts](../../../../apps/product-app/src/app/route-contract.ts) |
| Legal | 7 | 6 | 0 | 13 | 6 | 7 | 6 | [apps/legal-app/src/app/route-contract.ts](../../../../apps/legal-app/src/app/route-contract.ts) |
| Tech | 39 | 1 | 0 | 40 | 35 | 5 | 38 | [apps/tech-app/src/app/route-contract.ts](../../../../apps/tech-app/src/app/route-contract.ts) |
| Game | 1 | 0 | 0 | 1 | 0 | 1 | 0 | [apps/game-app/src/app/route-contract.ts](../../../../apps/game-app/src/app/route-contract.ts) |

## Strongest Sandbox evidence by native route

Each native route is counted once under its strongest association class.

| Surface | Authoritative redirect | Exact native path | Ambiguous exact | Likely semantic | Ambiguous semantic | No association |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Customer Success | 2 | 0 | 0 | 0 | 0 | 8 |
| Product | 0 | 32 | 0 | 0 | 6 | 24 |
| Legal | 6 | 0 | 0 | 0 | 0 | 7 |
| Tech | 1 | 18 | 1 | 15 | 0 | 5 |
| Game | 0 | 0 | 0 | 0 | 0 | 1 |

## Main findings

- **Customer Success:** 10 native route rows; 2 have at least one Sandbox association (2 authoritative, 0 exact-path, 0 inferred), leaving 8 native-only rows.
- **Product:** 62 native route rows; 38 have at least one Sandbox association (0 authoritative, 32 exact-path, 6 inferred), leaving 24 native-only rows.
- **Legal:** 13 native route rows; 6 have at least one Sandbox association (6 authoritative, 0 exact-path, 0 inferred), leaving 7 native-only rows.
- **Tech:** 40 native route rows; 35 have at least one Sandbox association (1 authoritative, 19 exact-path, 15 inferred), leaving 5 native-only rows.
- **Game:** 1 native route rows; 0 have at least one Sandbox association (0 authoritative, 0 exact-path, 0 inferred), leaving 1 native-only rows.
- Game is an explicit single-page `/game` preview contract; its optional catch-all returns 404 for unsupported deep links.
- Product and Tech contain the broadest Sandbox lineage. Legal and Customer Success have smaller but stronger explicit redirect handoffs.

## Focused source verification

| Surface or guard | Command | Result | Interpretation |
| --- | --- | --- | --- |
| Customer Success route contract | `bun test route-contract.test.ts` from `apps/customer-success-app/src/app` | 4 pass, 0 fail | Canonical routes, redirects, readiness coverage, and backend ownership are aligned. |
| Product route contract | `bun test route-contract.test.ts` from `apps/product-app/src/app` | 7 pass, 0 fail | Seeded authoring routes, the internal GL bridge, backend-owned routes, readiness, and redirects are explicitly classified. |
| Legal route contract | `bun test route-contract.test.ts` from `apps/legal-app/src/app` | 4 pass, 0 fail | Canonical routes, delegated document redirects, readiness coverage, and backend ownership are aligned. |
| Tech route contract | `bun test route-contract.test.ts` from `apps/tech-app/src/app` | 9 pass, 0 fail | Canonical routes, root redirect, readiness, hidden/deferred classification, and production-navigation exclusions are aligned. |
| Game route contract | `bun test route-contract.test.ts` from `apps/game-app/src/app` | 4 pass, 0 fail | The single preview route, manifest ownership, in-page navigation, and fail-closed deep links are aligned. |
| Shell manifest | `bun run quality:shell-manifest` | Passed; 12 apps checked | The five apps remain structurally represented in the shell manifest set. |

## Customer Success — complete native page inventory

| Native route | Kind | State | Source status | Strongest Sandbox evidence | Associated Sandbox routes |
| --- | --- | --- | --- | --- | --- |
| `/success` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/success/accounts` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/success/accounts/:accountId` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/success/client` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/success/client-portal` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/success/escalations` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/success/onboarding` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/success/overview` | `canonical` | `preview` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/dashboard/client-success` (authoritative-redirect) |
| `/success/portal` | `canonical` | `preview` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/dashboard/client` (authoritative-redirect) |
| `/success/renewals` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |

### Customer Success Sandbox association detail

| Sandbox route | Sandbox kind | Mapping class | Native target | Basis |
| --- | --- | --- | --- | --- |
| `/sandbox/dashboard/client` | `compat-redirect` | `authoritative-redirect` | `/success/portal` (canonical) | Sandbox route contract redirects to /success/portal. |
| `/sandbox/dashboard/client-success` | `compat-redirect` | `authoritative-redirect` | `/success/overview` (canonical) | Sandbox route contract redirects to /success/overview. |

## Product — complete native page inventory

| Native route | Kind | State | Source status | Strongest Sandbox evidence | Associated Sandbox routes |
| --- | --- | --- | --- | --- | --- |
| `/dashboard/product` | `legacy-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/dashboard/product` (exact-native-path) |
| `/factories/:id` | `legacy-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/factories/:id` (exact-native-path) |
| `/product` | `canonical` | `ready` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/products-page` (ambiguous-semantic-match)<br>`/sandbox/products/:id` (ambiguous-semantic-match)<br>`/sandbox/store/product/:id` (ambiguous-semantic-match)<br>`/sandbox/templates/products` (ambiguous-semantic-match) |
| `/product-overview` | `legacy-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/product-overview` (exact-native-path) |
| `/product/catalog` | `canonical` | `ready` | `contracted-and-wired` | `exact-native-path` | `/sandbox/product/catalog` (exact-native-path) |
| `/product/catalog-info/:id` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/product/catalog/:id` | `canonical` | `hidden` | `contracted-and-wired` | `exact-native-path` | `/sandbox/product/catalog/:id` (exact-native-path) |
| `/product/categories` | `canonical` | `ready` | `contracted-and-wired` | `exact-native-path` | `/sandbox/blog/categories` (ambiguous-semantic-match)<br>`/sandbox/product/categories` (exact-native-path) |
| `/product/costing` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/product/data-map` | `canonical` | `ready` | `contracted-and-wired` | `exact-native-path` | `/sandbox/data-room/data-map` (ambiguous-semantic-match)<br>`/sandbox/giant-stat-base/data-map` (ambiguous-semantic-match)<br>`/sandbox/management/crm-data-map` (ambiguous-semantic-match)<br>`/sandbox/product/data-map` (exact-native-path) |
| `/product/factories/:id` | `canonical` | `hidden` | `contracted-and-wired` | `none` | — |
| `/product/fields` | `canonical` | `ready` | `contracted-and-wired` | `exact-native-path` | `/sandbox/product/fields` (exact-native-path) |
| `/product/gl-postings` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/product/inventory` | `canonical` | `ready` | `contracted-and-wired` | `exact-native-path` | `/sandbox/product/inventory` (exact-native-path) |
| `/product/inventory/ledger` | `canonical` | `internal` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/ledger` (ambiguous-semantic-match) |
| `/product/inventory/movements` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/product/inventory/valuation` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/product/lending` | `canonical` | `ready` | `contracted-and-wired` | `exact-native-path` | `/sandbox/product/lending` (exact-native-path) |
| `/product/lots` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/product/management` | `canonical` | `ready` | `contracted-and-wired` | `exact-native-path` | `/sandbox/product/management` (exact-native-path)<br>`/sandbox/products-page` (ambiguous-semantic-match)<br>`/sandbox/products/:id` (ambiguous-semantic-match)<br>`/sandbox/store/product/:id` (ambiguous-semantic-match)<br>`/sandbox/templates/products` (ambiguous-semantic-match) |
| `/product/manufacturing` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/product/metrics` | `canonical` | `ready` | `contracted-and-wired` | `exact-native-path` | `/sandbox/metrics` (likely-semantic-match)<br>`/sandbox/product/metrics` (exact-native-path) |
| `/product/offers` | `canonical` | `ready` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/dashboard/offers` (ambiguous-semantic-match)<br>`/sandbox/offers` (ambiguous-semantic-match) |
| `/product/offers/create` | `canonical` | `ready` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/dashboard/offers` (ambiguous-semantic-match)<br>`/sandbox/offers` (ambiguous-semantic-match) |
| `/product/offers/manage` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/product/orders` | `canonical` | `ready` | `contracted-and-wired` | `exact-native-path` | `/sandbox/product/orders` (exact-native-path) |
| `/product/overview` | `canonical` | `ready` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/products-page` (ambiguous-semantic-match)<br>`/sandbox/products/:id` (ambiguous-semantic-match)<br>`/sandbox/store/product/:id` (ambiguous-semantic-match)<br>`/sandbox/templates/products` (ambiguous-semantic-match) |
| `/product/payment-processor` | `compat-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/product/payment-processor` (exact-native-path) |
| `/product/planning` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/product/planning/runs/:id` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/product/pricing` | `canonical` | `ready` | `contracted-and-wired` | `exact-native-path` | `/sandbox/product/pricing` (exact-native-path) |
| `/product/procurement` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/product/purchase-orders` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/product/purchase-orders/:id` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/product/purchase-orders/:id/receive` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/product/retail-locations/:id` | `canonical` | `hidden` | `contracted-and-wired` | `ambiguous-semantic-match` | `/sandbox/account-management/locations` (ambiguous-semantic-match)<br>`/sandbox/locations/:id` (ambiguous-semantic-match) |
| `/product/returns` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/product/returns/:id` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/product/review-management` | `legacy-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/product/reviews` | `canonical` | `ready` | `contracted-and-wired` | `exact-native-path` | `/sandbox/product/reviews` (exact-native-path) |
| `/product/reviews/moderation` | `canonical` | `hidden` | `contracted-and-wired` | `none` | — |
| `/product/schema` | `canonical` | `ready` | `contracted-and-wired` | `exact-native-path` | `/sandbox/product/schema` (exact-native-path) |
| `/product/seasonal-offers` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/product/seasonal-offers/:id` | `canonical` | `hidden` | `contracted-and-wired` | `none` | — |
| `/product/shipments/:id` | `canonical` | `hidden` | `contracted-and-wired` | `none` | — |
| `/product/sku/:id` | `canonical` | `hidden` | `contracted-and-wired` | `exact-native-path` | `/sandbox/product/sku/:id` (exact-native-path) |
| `/product/suppliers` | `canonical` | `ready` | `contracted-and-wired` | `exact-native-path` | `/sandbox/product/suppliers` (exact-native-path) |
| `/product/tools/ads-manager` | `compat-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/product/tools/ads-manager` (exact-native-path) |
| `/product/tools/agentic-builder` | `compat-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/product/tools/agentic-builder` (exact-native-path) |
| `/product/tools/automations-manager` | `compat-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/product/tools/automations-manager` (exact-native-path) |
| `/product/tools/lander-manager` | `compat-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/product/tools/lander-manager` (exact-native-path) |
| `/product/tools/list-manager` | `compat-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/product/tools/list-manager` (exact-native-path) |
| `/product/tools/post-manager` | `compat-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/product/tools/post-manager` (exact-native-path) |
| `/product/tools/workflow-builder` | `compat-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/product/tools/workflow-builder` (exact-native-path) |
| `/product/tools/workflow-logs` | `compat-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/product/tools/workflow-logs` (exact-native-path) |
| `/product/tools/workflows` | `compat-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/product/tools/workflows` (exact-native-path) |
| `/product/tracking` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/product/warehouses/:id` | `canonical` | `hidden` | `contracted-and-wired` | `none` | — |
| `/retail-locations/:id` | `legacy-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/retail-locations/:id` (exact-native-path) |
| `/reviews` | `legacy-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/reviews` (exact-native-path) |
| `/shipments/:id` | `legacy-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/shipments/:id` (exact-native-path) |
| `/warehouses/:id` | `legacy-redirect` | `redirect` | `contracted-redirect` | `exact-native-path` | `/sandbox/warehouses/:id` (exact-native-path) |

### Product Sandbox association detail

| Sandbox route | Sandbox kind | Mapping class | Native target | Basis |
| --- | --- | --- | --- | --- |
| `/sandbox/account-management/locations` | `canonical` | `ambiguous-semantic-match` | `/product/retail-locations/:id` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/blog/categories` | `canonical` | `ambiguous-semantic-match` | `/product/categories` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/dashboard/offers` | `canonical` | `ambiguous-semantic-match` | `/product/offers` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/dashboard/offers` | `canonical` | `ambiguous-semantic-match` | `/product/offers/create` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/dashboard/product` | `canonical` | `exact-native-path` | `/dashboard/product` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /dashboard/product. |
| `/sandbox/data-room/data-map` | `canonical` | `ambiguous-semantic-match` | `/product/data-map` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/factories/:id` | `canonical` | `exact-native-path` | `/factories/:id` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /factories/:id. |
| `/sandbox/giant-stat-base/data-map` | `canonical` | `ambiguous-semantic-match` | `/product/data-map` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/ledger` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/product/inventory/ledger` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/locations/:id` | `canonical` | `ambiguous-semantic-match` | `/product/retail-locations/:id` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/management/crm-data-map` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/product/data-map` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/metrics` | `implemented-uncontracted` | `likely-semantic-match` | `/product/metrics` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/offers` | `canonical` | `ambiguous-semantic-match` | `/product/offers` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/offers` | `canonical` | `ambiguous-semantic-match` | `/product/offers/create` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/product-overview` | `canonical` | `exact-native-path` | `/product-overview` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /product-overview. |
| `/sandbox/product/catalog` | `canonical` | `exact-native-path` | `/product/catalog` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/catalog. |
| `/sandbox/product/catalog/:id` | `canonical` | `exact-native-path` | `/product/catalog/:id` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/catalog/:id. |
| `/sandbox/product/categories` | `canonical` | `exact-native-path` | `/product/categories` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/categories. |
| `/sandbox/product/data-map` | `canonical` | `exact-native-path` | `/product/data-map` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/data-map. |
| `/sandbox/product/fields` | `canonical` | `exact-native-path` | `/product/fields` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/fields. |
| `/sandbox/product/inventory` | `canonical` | `exact-native-path` | `/product/inventory` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/inventory. |
| `/sandbox/product/lending` | `canonical` | `exact-native-path` | `/product/lending` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/lending. |
| `/sandbox/product/management` | `canonical` | `exact-native-path` | `/product/management` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/management. |
| `/sandbox/product/metrics` | `canonical` | `exact-native-path` | `/product/metrics` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/metrics. |
| `/sandbox/product/orders` | `canonical` | `exact-native-path` | `/product/orders` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/orders. |
| `/sandbox/product/payment-processor` | `implemented-uncontracted` | `exact-native-path` | `/product/payment-processor` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/payment-processor. |
| `/sandbox/product/pricing` | `canonical` | `exact-native-path` | `/product/pricing` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/pricing. |
| `/sandbox/product/reviews` | `canonical` | `exact-native-path` | `/product/reviews` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/reviews. |
| `/sandbox/product/schema` | `canonical` | `exact-native-path` | `/product/schema` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/schema. |
| `/sandbox/product/sku/:id` | `canonical` | `exact-native-path` | `/product/sku/:id` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/sku/:id. |
| `/sandbox/product/suppliers` | `canonical` | `exact-native-path` | `/product/suppliers` (canonical) | Removing the /sandbox prefix produces the indexed app path /product/suppliers. |
| `/sandbox/product/tools/ads-manager` | `canonical` | `exact-native-path` | `/product/tools/ads-manager` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/ads-manager. |
| `/sandbox/product/tools/agentic-builder` | `canonical` | `exact-native-path` | `/product/tools/agentic-builder` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/agentic-builder. |
| `/sandbox/product/tools/automations-manager` | `canonical` | `exact-native-path` | `/product/tools/automations-manager` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/automations-manager. |
| `/sandbox/product/tools/lander-manager` | `canonical` | `exact-native-path` | `/product/tools/lander-manager` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/lander-manager. |
| `/sandbox/product/tools/list-manager` | `canonical` | `exact-native-path` | `/product/tools/list-manager` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/list-manager. |
| `/sandbox/product/tools/post-manager` | `canonical` | `exact-native-path` | `/product/tools/post-manager` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/post-manager. |
| `/sandbox/product/tools/workflow-builder` | `canonical` | `exact-native-path` | `/product/tools/workflow-builder` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/workflow-builder. |
| `/sandbox/product/tools/workflow-logs` | `canonical` | `exact-native-path` | `/product/tools/workflow-logs` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/workflow-logs. |
| `/sandbox/product/tools/workflows` | `canonical` | `exact-native-path` | `/product/tools/workflows` (compat-redirect) | Removing the /sandbox prefix produces the indexed app path /product/tools/workflows. |
| `/sandbox/products-page` | `canonical` | `ambiguous-semantic-match` | `/product` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/products-page` | `canonical` | `ambiguous-semantic-match` | `/product/management` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/products-page` | `canonical` | `ambiguous-semantic-match` | `/product/overview` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/products/:id` | `canonical` | `ambiguous-semantic-match` | `/product` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/products/:id` | `canonical` | `ambiguous-semantic-match` | `/product/management` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/products/:id` | `canonical` | `ambiguous-semantic-match` | `/product/overview` (canonical) | Route-token similarity 1.00; inferred only, not an ownership contract. |
| `/sandbox/retail-locations/:id` | `canonical` | `exact-native-path` | `/retail-locations/:id` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /retail-locations/:id. |
| `/sandbox/reviews` | `canonical` | `exact-native-path` | `/reviews` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /reviews. |
| `/sandbox/shipments/:id` | `canonical` | `exact-native-path` | `/shipments/:id` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /shipments/:id. |
| `/sandbox/store/product/:id` | `canonical` | `ambiguous-semantic-match` | `/product` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/store/product/:id` | `canonical` | `ambiguous-semantic-match` | `/product/management` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/store/product/:id` | `canonical` | `ambiguous-semantic-match` | `/product/overview` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/templates/products` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/product` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/templates/products` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/product/management` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/templates/products` | `implemented-uncontracted` | `ambiguous-semantic-match` | `/product/overview` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/warehouses/:id` | `canonical` | `exact-native-path` | `/warehouses/:id` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /warehouses/:id. |

## Legal — complete native page inventory

| Native route | Kind | State | Source status | Strongest Sandbox evidence | Associated Sandbox routes |
| --- | --- | --- | --- | --- | --- |
| `/legal` | `canonical` | `ready` | `contracted-and-wired` | `none` | — |
| `/legal/compliance` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/compliance` (authoritative-redirect) |
| `/legal/contracts` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/contracts` (authoritative-redirect) |
| `/legal/contracts/new` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/contract-builder` (authoritative-redirect) |
| `/legal/contracts/preview` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/contract-preview` (authoritative-redirect) |
| `/legal/documents` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/legal/documents/:id` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/legal/documents/clause-library` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/legal/documents/compare` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/legal/documents/obligations` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/legal/documents/templates` | `compat-redirect` | `redirect` | `contracted-redirect` | `none` | — |
| `/legal/intellectual-property` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/intellectual-property` (authoritative-redirect) |
| `/legal/litigation` | `canonical` | `ready` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/litigation` (authoritative-redirect) |

### Legal Sandbox association detail

| Sandbox route | Sandbox kind | Mapping class | Native target | Basis |
| --- | --- | --- | --- | --- |
| `/sandbox/compliance` | `compat-redirect` | `authoritative-redirect` | `/legal/compliance` (canonical) | Sandbox route contract redirects to /legal/compliance. |
| `/sandbox/contract-builder` | `compat-redirect` | `authoritative-redirect` | `/legal/contracts/new` (canonical) | Sandbox route contract redirects to /legal/contracts/new. |
| `/sandbox/contract-preview` | `compat-redirect` | `authoritative-redirect` | `/legal/contracts/preview` (canonical) | Sandbox route contract redirects to /legal/contracts/preview. |
| `/sandbox/contracts` | `compat-redirect` | `authoritative-redirect` | `/legal/contracts` (canonical) | Sandbox route contract redirects to /legal/contracts. |
| `/sandbox/intellectual-property` | `compat-redirect` | `authoritative-redirect` | `/legal/intellectual-property` (canonical) | Sandbox route contract redirects to /legal/intellectual-property. |
| `/sandbox/litigation` | `compat-redirect` | `authoritative-redirect` | `/legal/litigation` (canonical) | Sandbox route contract redirects to /legal/litigation. |

## Tech — complete native page inventory

| Native route | Kind | State | Source status | Strongest Sandbox evidence | Associated Sandbox routes |
| --- | --- | --- | --- | --- | --- |
| `/` | `legacy-redirect` | `redirect` | `contracted-redirect` | `ambiguous-exact-path` | `/sandbox` (ambiguous-exact-path) |
| `/tech` | `canonical` | `preview` | `contracted-and-wired` | `authoritative-redirect` | `/sandbox/tech` (authoritative-redirect) |
| `/tech/agents/availability` | `canonical` | `internal` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/agents` (ambiguous-semantic-match)<br>`/sandbox/agents/availability` (likely-semantic-match) |
| `/tech/agents/commissions` | `canonical` | `internal` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/agents` (ambiguous-semantic-match)<br>`/sandbox/agents/commissions` (likely-semantic-match) |
| `/tech/agents/data-map` | `canonical` | `internal` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/agents/data-map` (likely-semantic-match) |
| `/tech/agents/directory` | `canonical` | `internal` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/agents` (ambiguous-semantic-match)<br>`/sandbox/agents/directory` (likely-semantic-match) |
| `/tech/agents/fields` | `canonical` | `internal` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/agents/fields` (likely-semantic-match) |
| `/tech/agents/metrics` | `canonical` | `internal` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/agents/metrics` (likely-semantic-match) |
| `/tech/agents/performance` | `canonical` | `internal` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/agents/performance` (likely-semantic-match) |
| `/tech/agents/quality` | `canonical` | `internal` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/agents/quality` (likely-semantic-match) |
| `/tech/agents/schedules` | `canonical` | `internal` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/agents/schedules` (likely-semantic-match) |
| `/tech/agents/schema` | `canonical` | `internal` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/agents/schema` (likely-semantic-match) |
| `/tech/agents/teams` | `canonical` | `internal` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/agents/teams` (likely-semantic-match) |
| `/tech/agents/training` | `canonical` | `internal` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/agents/training` (likely-semantic-match) |
| `/tech/api-docs` | `canonical` | `preview` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/api-docs` (exact-native-path) |
| `/tech/app-speed` | `canonical` | `internal` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/app-speed` (exact-native-path) |
| `/tech/automation-rules` | `canonical` | `hidden` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/automation-rules` (exact-native-path) |
| `/tech/cicd` | `canonical` | `internal` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/cicd` (exact-native-path) |
| `/tech/content-schemas` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/tech/database-management` | `canonical` | `hidden` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/database-management` (exact-native-path) |
| `/tech/datasets` | `canonical` | `hidden` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/datasets` (exact-native-path) |
| `/tech/debt` | `canonical` | `internal` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/debt` (exact-native-path) |
| `/tech/dns-handler` | `canonical` | `internal` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/dns-handler` (exact-native-path) |
| `/tech/docker-inventory` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |
| `/tech/events-manager` | `canonical` | `hidden` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/events-manager` (exact-native-path) |
| `/tech/extra-pages` | `canonical` | `internal` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/extra-pages` (likely-semantic-match) |
| `/tech/extra-sections` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |
| `/tech/hooks-management` | `canonical` | `internal` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/hooks-management` (likely-semantic-match) |
| `/tech/ide` | `canonical` | `hidden` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/ide` (exact-native-path) |
| `/tech/integration-manager` | `canonical` | `hidden` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/integration-manager` (exact-native-path) |
| `/tech/master-schema` | `canonical` | `internal` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/master-schema` (exact-native-path) |
| `/tech/modals` | `canonical` | `internal` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/modals` (exact-native-path) |
| `/tech/models` | `canonical` | `hidden` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/models` (exact-native-path) |
| `/tech/node-manager` | `canonical` | `hidden` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/node-manager` (exact-native-path) |
| `/tech/page-index` | `canonical` | `internal` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/page-index` (exact-native-path) |
| `/tech/responsive-demo` | `canonical` | `internal` | `contracted-and-wired` | `likely-semantic-match` | `/sandbox/responsive-demo` (likely-semantic-match) |
| `/tech/servers` | `canonical` | `hidden` | `contracted-and-wired` | `none` | — |
| `/tech/token-management` | `canonical` | `preview` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/token-management` (exact-native-path) |
| `/tech/unlinked-pages` | `canonical` | `internal` | `contracted-and-wired` | `exact-native-path` | `/sandbox/tech/unlinked-pages` (exact-native-path) |
| `/tech/workflow-builder` | `canonical` | `internal` | `contracted-and-wired` | `none` | — |

### Tech Sandbox association detail

| Sandbox route | Sandbox kind | Mapping class | Native target | Basis |
| --- | --- | --- | --- | --- |
| `/sandbox` | `canonical` | `ambiguous-exact-path` | `/` (legacy-redirect) | Removing the /sandbox prefix produces the indexed app path /. |
| `/sandbox/agents` | `canonical` | `ambiguous-semantic-match` | `/tech/agents/availability` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/agents` | `canonical` | `ambiguous-semantic-match` | `/tech/agents/commissions` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/agents` | `canonical` | `ambiguous-semantic-match` | `/tech/agents/directory` (canonical) | Route-token similarity 0.50; inferred only, not an ownership contract. |
| `/sandbox/agents/availability` | `implemented-uncontracted` | `likely-semantic-match` | `/tech/agents/availability` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/commissions` | `implemented-uncontracted` | `likely-semantic-match` | `/tech/agents/commissions` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/data-map` | `implemented-uncontracted` | `likely-semantic-match` | `/tech/agents/data-map` (canonical) | Route-token similarity 0.86; inferred only, not an ownership contract. |
| `/sandbox/agents/directory` | `implemented-uncontracted` | `likely-semantic-match` | `/tech/agents/directory` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/fields` | `implemented-uncontracted` | `likely-semantic-match` | `/tech/agents/fields` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/metrics` | `implemented-uncontracted` | `likely-semantic-match` | `/tech/agents/metrics` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/performance` | `implemented-uncontracted` | `likely-semantic-match` | `/tech/agents/performance` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/quality` | `implemented-uncontracted` | `likely-semantic-match` | `/tech/agents/quality` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/schedules` | `implemented-uncontracted` | `likely-semantic-match` | `/tech/agents/schedules` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/schema` | `implemented-uncontracted` | `likely-semantic-match` | `/tech/agents/schema` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/teams` | `implemented-uncontracted` | `likely-semantic-match` | `/tech/agents/teams` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/agents/training` | `implemented-uncontracted` | `likely-semantic-match` | `/tech/agents/training` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/extra-pages` | `implemented-uncontracted` | `likely-semantic-match` | `/tech/extra-pages` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/hooks-management` | `implemented-uncontracted` | `likely-semantic-match` | `/tech/hooks-management` (canonical) | Route-token similarity 0.67; inferred only, not an ownership contract. |
| `/sandbox/responsive-demo` | `implemented-uncontracted` | `likely-semantic-match` | `/tech/responsive-demo` (canonical) | Route-token similarity 0.80; inferred only, not an ownership contract. |
| `/sandbox/tech` | `compat-redirect` | `authoritative-redirect` | `/tech` (canonical) | Sandbox route contract redirects to /tech. |
| `/sandbox/tech/api-docs` | `implemented-uncontracted` | `exact-native-path` | `/tech/api-docs` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/api-docs. |
| `/sandbox/tech/app-speed` | `implemented-uncontracted` | `exact-native-path` | `/tech/app-speed` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/app-speed. |
| `/sandbox/tech/automation-rules` | `implemented-uncontracted` | `exact-native-path` | `/tech/automation-rules` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/automation-rules. |
| `/sandbox/tech/cicd` | `implemented-uncontracted` | `exact-native-path` | `/tech/cicd` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/cicd. |
| `/sandbox/tech/database-management` | `implemented-uncontracted` | `exact-native-path` | `/tech/database-management` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/database-management. |
| `/sandbox/tech/datasets` | `implemented-uncontracted` | `exact-native-path` | `/tech/datasets` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/datasets. |
| `/sandbox/tech/debt` | `implemented-uncontracted` | `exact-native-path` | `/tech/debt` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/debt. |
| `/sandbox/tech/dns-handler` | `implemented-uncontracted` | `exact-native-path` | `/tech/dns-handler` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/dns-handler. |
| `/sandbox/tech/events-manager` | `implemented-uncontracted` | `exact-native-path` | `/tech/events-manager` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/events-manager. |
| `/sandbox/tech/ide` | `implemented-uncontracted` | `exact-native-path` | `/tech/ide` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/ide. |
| `/sandbox/tech/integration-manager` | `implemented-uncontracted` | `exact-native-path` | `/tech/integration-manager` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/integration-manager. |
| `/sandbox/tech/master-schema` | `implemented-uncontracted` | `exact-native-path` | `/tech/master-schema` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/master-schema. |
| `/sandbox/tech/modals` | `implemented-uncontracted` | `exact-native-path` | `/tech/modals` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/modals. |
| `/sandbox/tech/models` | `implemented-uncontracted` | `exact-native-path` | `/tech/models` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/models. |
| `/sandbox/tech/node-manager` | `implemented-uncontracted` | `exact-native-path` | `/tech/node-manager` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/node-manager. |
| `/sandbox/tech/page-index` | `implemented-uncontracted` | `exact-native-path` | `/tech/page-index` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/page-index. |
| `/sandbox/tech/token-management` | `implemented-uncontracted` | `exact-native-path` | `/tech/token-management` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/token-management. |
| `/sandbox/tech/unlinked-pages` | `implemented-uncontracted` | `exact-native-path` | `/tech/unlinked-pages` (canonical) | Removing the /sandbox prefix produces the indexed app path /tech/unlinked-pages. |

## Game — complete native page inventory

| Native route | Kind | State | Source status | Strongest Sandbox evidence | Associated Sandbox routes |
| --- | --- | --- | --- | --- | --- |
| `/game` | `canonical` | `preview` | `contracted-and-wired` | `none` | — |

### Game Sandbox association detail

No Sandbox route in the current crosswalk targets or strongly matches this app.

## Source and interpretation notes

- `canonical` means the route is in the app's route contract.
- `compat-redirect` and `legacy-redirect` are indexed aliases, not distinct destination pages.
- `canonical-missing-contract` means the mounted page was inventoried without an app-local route contract.
- A Sandbox association can appear against more than one native route when the original match was ambiguous.
- Unresolved focused association targets: 0.

