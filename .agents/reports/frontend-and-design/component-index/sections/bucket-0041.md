<!-- bucket 0041 -->

#### apps/crm-app/src/features/manager/pages

### ManagerRouteGate
- **Path:** `apps/crm-app/src/features/manager/pages/ManagerRouteGate.tsx`
- **Kind:** react
- **Purpose:** Gates its children behind manager/admin/owner access; renders an "access required" card with a link to the Team page when the current user lacks manager access.
- **Props:** `{ children: ReactNode; surface: string }`
- **Variants/State:** — (reads session via hook)
- **Uses:** `useCrmCurrentUser`, `hasCrmManagerAccess`, lucide icons, react-router `Link`

### ManagerAnalyticsPage
- **Path:** `apps/crm-app/src/features/manager/pages/analytics.tsx`
- **Kind:** page-level
- **Purpose:** Wraps the admin AnalyticsPage with the ManagerRouteGate and manager-specific title/description.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AnalyticsPage` (admin), `ManagerRouteGate`

### ManagerDashboardPage
- **Path:** `apps/crm-app/src/features/manager/pages/dashboard.tsx`
- **Kind:** page-level
- **Purpose:** Wraps the admin DashboardPage with the ManagerRouteGate and manager-specific title/description.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `DashboardPage` (admin), `ManagerRouteGate`

### ManagerNotificationsPage
- **Path:** `apps/crm-app/src/features/manager/pages/notifications.tsx`
- **Kind:** page-level
- **Purpose:** Wraps the admin NotificationsPage with the ManagerRouteGate and manager-specific title/description.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `NotificationsPage` (admin), `ManagerRouteGate`

#### apps/crm-app/src/features/offers/pages

### NicheDetailModal (+ RefList)
- **Path:** `apps/crm-app/src/features/offers/pages/NicheDetailModal.tsx`
- **Kind:** react
- **Purpose:** Modal showing a niche's linked companies/research/offers, with an inline document preview pane (loads/truncates document content) and links to open offers for the niche.
- **Props:** `{ niche: Niche | null; rawNiche: CrmNicheDTO | null; companies: Company[]; research: CrmResearchDTO[]; onClose: () => void; onOpenOffers: (nicheId: string) => void }`
- **Variants/State:** local state for selected document path/content/loading
- **Uses:** `Button` (ui-kit), `Link`, niche/research derive utils, lucide icons

### NicheEstimatorPage
- **Path:** `apps/crm-app/src/features/offers/pages/NicheEstimatorPage.tsx`
- **Kind:** page-level
- **Purpose:** Lists/edits estimator fields grouped by category (estimate/contact/etc.) for niche pricing estimation flags.
- **Props:** `none`
- **Variants/State:** grouped display via `GROUP_LABELS`
- **Uses:** `Button`, `CrmPageHeader/CrmPageShell/CrmSectionCard`, niche-estimator-flags utils

### NichesPage
- **Path:** `apps/crm-app/src/features/offers/pages/NichesPage.tsx`
- **Kind:** page-level
- **Purpose:** List/dashboard view of niches with stats, chart, and a detail modal for drilling into a selected niche.
- **Props:** `none`
- **Variants/State:** search-param driven modal open state
- **Uses:** `CrmPageKit` set, `CrmRechartsTooltip`, `NicheDetailModal`, `shared.tsx` chart helpers, recharts (via ui-kit wrapper)

### OfferDetailPage
- **Path:** `apps/crm-app/src/features/offers/pages/OfferDetailPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail view for a single offer: performance charts, status config, notes, and metadata.
- **Props:** `none`
- **Variants/State:** `statusConfig` per offer status (active/paused/draft); local notes state
- **Uses:** recharts (Area/Bar/Pie via ui-kit chart wrapper), `CrmRechartsTooltip`, `CrmDetailPageSkeleton`, `toast`

### OffersPage
- **Path:** `apps/crm-app/src/features/offers/pages/OffersPage.tsx`
- **Kind:** page-level
- **Purpose:** List/dashboard of offers with filters, stat strip, and charts.
- **Props:** `none`
- **Variants/State:** search-param filters
- **Uses:** `CrmDataTableCard`, `CrmPageKit` set, `shared.tsx` chart/badge helpers, recharts

### SectionHeader / MiniPieChart / chartTooltip / offer helpers
- **Path:** `apps/crm-app/src/features/offers/pages/shared.tsx`
- **Kind:** react + util
- **Purpose:** Shared presentational helpers for offers pages — a section title bar, a small pie chart, a recharts tooltip renderer, and offer status/type badge/color/label maps.
- **Props:** `SectionHeader: { title; actionLabel?; onAction? }`; `MiniPieChart: { data; ... }`
- **Variants/State:** —
- **Uses:** recharts `Cell/Pie/PieChart` (via ui-kit)

#### apps/crm-app/src/features/ops/pages

### DataEnrichmentPage
- **Path:** `apps/crm-app/src/features/ops/pages/DataEnrichmentPage.tsx`
- **Kind:** page-level
- **Purpose:** Large ops dashboard for data-enrichment jobs — search/browse enrichment records, charts of coverage, and per-record detail drill-in.
- **Props:** `none`
- **Variants/State:** react-query mutation/query state for enrichment jobs
- **Uses:** `@tanstack/react-query`, recharts (Bar/CartesianGrid), lucide icons

### DockerInventoryPage
- **Path:** `apps/crm-app/src/features/ops/pages/DockerInventoryPage.tsx`
- **Kind:** page-level
- **Purpose:** Ops view listing Docker container inventory with start/stop/restart/remove actions per container.
- **Props:** `none`
- **Variants/State:** react-query for inventory + mutation for container actions
- **Uses:** `getDockerInventoryQueryOptions`, `runDockerContainerAction`, `toast`

### IntegrationsPage
- **Path:** `apps/crm-app/src/features/ops/pages/IntegrationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Manage third-party integrations and API keys — connect/disconnect, view permission scopes, webhook status, and usage charts.
- **Props:** `none`
- **Variants/State:** react-query state, key visibility toggle
- **Uses:** `CrmPageStatusBanner/Meta`, `CrmRechartsTooltip`, integrations models, `useCrmEventCatalog`/`useCrmWebhookRuntimeStatus`

### SettingsPage
- **Path:** `apps/crm-app/src/features/ops/pages/SettingsPage.tsx`
- **Kind:** page-level
- **Purpose:** Deprecated route stub that redirects to `/profile` on mount.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

#### apps/crm-app/src/features/people/pages

### CompanyDetailPage
- **Path:** `apps/crm-app/src/features/people/pages/CompanyDetailPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail view of a company record — associated contacts, pie chart breakdowns, and edit/write actions.
- **Props:** `none`
- **Variants/State:** local edit state
- **Uses:** `CrmLoadErrorState`, `CrmDetailPageSkeleton`, `CrmReadOnlyNotice`, `CrmWriteActionButton`, recharts Pie

### ContactDetailPage
- **Path:** `apps/crm-app/src/features/people/pages/ContactDetailPage.tsx`
- **Kind:** page-level
- **Purpose:** Very large detail view of a contact — invoices, Twilio call/SMS actions, activity timeline, custom fields, tags, and edit modals.
- **Props:** `none`
- **Variants/State:** many local states (form, modal open, invoice editor)
- **Uses:** `InvoiceStatusBadge`, `InvoiceEditorModal`, `useTwilioOutreachMutations`, `getTwilioPhoneNumbersQueryOptions`

### PropertyDetailPage
- **Path:** `apps/crm-app/src/features/people/pages/PropertyDetailPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail view of a property record with status/pie breakdown and record-detail tab shell.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CrmRecordDetailShell`, `CrmWriteActionButton`, recharts Pie

### contact-detail/components (StatusBadge, ChurnBadge, ChannelBadge, TagBadge, InfoCard, utils)
- **Path:** `apps/crm-app/src/features/people/pages/contact-detail/components.tsx`
- **Kind:** react + util
- **Purpose:** Shared small badge/info-card components and formatting utilities for the contact detail page (status/churn/channel/tag badges, custom-field formatting, clipboard copy).
- **Props:** `StatusBadge: { status }`; `ChurnBadge: { risk }`; `ChannelBadge: { channel }`; `TagBadge: { name; color? }`; `InfoCard: { label; value; icon? }`
- **Variants/State:** color/label config maps per status/churn/channel
- **Uses:** lucide icons, Twilio api, `toast`

### ContactRecordEditModal / CompanyRecordEditModal / PropertyRecordEditModal
- **Path:** `apps/crm-app/src/features/people/pages/detail-workspace/CrmRecordEditModals.tsx`
- **Kind:** react
- **Purpose:** Three modal forms for editing a contact/company/property record including custom-property fields.
- **Props:** each takes the record plus write-request/save/close handlers (exact shape from `CrmContactWriteRequest`/`CrmCompanyWriteRequest`/`CrmPropertyWriteRequest`)
- **Variants/State:** local form drafts, custom-field draft merging
- **Uses:** `CrmFieldHelpTooltip`, `CustomFieldsFormSection`, `useCrmCustomProperties`, `Button`

### CrmRecordWorkspacePanel
- **Path:** `apps/crm-app/src/features/people/pages/detail-workspace/CrmRecordWorkspacePanel.tsx`
- **Kind:** react
- **Purpose:** Panel for adding/viewing notes, tasks, and activity items ("workspace") on a record detail page.
- **Props:** includes record id/type and workspace items (see `RecordWorkspaceItem`/`RecordWorkspaceType`)
- **Variants/State:** local list of workspace items, note/task/activity type toggle
- **Uses:** `Button`, `toast`, lucide icons

#### apps/crm-app/src/features/people/pages/list

### AccountsPage
- **Path:** `apps/crm-app/src/features/people/pages/list/AccountsPage.tsx`
- **Kind:** page-level
- **Purpose:** List/dashboard of billing accounts with charts (bar/pie/area), stats, and CRUD/write actions.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CrmDataTableCard`, `CrmActionBar/CrmChartFrame/CrmEmptyState/CrmFilterBar`, `CrmWriteActionButton`, `toast`

### CompaniesPage
- **Path:** `apps/crm-app/src/features/people/pages/list/CompaniesPage.tsx`
- **Kind:** page-level
- **Purpose:** List view of companies with column config, search, and edit/create flows.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** lucide icons, likely `CrmDataTableCard`

### ContactsPage
- **Path:** `apps/crm-app/src/features/people/pages/list/ContactsPage.tsx`
- **Kind:** page-level
- **Purpose:** List view of contacts (legacy/v1) with search, columns, and edit/create flows.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** likely `CrmDataTableCard`, lucide icons

### ContactsPageV2
- **Path:** `apps/crm-app/src/features/people/pages/list/ContactsPageV2.tsx`
- **Kind:** page-level
- **Purpose:** Newer contacts list page with saved views, pagination, custom properties, and chat quick-links.
- **Props:** `none`
- **Variants/State:** saved-view selection, pagination
- **Uses:** `useCrmSavedViews`/`useCreateCrmSavedViewMutation`, `usePagination`, `useCrmCustomProperties`, chat-routes helpers

### PropertiesPage
- **Path:** `apps/crm-app/src/features/people/pages/list/PropertiesPage.tsx`
- **Kind:** page-level
- **Purpose:** List view of properties with search/filter and create/edit flows.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** lucide icons

### createCondition / SmartListFilterBuilder
- **Path:** `apps/crm-app/src/features/people/pages/list/SmartListFilterBuilder.tsx`
- **Kind:** react + util
- **Purpose:** UI for building smart-list filter conditions (field/operator/value pickers) plus a `createCondition` factory helper.
- **Props:** `SmartListFilterBuilder` takes `filters`/`onChange`-style props built from `SmartListFilters`/`SmartListCondition` types
- **Variants/State:** per-condition operator/value editors
- **Uses:** `Button`, smart-list-filters descriptor/operator utilities

#### apps/crm-app/src/features/research/pages

### CompanyResearchDetail
- **Path:** `apps/crm-app/src/features/research/pages/company-research-detail.tsx`
- **Kind:** page-level
- **Purpose:** Detail page for an M&A-style company research target (due diligence status, deal terms, timeline).
- **Props:** `none`
- **Variants/State:** local tab/section state
- **Uses:** `toast`, lucide icons, `CompanyTarget`/`DDStatus` types

### CompanyResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/company-research.tsx`
- **Kind:** page-level
- **Purpose:** List/browse page for company research targets with filters and export.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ConfirmDialog`, `EmptyState` (ui-kit primitives)

### CompetitorResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/competitor-research.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "competitor research" collection, with its own tag color map.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`, `CrmLoadErrorState`, `CrmPageLoadingState`

### CounterSurveillancePage
- **Path:** `apps/crm-app/src/features/research/pages/counter-surveillance.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "counter-surveillance" research collection.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`

### CustomerResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/customer-research.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "customer research" collection.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`

### InvestorResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/investor-research.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "investor research" collection.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`

### MarketResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/market-research.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "market research" collection.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`

### PropertyResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/property-research.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "property research" collection.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`

### ResearchPageTemplate
- **Path:** `apps/crm-app/src/features/research/pages/research-template.tsx`
- **Kind:** react
- **Purpose:** Generic, config-driven list/grid page template shared by all research sub-types (search, sort, tag filters, mini charts, CRUD via modal/confirm dialog).
- **Props:** `{ config: ResearchPageConfig }`
- **Variants/State:** grid/list layout toggle, sort direction, search/filter state
- **Uses:** `Modal`, `ConfirmDialog`, `EmptyState`, `MiniDonut`, `MiniAreaChart` (ui-kit primitives), `toast`

### TeamResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/team-research.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "team research" collection.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`

### UserResearchDetail
- **Path:** `apps/crm-app/src/features/research/pages/user-research-detail.tsx`
- **Kind:** page-level
- **Purpose:** Detail page for a single user-research entry (persona insights) backed by mock data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** mock-user-research data, `crmRoutes`

### UserResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/user-research.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "user research" collection.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`

#### apps/crm-app/src/features/sales-outreach

### SalesColdOutreachPage
- **Path:** `apps/crm-app/src/features/sales-outreach/SalesColdOutreachPage.tsx`
- **Kind:** page-level
- **Purpose:** Cold-outreach campaign management page — sending config, AI-assist controls, compliance checks.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Button`, `CrmPageHeader` family, lucide icons

### SendingDomainsPage
- **Path:** `apps/crm-app/src/features/sales-outreach/SendingDomainsPage.tsx`
- **Kind:** page-level
- **Purpose:** Manage sending domains for outreach — verification status, add/edit/delete via dialog.
- **Props:** `none`
- **Variants/State:** dialog open state
- **Uses:** `Badge`, `Button`, `Dialog`/`DialogContent`/`DialogDescription` (ui-kit)
