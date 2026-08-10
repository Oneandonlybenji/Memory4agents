# CRM Sales Merge Plan

## Purpose

This document defines the recommended merge boundary for the CRM sales-related work and the order in which it should be carried over.

The goal is to merge the CRM-owned sales surface without accidentally pulling in unrelated chat, integration, People, or broader admin work.

## Current Recommendation

- Do not merge the full `crm_move_sales_pages` branch wholesale.
- Selectively carry over the CRM sales work in waves.
- Treat `Pipeline`, `Growth`, and `Content` as the primary sales merge boundary.
- Exclude `People` and most of `Ops` from the first sales merge.

## Branch Context

Relevant historical branch signals:

- `crm_move_sales_pages`
- `sales_airtable_integrations`
- `sales_punchlist`

The `crm_move_sales_pages` branch history shows a clean sales-to-CRM move early, then unrelated work later.

Relevant early commits:

- `e9ed1df` `moved doucment creation from sales base to crm base`
- `14775a48` `moved all sales pages to crm and styles in dark mode & checked routes`
- `5081b481` `cleaning up sales config // Removed sales support syntax`

After that point, the branch picks up unrelated work such as chatrooms, Ably, Twilio, Google Calendar, and Windows dev scripts. That is why selective carry-over is safer than a full branch merge.

## Merge Boundary

### Include

The sales merge should include these CRM workspaces:

- `Pipeline`
- `Growth`
- `Content`

This grouping is consistent across:

- `docs/analysis/crm-redesign-brief.md`
- `docs/analysis/crm-sitemap-wireframes.md`
- `apps/crm-tool/src/app/components/navigation.ts`
- `apps/crm-tool/src/app/crm-route-manifest.ts`
- `apps/crm-tool/src/app/crm-routes.ts`

### Exclude

Exclude these from the first sales merge:

- `People`
- `Research`
- `Integrations`
- `Data Enrichment`
- broader admin surfaces not directly needed for sales execution

Practical exclusions:

- `apps/crm-tool/src/app/pages/ContactsPage.tsx`
- `apps/crm-tool/src/app/pages/CompaniesPage.tsx`
- `apps/crm-tool/src/app/pages/AccountsPage.tsx`
- `apps/crm-tool/src/app/pages/PropertiesPage.tsx`
- `apps/crm-tool/src/app/pages/IntegrationsPage.tsx`
- `apps/crm-tool/src/app/pages/DataEnrichmentPage.tsx`
- `apps/crm-tool/src/app/pages/admin/analytics.tsx`
- `apps/crm-tool/src/app/pages/admin/notifications.tsx`
- `apps/crm-tool/src/app/pages/admin/ai-review.tsx`
- `apps/crm-tool/src/app/pages/pages/research/*`

## Important Constraint

There is no live `apps/sales-support` directory in the current working tree.

That means:

- CRM should be treated as the current owner of sales surfaces.
- Any old cleanup that assumes a live `sales-support` app should be applied manually and carefully.

## Merge Waves

## Wave 0: Foundation

This wave must land before any sales page wave.

### CRM core

- `apps/crm-tool/src/features/crm-core/context.tsx`
- `apps/crm-tool/src/features/crm-core/api.ts`
- `apps/crm-tool/src/features/crm-core/offline-data.ts`
- `apps/crm-tool/src/features/crm-core/mappers.ts`
- `apps/crm-tool/src/features/crm-core/config.ts`
- `apps/crm-tool/src/features/crm-core/current-user.tsx`

### Route and navigation shell

- `apps/crm-tool/src/app/crm-route-manifest.ts`
- `apps/crm-tool/src/app/crm-routes.ts`
- `apps/crm-tool/src/app/components/navigation.ts`
- `apps/crm-tool/src/app/crm-route-manifest.test.ts`

### Shared UI and helpers

- `apps/crm-tool/src/app/components/CrmPageKit.tsx`
- `apps/crm-tool/src/app/components/CrmDataTable.tsx`
- `apps/crm-tool/src/app/components/CrmLoadErrorState.tsx`
- `apps/crm-tool/src/app/components/CrmReadOnlyNotice.tsx`
- `apps/crm-tool/src/app/components/PaginationControls.tsx`
- `apps/crm-tool/src/app/hooks/usePagination.ts`
- `apps/crm-tool/src/utils/format.ts`
- `apps/crm-tool/src/utils/document-status.ts`

## Wave 1: Pipeline

### Pages

- `apps/crm-tool/src/app/pages/offers/OffersPage.tsx`
- `apps/crm-tool/src/app/pages/offers/NichesPage.tsx`
- `apps/crm-tool/src/app/pages/offers/shared.tsx`
- `apps/crm-tool/src/app/pages/details/OfferDetailPage.tsx`
- `apps/crm-tool/src/app/pages/admin/dashboard.tsx`

### Required support

- `apps/crm-tool/src/app/utils/offer-records.ts`
- `apps/crm-tool/src/app/utils/niche-records.ts`
- `apps/crm-tool/src/app/data/mock-offers.ts`
- `apps/crm-tool/src/app/models/offers.ts`
- `apps/crm-tool/src/app/data/admin/mock-analytics.ts`
- `apps/crm-tool/src/app/data/admin/mock-notifications.ts`
- `apps/crm-tool/src/app/data/crm/mock-renewals.ts`

### Notes

- `sales-dashboard` is not a standalone page implementation.
- `sales-dashboard` aliases `apps/crm-tool/src/app/pages/admin/dashboard.tsx`.
- `admin/dashboard` and `sales-dashboard` therefore need to be treated together.

## Wave 2: Growth

### Pages

- `apps/crm-tool/src/app/pages/ListsPage.tsx`
- `apps/crm-tool/src/app/pages/SegmentsPage.tsx`
- `apps/crm-tool/src/app/pages/TagsPage.tsx`
- `apps/crm-tool/src/app/pages/SuppressionPage.tsx`
- `apps/crm-tool/src/app/pages/FormsAndSurveysPage.tsx`
- `apps/crm-tool/src/app/pages/CalendarPage.tsx`
- `apps/crm-tool/src/app/pages/AutomationsPage.tsx`
- `apps/crm-tool/src/app/pages/PaymentLinksPage.tsx`

### Required support

- `apps/crm-tool/src/app/data/mock-lists.ts`
- `apps/crm-tool/src/app/models/lists.ts`
- `apps/crm-tool/src/app/data/mock-segments.ts`
- `apps/crm-tool/src/app/models/segments.ts`
- `apps/crm-tool/src/app/data/mock-forms-and-surveys.ts`
- `apps/crm-tool/src/app/models/forms-and-surveys.ts`
- `apps/crm-tool/src/app/data/mock-calendar.ts`
- `apps/crm-tool/src/app/models/calendar.ts`
- `apps/crm-tool/src/app/data/mock-automations.ts`
- `apps/crm-tool/src/app/models/automations.ts`
- `apps/crm-tool/src/app/data/mock-payment-links.ts`
- `apps/crm-tool/src/app/models/payment-links.ts`
- `apps/crm-tool/src/app/utils/mock-helpers-segments.ts`
- `apps/crm-tool/src/app/utils/mock-helpers-forms-and-surveys.ts`
- `apps/crm-tool/src/app/utils/mock-helpers-automations.ts`
- `apps/crm-tool/src/app/components/WorkflowBuilder/WorkflowBuilder.tsx`

## Wave 3: Content, smaller sub-slice first

This wave is the first practical content merge. It keeps the main sales workflow intact without forcing the largest content systems to land immediately.

### Pages

- `apps/crm-tool/src/app/pages/ScriptsPage.tsx`
- `apps/crm-tool/src/app/pages/documents/documents.tsx`
- `apps/crm-tool/src/app/pages/documents/document-editor.tsx`
- all remaining files under `apps/crm-tool/src/app/pages/documents/*`

### Required support

- `apps/crm-tool/src/app/data/mock-scripts.ts`
- `apps/crm-tool/src/app/models/scripts.ts`
- `apps/crm-tool/src/app/utils/mock-helpers-scripts.ts`
- `apps/crm-tool/src/app/data/documents/mock-documents.ts`
- `apps/crm-tool/src/app/models/documents/documents.ts`
- `apps/crm-tool/src/app/data/crm/mock-contacts.ts`
- `apps/crm-tool/src/app/data/crm/mock-templates.ts`
- `apps/crm-tool/src/app/data/crm/mock-clauses.ts`
- `apps/crm-tool/src/app/data/admin/tag-colors.ts`

## Wave 4: Content, large isolated systems

These are the largest self-contained content subsystems and are the easiest to defer into a second content merge if needed.

### Decks

Include:

- all files under `apps/crm-tool/src/app/pages/decks/*`
- all files under `apps/crm-tool/src/app/data/decks/*`
- `apps/crm-tool/src/app/models/decks/deck-categories.ts`
- `apps/crm-tool/src/app/models/decks/deck-creation.ts`
- `apps/crm-tool/src/app/models/decks/deck-detail.ts`
- `apps/crm-tool/src/app/models/decks/decks-list.ts`
- `apps/crm-tool/src/app/models/vsl-templates.ts`
- `apps/crm-tool/src/app/models/webinar-kits.ts`
- `apps/crm-tool/src/app/models/media-kits.ts`
- `apps/crm-tool/src/app/models/pitch-decks.ts`
- `apps/crm-tool/src/app/models/property-decks.ts`

### Lead magnets

Include:

- all files under `apps/crm-tool/src/app/pages/pages/lead-magnets/*`
- all files under `apps/crm-tool/src/app/data/lead-magnets/*`
- `apps/crm-tool/src/app/models/lead-magnets/lead-magnet-editor.ts`
- `apps/crm-tool/src/app/models/lead-magnets/lead-magnets.ts`
- all files under `apps/crm-tool/src/app/models/lead-magnets/subtypes/*`
- `apps/crm-tool/src/app/components/figma/ImageWithFallback.tsx`

## Do-Not-Split Rules

- Do not move any sales page without Wave 0.
- Do not move `AutomationsPage` without `WorkflowBuilder/WorkflowBuilder.tsx`.
- Do not move `OffersPage` or `NichesPage` without `offer-records.ts` and `niche-records.ts`.
- Do not move documents without both `data/crm/*` and `data/documents/*`.
- Do not move decks as partial page subsets.
- Do not move lead magnets as partial page subsets.

## Recommended Execution Order

For the first usable merge:

1. Wave 0
2. Wave 1
3. Wave 2
4. Wave 3

For the second content-heavy merge:

5. Wave 4

## Highest-Risk Conflict Areas

- route registration drift between:
  - `apps/crm-tool/src/app/crm-route-manifest.ts`
  - `apps/crm-tool/src/app/crm-routes.ts`
  - `apps/crm-tool/src/app/components/navigation.ts`
- `sales-dashboard` versus `admin/dashboard` aliasing
- the CRM core context and mapper layer
- content subtree imports, especially:
  - `documents`
  - `decks`
  - `lead-magnets`
- shared format helper drift:
  - `apps/crm-tool/src/utils/format.ts`
  - `apps/crm-tool/src/app/utils/format.ts`

## Bottom Line

If the goal is the smallest safe CRM sales merge:

- merge `Pipeline`
- merge `Growth`
- merge `Content` through documents and scripts first
- defer decks and lead magnets if needed
- do not include People, Research, Integrations, or broader admin in the first pass
