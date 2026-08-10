<!-- bucket 0034 -->

#### apps/creative-app/src/app/features/recreate

### RecreateLibraryPage
- **Path:** `apps/creative-app/src/app/features/recreate/RecreateLibraryPage.tsx`
- **Kind:** react
- **Purpose:** Full page listing captured "recreate" reference demos (sites/templates) with stat cards and per-demo action links (Demo/Snapshot/Source).
- **Props:** `none`
- **Variants/State:** Local `StatCard` and `ActionLink` helper components; `ActionLink` has a `primary` boolean variant.
- **Uses:** `recreateDemoCatalog` data, lucide-react icons.

#### apps/creative-app/src/app/features/reporting

### ExportReportModal
- **Path:** `apps/creative-app/src/app/features/reporting/components/ExportReportModal.tsx`
- **Kind:** react
- **Purpose:** Dialog for exporting a report (format pdf/csv/xlsx) with optional scheduled email delivery.
- **Props:** `{ exportFormat: ExportFormat; isOpen: boolean; onClose: () => void; onExport: () => void; scheduleEmail: boolean; scheduleFreq: string; setExportFormat, setScheduleEmail, setScheduleFreq }`
- **Variants/State:** Exports `ExportFormat` type ("pdf"|"csv"|"xlsx").
- **Uses:** `@wa-aas/ui-kit` Dialog/Button family, lucide-react icons.

### FunnelTab
- **Path:** `apps/creative-app/src/app/features/reporting/components/FunnelTab.tsx`
- **Kind:** react
- **Purpose:** Reporting tab rendering a conversion funnel with per-stage drop-off/conversion-rate calculations.
- **Props:** `{ funnelStages: CreativeWorkspaceData["reporting"]["funnelStages"] }`
- **Variants/State:** —
- **Uses:** `motion/react` for fade-in animation, `formatNumber` util.

### OverviewTab
- **Path:** `apps/creative-app/src/app/features/reporting/components/OverviewTab.tsx`
- **Kind:** react
- **Purpose:** Reporting overview tab with KPI cards and charts (area/bar/line) driven by daily reporting data; shows an empty-state when no rows.
- **Props:** `{ dailyData: CreativeWorkspaceData["reporting"]["dailyData"] }`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit` chart primitives (Area/Bar/Line/ResponsiveContainer), `reporting-config` chart color tokens.

### ReportingPage
- **Path:** `apps/creative-app/src/app/features/reporting/page.tsx`
- **Kind:** page-level
- **Purpose:** Large reporting workspace page (753 lines) with tabbed views (overview/funnel/etc.), date range, dimension/metric pickers, export modal, and attribution model selection.
- **Props:** `none`
- **Variants/State:** Tabs, filters, export state; uses `useSearchParams` for shareable state.
- **Uses:** `OverviewTab`, `FunnelTab`, `ExportReportModal`, `@wa-aas/ui-kit` charts, `useCreativeData`.

#### apps/creative-app/src/app/features/roadmap-creative

### AffiliatesPage
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/AffiliatesPage.tsx`
- **Kind:** react
- **Purpose:** Affiliate creatives workspace page: searchable/sortable table plus performance charts and a detail modal.
- **Props:** `none`
- **Variants/State:** Search, status filter, sort, view mode (grid/list) local state.
- **Uses:** `CreativeDetailModal`, `@wa-aas/ui-kit` chart primitives, `mockData`.

### CommunityPage
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/CommunityPage.tsx`
- **Kind:** react
- **Purpose:** Community creatives workspace page mirroring AffiliatesPage's structure (table + charts + detail modal) for the community channel.
- **Props:** `none`
- **Variants/State:** Search, status filter, sort, view mode local state.
- **Uses:** `CreativeDetailModal`, `@wa-aas/ui-kit` chart primitives, `mockData`.

### CreativeDetailModal
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/CreativeDetailModal.tsx`
- **Kind:** react
- **Purpose:** Tabbed modal (details/comments/files/approvals) for a single creative asset, showing status, comments, attachments and approval actions.
- **Props:** `{ creative: Creative; onClose: () => void }` (via `Props`)
- **Variants/State:** `Tab` union ("details"|"comments"|"files"|"approvals"); local comment/file state.
- **Uses:** `mockData` Creative/Status types, lucide-react icons.

### CreativeTable
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/CreativeTable.tsx`
- **Kind:** react
- **Purpose:** Searchable, filterable, sortable table of creatives with a row action menu and hook into the detail modal.
- **Props:** `{ creatives: Creative[]; title: string; onAdd?: () => void }`
- **Variants/State:** Search/status-filter/sort/menu-open/selected-creative local state.
- **Uses:** `CreativeDetailModal`, `mockData`.

### Dashboard
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/Dashboard.tsx`
- **Kind:** react
- **Purpose:** Roadmap-creative overview dashboard: channel counts, status breakdown pie/bar charts, upcoming due creatives, quick links to per-channel pages.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit` chart primitives (Bar/Pie/Composed), `mockData`, `react-router` `NavLink`.

### DirectMailPage
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/DirectMailPage.tsx`
- **Kind:** react
- **Purpose:** Direct-mail creatives workspace page (table + charts + detail modal), same pattern as Affiliates/Community pages.
- **Props:** `none`
- **Variants/State:** Search, status filter, sort, view mode local state.
- **Uses:** `CreativeDetailModal`, `@wa-aas/ui-kit` chart primitives, `mockData`.

### EmailPage
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/EmailPage.tsx`
- **Kind:** react
- **Purpose:** Email creatives workspace page with table, performance charts, detail modal, and navigation into email builder.
- **Props:** `none`
- **Variants/State:** Search, status filter, sort, view mode local state.
- **Uses:** `CreativeDetailModal`, `@wa-aas/ui-kit` chart primitives, `mockData`, `react-router` `useNavigate`.

### LandingPagesPage
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/LandingPagesPage.tsx`
- **Kind:** react
- **Purpose:** Landing-page creatives workspace: list/manage landing pages with copy/edit/delete actions and a confirmation dialog, linking into the landing-page builder.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ConfirmationDialog`, `DEFAULT_DESIGN_TOKENS` from landing-page-builder, `react-router` `useNavigate`.

### PaidTrafficPage
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/PaidTrafficPage.tsx`
- **Kind:** react
- **Purpose:** Paid-traffic creatives workspace page (table + charts + detail modal), same pattern as sibling channel pages.
- **Props:** `none`
- **Variants/State:** Search, status filter, sort, view mode local state.
- **Uses:** `CreativeDetailModal`, `@wa-aas/ui-kit` chart primitives (Bar), `mockData`.

### SocialPage
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/SocialPage.tsx`
- **Kind:** react
- **Purpose:** Social creatives workspace page (table + charts + detail modal), largest of the channel pages (1013 lines).
- **Props:** `none`
- **Variants/State:** Search, status filter, sort, view mode local state.
- **Uses:** `CreativeDetailModal`, `@wa-aas/ui-kit` chart primitives (Bar), `mockData`.

### roadmap-creative/page (barrel)
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/page.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel file re-exporting Dashboard/Social/PaidTraffic/LandingPages/Email/DirectMail/Affiliates/Community page components under `RoadmapCreative*` aliases.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** re-exports of the components above from `@wa-aas/ui-kit`.

#### apps/creative-app/src/app/features/sales

### SalesAccountWorkspacePage
- **Path:** `apps/creative-app/src/app/features/sales/account-detail-page.tsx`
- **Kind:** react
- **Purpose:** Sales account detail page: shows an account record, related handoffs, peer accounts, and route-based navigation within the sales workspace.
- **Props:** `none` (reads route params/location)
- **Variants/State:** —
- **Uses:** `sales/workspace-state` (account/handoff/peer lookups), lucide-react icons.

### SalesAccountInlineLink / SalesAccountChip
- **Path:** `apps/creative-app/src/app/features/sales/components/SalesAccountRouteLink.tsx`
- **Kind:** react
- **Purpose:** Small link/chip components that render an account name as a route link (inline text link vs. badge-chip), or `null` if the account isn't found.
- **Props:** `{ accountId: string; routeKey: SalesWorkspaceRouteKey }` for both
- **Variants/State:** —
- **Uses:** `workspace-state` account lookup, `sandbox-bridge` Badge/Link.

### SalesDrilldownHero
- **Path:** `apps/creative-app/src/app/features/sales/components/SalesDrilldownHero.tsx`
- **Kind:** react
- **Purpose:** Hero header for sales drilldown pages: eyebrow label/icon, title/description, and a set of primary/outline action buttons plus route links.
- **Props:** `{ eyebrowLabel: string; eyebrowIcon: LucideIcon; ... actions/routeLinks }` (SalesDrilldownHeroProps)
- **Variants/State:** Action `variant` "default" | "outline".
- **Uses:** `CreativeSurfaceStatusNotice`, `sandbox-bridge` Link/Button/cn.

### SalesMetricGrid
- **Path:** `apps/creative-app/src/app/features/sales/components/SalesMetricGrid.tsx`
- **Kind:** react
- **Purpose:** Responsive grid of metric cards (label/value/detail) for sales workspace summaries.
- **Props:** `{ items: readonly SalesMetricGridItem[] }`
- **Variants/State:** —
- **Uses:** `sandbox-bridge` Card/CardContent.

### SalesUserAvatar
- **Path:** `apps/creative-app/src/app/features/sales/components/SalesUserAvatar.tsx`
- **Kind:** react
- **Purpose:** Renders a sales user's avatar with initials fallback.
- **Props:** `{ user: SalesUser; size?: "sm"|"md"|"lg"; className?: string }`
- **Variants/State:** Size variant sm/md/lg.
- **Uses:** `sandbox-bridge` Avatar/AvatarFallback/cn.

### SalesWorkspaceConnectionsPanel
- **Path:** `apps/creative-app/src/app/features/sales/components/SalesWorkspaceConnectionsPanel.tsx`
- **Kind:** react
- **Purpose:** Panel listing related accounts and cross-team handoffs for a given sales workspace route, with links into account detail pages.
- **Props:** route-scoped props (route key driven), see `workspace-state` lookups.
- **Variants/State:** —
- **Uses:** `workspace-state`, `sandbox-bridge` Card/Badge/Button/Link.

### sales/pages (barrel + SalesWorkspacePage)
- **Path:** `apps/creative-app/src/app/features/sales/pages.tsx`
- **Kind:** react
- **Purpose:** `SalesWorkspacePage` renders the sales foundation checklist/merge-wave overview; file also re-exports all wave page components (Pipeline/Account/Outreach/Resources/Operations/TeamPerformance/MeetingQuality/TagGovernance/TerritoryAnalytics/DataPipeline/Research) as unified `Sales*WorkspacePage` names.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `sales-data` (checklist/waves/routes), `account-detail-page`.

### SalesOutreachWorkspacePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-one-outreach-page.tsx`
- **Kind:** react
- **Purpose:** Outreach campaigns workspace page: campaign cards, search, and outreach-channel metrics/charts.
- **Props:** `none`
- **Variants/State:** Search/filter local state.
- **Uses:** `wave-one-shared` (CampaignCard, MetricCard, WaveOneHero), `@wa-aas/ui-kit` charts.

- **wave-one-pages** `apps/creative-app/src/app/features/sales/wave-one-pages.tsx` — barrel re-exporting Pipeline/Outreach/Resources wave-one pages.

### SalesPipelineWorkspacePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-one-pipeline-page.tsx`
- **Kind:** react
- **Purpose:** Sales pipeline workspace page: deal stages, search, and pipeline metrics/charts driven by location state.
- **Props:** `none`
- **Variants/State:** Search/filter local state.
- **Uses:** `wave-one-shared` helpers, `@wa-aas/ui-kit` charts, `react-router` `useLocation`.

### SalesResourcesWorkspacePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-one-resources-page.tsx`
- **Kind:** react
- **Purpose:** Sales resources/enablement workspace page listing docs, links, checklist items and related resources.
- **Props:** `none`
- **Variants/State:** Local state for filters.
- **Uses:** `wave-one-shared` helpers, lucide-react icons, `react-router` `useLocation`.

### wave-one-shared (helpers + components)
- **Path:** `apps/creative-app/src/app/features/sales/wave-one-shared.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Shared formatting helpers (currency/percent/average) and shared components (`WaveOneHero`, `MetricCard`, `EmptyFilteredState`, `CampaignCard`) reused across wave-one sales pages.
- **Props:** varies per export; `MetricCard`/`CampaignCard`/`WaveOneHero` each take their own prop shape.
- **Variants/State:** `tagToneClass`/`priorityBadgeClass` map status/tone to style classes.
- **Uses:** lucide-react icons, `react-router` `useLocation`.

### SalesDataPipelinePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-three-data-pipeline-page.tsx`
- **Kind:** react
- **Purpose:** Data pipeline health workspace page: pipeline stage status, alerts, and line/area charts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit` charts, `wave-three-shared` helpers.

### SalesResearchWorkspacePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-three-pages.tsx`
- **Kind:** react
- **Purpose:** Research workspace page for sales: prospecting/research task list with status/search filters.
- **Props:** `none`
- **Variants/State:** Search/status local state.
- **Uses:** `wave-three-shared` (`ResearchHero`, `toneClass`, etc.), `react-router` `useLocation`.

### wave-three-shared (helpers + components)
- **Path:** `apps/creative-app/src/app/features/sales/wave-three-shared.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Shared tone/status/priority class helpers plus `EmptyFilteredState` and `ResearchHero` components for wave-three research/analytics pages.
- **Props:** varies per export.
- **Variants/State:** `ResearchTone`/`ResearchStatus`/`ResearchPriority` mapped to classes.
- **Uses:** `sandbox-bridge` Button/Link, `wave-three-data` types.

### SalesTerritoryAnalyticsPage
- **Path:** `apps/creative-app/src/app/features/sales/wave-three-territory-analytics-page.tsx`
- **Kind:** react
- **Purpose:** Territory analytics workspace page with route/region performance line charts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit` charts (Line/CartesianGrid/Legend).

### SalesMeetingQualityPage
- **Path:** `apps/creative-app/src/app/features/sales/wave-two-meeting-quality-page.tsx`
- **Kind:** react
- **Purpose:** Meeting-quality workspace page tracking meeting outcomes/quality scoring.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit` charts, `wave-two-shared` helpers, lucide-react icons.

### SalesOperationsWorkspacePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-two-pages.tsx`
- **Kind:** react
- **Purpose:** Sales operations workspace page: task/risk matrix and workflow status overview.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `wave-two-shared` (`OperationsHero`, tone/status classes).

### wave-two-shared (helpers + components)
- **Path:** `apps/creative-app/src/app/features/sales/wave-two-shared.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Shared metric/risk/task/matrix status-to-class helpers plus `OperationsHero` component and `formatPercent` for wave-two operations pages.
- **Props:** varies per export.
- **Variants/State:** —
- **Uses:** `CreativeSurfaceStatusNotice`, lucide-react icons.

### SalesTagGovernancePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-two-tag-governance-page.tsx`
- **Kind:** react
- **Purpose:** Tag-governance workspace page showing tag usage/compliance trends via line charts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit` charts (Line/CartesianGrid/Legend).

### SalesTeamPerformancePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-two-team-performance-page.tsx`
- **Kind:** react
- **Purpose:** Team-performance workspace page comparing rep/team metrics over time via line charts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit` charts (Line/CartesianGrid/Legend).

#### apps/creative-app/src/app/features/video-editor

### AiVideoClipGenerator
- **Path:** `apps/creative-app/src/app/features/video-editor/AiVideoClipGenerator.tsx`
- **Kind:** react
- **Purpose:** Self-contained AI promo-clip generator form (title/brand inputs) using the shared marketing-generation hook with a video preset; renders the resulting asset in a `<video>` element.
- **Props:** `none`
- **Variants/State:** title/brand input state, loading/error/asset state from `useGenerateMarketingImage`.
- **Uses:** `useGenerateMarketingImage`, `PROMO_VIDEO_PRESET`.

### CreativeVideoEditorPage
- **Path:** `apps/creative-app/src/app/features/video-editor/CreativeVideoEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Composes `AiVideoClipGenerator` with the sandbox video-editor route bridge into the creative video editor page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AiVideoClipGenerator`, `SandboxVideoEditorRoutePage`.

#### apps/creative-app/src/app/features/visitor-fingerprint-lab

### VisitorFingerprintLabPage / VisitorFingerprintNoScriptFallback
- **Path:** `apps/creative-app/src/app/features/visitor-fingerprint-lab/page.tsx`
- **Kind:** react
- **Purpose:** Large (992-line) browser-fingerprinting lab tool: captures/analyzes visitor fingerprint signals (entropy, snapshots, comparisons), with filtering, export, and clearing controls; `VisitorFingerprintNoScriptFallback` renders a static fallback when JS is disabled.
- **Props:** `VisitorFingerprintLabPage({ initialPassiveSnapshot }: VisitorFingerprintLabPageProps)`; fallback takes `none`.
- **Variants/State:** Extensive local state for snapshots, filters, comparisons, entropy calculations.
- **Uses:** `approximateEntropyBits` and other fingerprint-analysis utils, lucide-react icons.
