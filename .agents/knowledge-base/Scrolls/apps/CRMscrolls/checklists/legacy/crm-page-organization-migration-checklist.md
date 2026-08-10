# CRM Page Organization Migration Checklist

## Goal

Turn the current CRM page layer into a workspace-owned, predictable structure that matches the sitemap defined in [crm-sitemap-wireframes.md](crm-sitemap-wireframes.md).

This checklist maps:

- current routes
- current page files
- canonical workspace ownership
- proposed target file locations
- cleanup work for aliases, tests, and orphan files

## Verified Current State

- The intended six-workspace IA already exists in the sitemap doc and the runtime nav:
  - `Home`
  - `People`
  - `Pipeline`
  - `Growth`
  - `Content`
  - `Ops`
- The runtime route manifest currently ships 76 route entries including `*`.
- Current route volume by workspace is uneven:
  - `Home`: 2
  - `People`: 7
  - `Pipeline`: 5
  - `Growth`: 8
  - `Content`: 33
  - `Ops`: 20
- Structural problems to fix during migration:
  - dashboard page lives in `components/` instead of `pages/`
  - duplicate aliases exist for dashboard, notifications, AI review, and sales dashboard
  - `apps/crm-tool/src/app/pages/pages/...` is an accidental extra nesting level
  - page naming is inconsistent (`Scripts` in sitemap, `Training` in labels/nav)
  - the sitemap mentions account detail, but no `accounts/:accountId` route or file exists
  - `GrowthToolsPage.tsx` is not routed anywhere
  - `crm-route-manifest.test.ts` is already stale and misses the shipped `/lists` route

## Target Principles

- Every routed page belongs to exactly one workspace.
- Every user-facing concept has one canonical route.
- Legacy aliases redirect to the canonical route and do not carry their own page definition long-term.
- Workspace folders own their pages.
- Module-local subviews live under their parent module folder.
- Navigation, labels, command palette targets, and route helpers should all come from one canonical registry.

## Proposed Target File Structure

```text
apps/crm-tool/src/app/pages/
  home/
    DashboardPage.tsx
  people/
    contacts/
      ContactsPage.tsx
      ContactDetailPage.tsx
    companies/
      CompaniesPage.tsx
      CompanyDetailPage.tsx
    accounts/
      AccountsPage.tsx
      AccountDetailPage.tsx            # add only if kept in sitemap
    properties/
      PropertiesPage.tsx
      PropertyDetailPage.tsx
  pipeline/
    offers/
      OffersPage.tsx
      OfferDetailPage.tsx
      shared.tsx
    niches/
      NichesPage.tsx
    sales-dashboard/
      SalesDashboardPage.tsx
  growth/
    lists/
      ListsPage.tsx
    segments/
      SegmentsPage.tsx
    tags/
      TagsPage.tsx
    suppression/
      SuppressionPage.tsx
    forms/
      FormsAndSurveysPage.tsx
    calendars/
      CalendarPage.tsx
    automations/
      AutomationsPage.tsx
    payment-links/
      PaymentLinksPage.tsx
  content/
    scripts/
      ScriptsPage.tsx
    documents/
      DocumentsPage.tsx
      DocumentEditorPage.tsx
      DocumentDetailPage.tsx
      DocumentSignPage.tsx
      BulkSendPage.tsx
      DocumentTemplatesPage.tsx
      DocumentContactsPage.tsx
      DocumentRenewalsPage.tsx
      ClauseLibraryPage.tsx
      ObligationsPage.tsx
      DocumentComparePage.tsx
      document-editor-data.ts
      document-editor.css
    decks/
      DecksPage.tsx
      DeckDetailPage.tsx
      DeckAnalyticsPage.tsx
      DeckCreationPage.tsx
      DeckCategoriesPage.tsx
      VSLTemplatesPage.tsx
      WebinarKitsPage.tsx
      PropertyDecksPage.tsx
      MediaKitsPage.tsx
      PitchDecksPage.tsx
    lead-magnets/
      LeadMagnetsPage.tsx
      LeadMagnetDetailPage.tsx
      LeadMagnetEditorPage.tsx
      LeadMagnetAnalyticsPage.tsx
      LeadMagnetCategoriesPage.tsx
      subtypes/
        LeadMagnetEbooksPage.tsx
        LeadMagnetChecklistsPage.tsx
        LeadMagnetWhitepapersPage.tsx
        LeadMagnetTemplatesPage.tsx
        LeadMagnetWebinarsPage.tsx
        LeadMagnetToolkitsPage.tsx
  ops/
    integrations/
      IntegrationsPage.tsx
    enrichment/
      DataEnrichmentPage.tsx
    analytics/
      AnalyticsPage.tsx
    ai-review/
      AIReviewPage.tsx
    notifications/
      NotificationsPage.tsx
    brand-themes/
      BrandThemesPage.tsx
    settings/
      SettingsPage.tsx
    research/
      companies/
        CompanyResearchPage.tsx
        CompanyResearchDetailPage.tsx
        company-research-data.ts
      users/
        UserResearchPage.tsx
        UserResearchDetailPage.tsx
      teams/
        TeamResearchPage.tsx
      competitors/
        CompetitorResearchPage.tsx
      customers/
        CustomerResearchPage.tsx
      market/
        MarketResearchPage.tsx
      counter-surveillance/
        CounterSurveillancePage.tsx
      property/
        PropertyResearchPage.tsx
      investors/
        InvestorResearchPage.tsx
      packages/contracts/
        ResearchTemplate.tsx
```

## Phase 0: Lock Decisions Before Moving Code

- [ ] Confirm `Scripts` is the canonical label, or rename the sitemap to `Training` and keep the current nav copy.
- [ ] Confirm `Lists` remains a first-class Growth route at `/lists`.
- [ ] Confirm whether account detail stays in scope.
  - If yes, add `/accounts/:accountId` and a detail page.
  - If no, remove account detail from the sitemap.
- [ ] Confirm the canonical route for signing.
  - Recommended: move from `/sign/:id` to `/documents/:id/sign`.
- [ ] Confirm whether `/admin/analytics` and `/admin/brand-themes` stay under the `admin` path or are flattened.
  - Recommended for this migration: keep their current paths to reduce churn.

## Phase 1: Introduce a Canonical Route Registry

- [ ] Replace the flat route list in `apps/crm-tool/src/app/crm-route-manifest.ts` with grouped route definitions by workspace.
- [ ] Add metadata per route:
  - `workspace`
  - `label`
  - `canonical`
  - `aliases`
  - `localNavGroup`
- [ ] Make `apps/crm-tool/src/app/crm-routes.ts` derive its helpers from the same registry.
- [ ] Make `apps/crm-tool/src/app/components/navigation.ts` consume the registry instead of redefining ownership separately.
- [ ] Keep one place for route labels; remove label duplication from `createCrmPageLabels`.
- [ ] Add redirect support for legacy aliases before removing duplicate page registrations.

## Phase 2: Route And File Mapping

### Home

- [ ] `dashboard-index` (`/`)
  Current file: `apps/crm-tool/src/app/components/Dashboard.tsx`
  Target workspace: `Home`
  Target route: `/`
  Target file: `apps/crm-tool/src/app/pages/home/DashboardPage.tsx`
  Action: move route-owned page code out of `components/`; keep reusable dashboard widgets under `components/dashboard/` if needed.

- [ ] `dashboard` (`/dashboard`)
  Current file: `apps/crm-tool/src/app/components/Dashboard.tsx`
  Target workspace: `Home`
  Target route: legacy alias only
  Target file: no dedicated file
  Action: redirect `/dashboard` to `/`, then remove the duplicate route module.

- [ ] Add non-route dashboard panels only if needed later.
  Suggested scope: `Activity Feed` and `Sync Status` remain dashboard panels, not standalone routes in this migration.

### People

- [ ] `contacts` (`/contacts`)
  Current file: `apps/crm-tool/src/app/pages/ContactsPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/people/contacts/ContactsPage.tsx`

- [ ] `contact-detail` (`/contacts/:contactId`)
  Current file: `apps/crm-tool/src/app/pages/details/ContactDetailPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/people/contacts/ContactDetailPage.tsx`

- [ ] `companies` (`/companies`)
  Current file: `apps/crm-tool/src/app/pages/CompaniesPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/people/companies/CompaniesPage.tsx`

- [ ] `company-detail` (`/companies/:companyId`)
  Current file: `apps/crm-tool/src/app/pages/details/CompanyDetailPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/people/companies/CompanyDetailPage.tsx`

- [ ] `accounts` (`/accounts`)
  Current file: `apps/crm-tool/src/app/pages/AccountsPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/people/accounts/AccountsPage.tsx`
  Action: decide whether to add `AccountDetailPage.tsx` in the same folder.

- [ ] `properties` (`/properties`)
  Current file: `apps/crm-tool/src/app/pages/PropertiesPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/people/properties/PropertiesPage.tsx`

- [ ] `property-detail` (`/properties/:propertyId`)
  Current file: `apps/crm-tool/src/app/pages/details/PropertyDetailPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/people/properties/PropertyDetailPage.tsx`

### Pipeline

- [ ] `offers` (`/offers`)
  Current file: `apps/crm-tool/src/app/pages/offers/OffersPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/pipeline/offers/OffersPage.tsx`

- [ ] `offer-detail` (`/offers/:offerId`)
  Current file: `apps/crm-tool/src/app/pages/details/OfferDetailPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/pipeline/offers/OfferDetailPage.tsx`

- [ ] `niches` (`/niches`)
  Current file: `apps/crm-tool/src/app/pages/offers/NichesPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/pipeline/niches/NichesPage.tsx`

- [ ] `sales-dashboard` (`/sales-dashboard`)
  Current file: `apps/crm-tool/src/app/pages/admin/dashboard.tsx`
  Target file: `apps/crm-tool/src/app/pages/pipeline/sales-dashboard/SalesDashboardPage.tsx`
  Action: make `/sales-dashboard` the only canonical pipeline dashboard route.

- [ ] `admin-dashboard` (`/admin/dashboard`)
  Current file: `apps/crm-tool/src/app/pages/admin/dashboard.tsx`
  Target route: legacy alias only
  Target file: no dedicated file
  Action: redirect to `/sales-dashboard`, then delete the duplicate route registration.

- [ ] Move pipeline helper file.
  Current file: `apps/crm-tool/src/app/pages/offers/shared.tsx`
  Target file: `apps/crm-tool/src/app/pages/pipeline/offers/shared.tsx`

### Growth

- [ ] `lists` (`/lists`)
  Current file: `apps/crm-tool/src/app/pages/ListsPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/growth/lists/ListsPage.tsx`
  Action: treat as a first-class Growth page unless product explicitly folds it into Offers.

- [ ] `segments` (`/segments`)
  Current file: `apps/crm-tool/src/app/pages/SegmentsPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/growth/segments/SegmentsPage.tsx`

- [ ] `tags` (`/tags`)
  Current file: `apps/crm-tool/src/app/pages/TagsPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/growth/tags/TagsPage.tsx`

- [ ] `suppression` (`/suppression`)
  Current file: `apps/crm-tool/src/app/pages/SuppressionPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/growth/suppression/SuppressionPage.tsx`

- [ ] `forms` (`/forms`)
  Current file: `apps/crm-tool/src/app/pages/FormsAndSurveysPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/growth/forms/FormsAndSurveysPage.tsx`

- [ ] `calendars` (`/calendars`)
  Current file: `apps/crm-tool/src/app/pages/CalendarPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/growth/calendars/CalendarPage.tsx`

- [ ] `automations` (`/automations`)
  Current file: `apps/crm-tool/src/app/pages/AutomationsPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/growth/automations/AutomationsPage.tsx`

- [ ] `payment-links` (`/payment-links`)
  Current file: `apps/crm-tool/src/app/pages/PaymentLinksPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/growth/payment-links/PaymentLinksPage.tsx`

- [ ] Resolve the orphan growth page.
  Current file: `apps/crm-tool/src/app/pages/GrowthToolsPage.tsx`
  Target action: either:
  - fold into one of the routed Growth modules, or
  - move to `apps/crm-tool/src/app/pages/_archive/GrowthToolsPage.tsx`, or
  - delete if obsolete

### Content: Scripts

- [ ] `scripts` (`/scripts`)
  Current file: `apps/crm-tool/src/app/pages/ScriptsPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/scripts/ScriptsPage.tsx`
  Action: align label across sitemap, nav, page labels, and command palette.

### Content: Documents

- [ ] `documents` (`/documents`)
  Current file: `apps/crm-tool/src/app/pages/documents/documents.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/documents/DocumentsPage.tsx`

- [ ] `document-new` (`/documents/new`)
  Current file: `apps/crm-tool/src/app/pages/documents/document-editor.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/documents/DocumentEditorPage.tsx`

- [ ] `document-bulk` (`/documents/bulk`)
  Current file: `apps/crm-tool/src/app/pages/documents/bulk-send.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/documents/BulkSendPage.tsx`

- [ ] `document-templates` (`/documents/templates`)
  Current file: `apps/crm-tool/src/app/pages/documents/templates.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/documents/DocumentTemplatesPage.tsx`

- [ ] `document-contacts` (`/documents/contacts`)
  Current file: `apps/crm-tool/src/app/pages/documents/contacts.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/documents/DocumentContactsPage.tsx`

- [ ] `document-renewals` (`/documents/renewals`)
  Current file: `apps/crm-tool/src/app/pages/documents/renewals.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/documents/DocumentRenewalsPage.tsx`

- [ ] `document-clause-library` (`/documents/clause-library`)
  Current file: `apps/crm-tool/src/app/pages/documents/clause-library.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/documents/ClauseLibraryPage.tsx`

- [ ] `document-obligations` (`/documents/obligations`)
  Current file: `apps/crm-tool/src/app/pages/documents/obligations.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/documents/ObligationsPage.tsx`

- [ ] `document-compare` (`/documents/compare`)
  Current file: `apps/crm-tool/src/app/pages/documents/compare.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/documents/DocumentComparePage.tsx`

- [ ] `document-detail` (`/documents/:id`)
  Current file: `apps/crm-tool/src/app/pages/documents/document-detail.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/documents/DocumentDetailPage.tsx`

- [ ] `sign` (`/sign/:id`)
  Current file: `apps/crm-tool/src/app/pages/documents/sign.tsx`
  Target route: `/documents/:id/sign`
  Target file: `apps/crm-tool/src/app/pages/content/documents/DocumentSignPage.tsx`
  Action: add redirect from `/sign/:id` to the canonical route after migration.

- [ ] Move document editor support files with the module.
  Current files:
  - `apps/crm-tool/src/app/pages/documents/document-editor-data.ts`
  - `apps/crm-tool/src/app/pages/documents/document-editor.css`
  Target files:
  - `apps/crm-tool/src/app/pages/content/documents/document-editor-data.ts`
  - `apps/crm-tool/src/app/pages/content/documents/document-editor.css`

### Content: Decks

- [ ] `decks` (`/decks`)
  Current file: `apps/crm-tool/src/app/pages/decks/decks-list.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/decks/DecksPage.tsx`

- [ ] `deck-analytics` (`/decks/analytics`)
  Current file: `apps/crm-tool/src/app/pages/decks/deck-analytics.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/decks/DeckAnalyticsPage.tsx`

- [ ] `deck-new` (`/decks/new`)
  Current file: `apps/crm-tool/src/app/pages/decks/deck-creation.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/decks/DeckCreationPage.tsx`

- [ ] `deck-categories` (`/decks/categories`)
  Current file: `apps/crm-tool/src/app/pages/decks/deck-categories.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/decks/DeckCategoriesPage.tsx`

- [ ] `deck-vsl-templates` (`/decks/vsl-templates`)
  Current file: `apps/crm-tool/src/app/pages/decks/vsl-templates.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/decks/VSLTemplatesPage.tsx`

- [ ] `deck-webinar-kits` (`/decks/webinar-kits`)
  Current file: `apps/crm-tool/src/app/pages/decks/webinar-kits.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/decks/WebinarKitsPage.tsx`

- [ ] `deck-property-decks` (`/decks/property-decks`)
  Current file: `apps/crm-tool/src/app/pages/decks/property-decks.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/decks/PropertyDecksPage.tsx`

- [ ] `deck-media-kits` (`/decks/media-kits`)
  Current file: `apps/crm-tool/src/app/pages/decks/media-kits.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/decks/MediaKitsPage.tsx`

- [ ] `deck-pitch-decks` (`/decks/pitch-decks`)
  Current file: `apps/crm-tool/src/app/pages/decks/pitch-decks.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/decks/PitchDecksPage.tsx`

- [ ] `deck-detail` (`/decks/:id`)
  Current file: `apps/crm-tool/src/app/pages/decks/deck-detail.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/decks/DeckDetailPage.tsx`

### Content: Lead Magnets

- [ ] `lead-magnets` (`/lead-magnets`)
  Current file: `apps/crm-tool/src/app/pages/pages/lead-magnets/lead-magnets.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/lead-magnets/LeadMagnetsPage.tsx`

- [ ] `lead-magnet-analytics` (`/lead-magnets/analytics`)
  Current file: `apps/crm-tool/src/app/pages/pages/lead-magnets/lead-magnet-analytics.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/lead-magnets/LeadMagnetAnalyticsPage.tsx`

- [ ] `lead-magnet-new` (`/lead-magnets/new`)
  Current file: `apps/crm-tool/src/app/pages/pages/lead-magnets/lead-magnet-editor.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/lead-magnets/LeadMagnetEditorPage.tsx`

- [ ] `lead-magnet-categories` (`/lead-magnets/categories`)
  Current file: `apps/crm-tool/src/app/pages/pages/lead-magnets/lead-magnet-categories.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/lead-magnets/LeadMagnetCategoriesPage.tsx`

- [ ] `lead-magnet-ebooks` (`/lead-magnets/ebooks`)
  Current file: `apps/crm-tool/src/app/pages/pages/lead-magnets/subtypes/lm-ebooks.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/lead-magnets/subtypes/LeadMagnetEbooksPage.tsx`

- [ ] `lead-magnet-checklists` (`/lead-magnets/checklists`)
  Current file: `apps/crm-tool/src/app/pages/pages/lead-magnets/subtypes/lm-checklists.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/lead-magnets/subtypes/LeadMagnetChecklistsPage.tsx`

- [ ] `lead-magnet-whitepapers` (`/lead-magnets/whitepapers`)
  Current file: `apps/crm-tool/src/app/pages/pages/lead-magnets/subtypes/lm-whitepapers.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/lead-magnets/subtypes/LeadMagnetWhitepapersPage.tsx`

- [ ] `lead-magnet-templates` (`/lead-magnets/templates`)
  Current file: `apps/crm-tool/src/app/pages/pages/lead-magnets/subtypes/lm-templates.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/lead-magnets/subtypes/LeadMagnetTemplatesPage.tsx`

- [ ] `lead-magnet-webinars` (`/lead-magnets/webinars`)
  Current file: `apps/crm-tool/src/app/pages/pages/lead-magnets/subtypes/lm-webinars.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/lead-magnets/subtypes/LeadMagnetWebinarsPage.tsx`

- [ ] `lead-magnet-toolkits` (`/lead-magnets/toolkits`)
  Current file: `apps/crm-tool/src/app/pages/pages/lead-magnets/subtypes/lm-toolkits.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/lead-magnets/subtypes/LeadMagnetToolkitsPage.tsx`

- [ ] `lead-magnet-detail` (`/lead-magnets/:id`)
  Current file: `apps/crm-tool/src/app/pages/pages/lead-magnets/lead-magnet-detail.tsx`
  Target file: `apps/crm-tool/src/app/pages/content/lead-magnets/LeadMagnetDetailPage.tsx`

### Ops: Core

- [ ] `integrations` (`/integrations`)
  Current file: `apps/crm-tool/src/app/pages/IntegrationsPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/integrations/IntegrationsPage.tsx`

- [ ] `enrichment` (`/enrichment`)
  Current file: `apps/crm-tool/src/app/pages/DataEnrichmentPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/enrichment/DataEnrichmentPage.tsx`

- [ ] `admin-analytics` (`/admin/analytics`)
  Current file: `apps/crm-tool/src/app/pages/admin/analytics.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/analytics/AnalyticsPage.tsx`

- [ ] `notifications` (`/notifications`)
  Current file: `apps/crm-tool/src/app/pages/admin/notifications.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/notifications/NotificationsPage.tsx`
  Action: make `/notifications` canonical.

- [ ] `admin-notifications` (`/admin/notifications`)
  Current file: `apps/crm-tool/src/app/pages/admin/notifications.tsx`
  Target route: legacy alias only
  Target file: no dedicated file
  Action: redirect to `/notifications`, then remove duplicate route registration.

- [ ] `ai-review` (`/ai-review`)
  Current file: `apps/crm-tool/src/app/pages/admin/ai-review.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/ai-review/AIReviewPage.tsx`
  Action: make `/ai-review` canonical.

- [ ] `admin-ai-review` (`/admin/ai-review`)
  Current file: `apps/crm-tool/src/app/pages/admin/ai-review.tsx`
  Target route: legacy alias only
  Target file: no dedicated file
  Action: redirect to `/ai-review`, then remove duplicate route registration.

- [ ] `admin-brand-themes` (`/admin/brand-themes`)
  Current file: `apps/crm-tool/src/app/pages/admin/brand-themes.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/brand-themes/BrandThemesPage.tsx`

- [ ] `settings` (`/settings`)
  Current file: `apps/crm-tool/src/app/pages/SettingsPage.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/settings/SettingsPage.tsx`

### Ops: Research

- [ ] `research-users` (`/research/users`)
  Current file: `apps/crm-tool/src/app/pages/pages/research/user-research.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/research/users/UserResearchPage.tsx`

- [ ] `research-user-detail` (`/research/users/:id`)
  Current file: `apps/crm-tool/src/app/pages/pages/research/user-research-detail.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/research/users/UserResearchDetailPage.tsx`

- [ ] `research-companies` (`/research/companies`)
  Current file: `apps/crm-tool/src/app/pages/pages/research/company-research.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/research/companies/CompanyResearchPage.tsx`

- [ ] `research-company-detail` (`/research/companies/:id`)
  Current file: `apps/crm-tool/src/app/pages/pages/research/company-research-detail.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/research/companies/CompanyResearchDetailPage.tsx`

- [ ] `research-teams` (`/research/teams`)
  Current file: `apps/crm-tool/src/app/pages/pages/research/team-research.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/research/teams/TeamResearchPage.tsx`

- [ ] `research-competitors` (`/research/competitors`)
  Current file: `apps/crm-tool/src/app/pages/pages/research/competitor-research.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/research/competitors/CompetitorResearchPage.tsx`

- [ ] `research-customers` (`/research/customers`)
  Current file: `apps/crm-tool/src/app/pages/pages/research/customer-research.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/research/customers/CustomerResearchPage.tsx`

- [ ] `research-market` (`/research/market`)
  Current file: `apps/crm-tool/src/app/pages/pages/research/market-research.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/research/market/MarketResearchPage.tsx`

- [ ] `research-counter-surveillance` (`/research/counter-surveillance`)
  Current file: `apps/crm-tool/src/app/pages/pages/research/counter-surveillance.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/research/counter-surveillance/CounterSurveillancePage.tsx`

- [ ] `research-property` (`/research/property`)
  Current file: `apps/crm-tool/src/app/pages/pages/research/property-research.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/research/property/PropertyResearchPage.tsx`

- [ ] `research-investors` (`/research/investors`)
  Current file: `apps/crm-tool/src/app/pages/pages/research/investor-research.tsx`
  Target file: `apps/crm-tool/src/app/pages/ops/research/investors/InvestorResearchPage.tsx`

- [ ] Move research support files with the module.
  Current files:
  - `apps/crm-tool/src/app/pages/pages/research/company-research-data.ts`
  - `apps/crm-tool/src/app/pages/pages/research/research-template.tsx`
  Target files:
  - `apps/crm-tool/src/app/pages/ops/research/companies/company-research-data.ts`
  - `apps/crm-tool/src/app/pages/ops/research/packages/contracts/ResearchTemplate.tsx`

### Shared Error Route

- [ ] `not-found` (`*`)
  Current file: `apps/crm-tool/src/app/components/NotFound.tsx`
  Target file: either keep in `components/` or move to `apps/crm-tool/src/app/pages/NotFoundPage.tsx`
  Action: decide whether the not-found page should be treated as a page or a pure shared component.

## Phase 3: Local Navigation Cleanup

- [ ] Keep sidebar items limited to workspace entry points and core module pages.
- [ ] Treat these as local content views, not top-level sidebar destinations:
  - `documents/new`
  - `documents/bulk`
  - `documents/templates`
  - `documents/contacts`
  - `documents/renewals`
  - `documents/clause-library`
  - `documents/obligations`
  - `documents/compare`
  - `decks/analytics`
  - `decks/new`
  - `decks/categories`
  - all deck subtype pages
  - `lead-magnets/analytics`
  - `lead-magnets/new`
  - `lead-magnets/categories`
  - all lead magnet subtype pages
- [ ] Add module-local tabs, segmented controls, or subnav within:
  - Documents
  - Decks
  - Lead Magnets
  - Research
- [ ] Keep mobile bottom nav aligned with the six-workspace model already implemented.

## Phase 4: Alias Removal And Redirects

- [ ] Redirect `/dashboard` -> `/`
- [ ] Redirect `/admin/dashboard` -> `/sales-dashboard`
- [ ] Redirect `/admin/notifications` -> `/notifications`
- [ ] Redirect `/admin/ai-review` -> `/ai-review`
- [ ] Redirect `/sign/:id` -> `/documents/:id/sign` if the sign route is moved
- [ ] Remove duplicate route entries after redirects are in place and monitored

## Phase 5: Tests And Observability

- [ ] Update `apps/crm-tool/src/app/crm-route-manifest.test.ts` to match the real route list.
  Immediate fix needed: add the missing `lists` entry.
- [ ] Decide whether the lazy-load test should:
  - run through the app bundler with path alias support, or
  - be reduced to a manifest smoke test only
- [ ] Add redirect coverage for all legacy aliases.
- [ ] Add a route-registry snapshot test once the registry is grouped by workspace.
- [ ] Verify navigation telemetry still reports canonical paths after redirects.

## Suggested Execution Order

1. Lock Phase 0 decisions.
2. Introduce a grouped canonical route registry.
3. Add redirects for aliases without moving files yet.
4. Move files workspace by workspace:
   - Home
   - People
   - Pipeline
   - Growth
   - Content
   - Ops
5. Update local navigation inside Content and Research modules.
6. Remove duplicate route definitions and stale imports.
7. Refresh tests, telemetry, and labels.

## Definition Of Done

- All routed pages live under workspace-owned folders.
- `pages/pages/...` no longer exists.
- No page route imports a route-owned page component from `components/`.
- Every alias is either redirected or deleted.
- Navigation labels match the sitemap.
- The route manifest, route helpers, page labels, sidebar, and mobile nav all read from the same canonical source.
- Tests cover the shipped route list and redirect behavior.
