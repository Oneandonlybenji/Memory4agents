<!-- bucket 0040 -->

#### apps/crm-app/src/features/growth/components/WorkflowBuilder

### SchemaStepConfigFields
- **Path:** `apps/crm-app/src/features/growth/components/WorkflowBuilder/SchemaStepConfigFields.tsx`
- **Kind:** react
- **Purpose:** Renders dynamic form fields for configuring a workflow step based on a JSON schema, with validation feedback.
- **Props:** `SchemaStepConfigFieldsProps { schema; config; onChange }`
- **Variants/State:** —
- **Uses:** `validateSchemaStepConfig`

### SolidWorkflowBuilder
- **Path:** `apps/crm-app/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx`
- **Kind:** react (Solid.js component embedded in a React app)
- **Purpose:** Full Solid.js implementation of the drag-and-drop automation/workflow builder canvas (triggers, steps, palette, templates) — a large (1300+ line) alternative engine to the React WorkflowBuilder.
- **Props:** `SolidWorkflowBuilderProps` (automation, callbacks, template/palette config)
- **Variants/State:** Uses Solid signals/memos/effects for canvas state; supports automation templates and palette sources.
- **Uses:** `automationTemplates`, `PALETTE_SOURCE_OPTIONS`, `STEP_TYPES`, `TRIGGER_TYPES`, solid-js `For`/`Show`

### SolidWorkflowBuilderBridge
- **Path:** `apps/crm-app/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilderBridge.tsx`
- **Kind:** react
- **Purpose:** React wrapper that mounts/unmounts the Solid.js `SolidWorkflowBuilder` inside a React tree (interop bridge).
- **Props:** `SolidWorkflowBuilderBridgeProps`
- **Variants/State:** —
- **Uses:** `SolidWorkflowBuilder`

### WorkflowBuilder
- **Path:** `apps/crm-app/src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx`
- **Kind:** react
- **Purpose:** The primary (very large, ~5800 line) React automation/workflow builder: visual canvas for triggers/steps, step config panels, analytics charts, publish/lifecycle flows.
- **Props:** `WorkflowBuilderProps { automation; onSave; onClose }`
- **Variants/State:** Extensive local state for canvas nodes, step editing, validation, chart previews.
- **Uses:** `SchemaStepConfigFields`, `validateSchemaStepConfig`, `EmailTemplatePicker`, `buildPublishReadiness`, `CrmRechartsTooltip`, ui-kit `AreaChart`/`Area`/`ResponsiveContainer`, `useContactsData`, `crm-toast`

### WorkflowLifecyclePanel
- **Path:** `apps/crm-app/src/features/growth/components/WorkflowBuilder/WorkflowLifecyclePanel.tsx`
- **Kind:** react
- **Purpose:** Panel showing/managing an automation's lifecycle state (publish/pause/restore history) with restore action.
- **Props:** `WorkflowLifecyclePanelProps { automationId; onRestored }`
- **Variants/State:** —
- **Uses:** `crm-toast`

### CalendarShared
- **Path:** `apps/crm-app/src/features/growth/components/calendar/CalendarShared.tsx`
- **Kind:** react (util-with-jsx / shared component module)
- **Purpose:** Shared calendar building blocks: booking type/status/provider config maps, a `CalendarDetailPanel` for a selected booking, a `ToggleSwitch`, wizard step/preset constants.
- **Props:** `CalendarDetailPanel({ item: CalendarBooking; onClose })`; `ToggleSwitch({ checked; onChange; label; description? })`
- **Variants/State:** Exports `typeConfig`, `statusConfig`, `calendarProviders`, `WIZARD_STEPS`, `DURATION_PRESETS`, `BUFFER_PRESETS`, `DAYS_OF_WEEK`, `TEAM_MEMBERS`, `TIMEZONES`, `CALENDAR_COLORS`, `REMINDER_INTERVALS`.
- **Uses:** `crm-toast`, `CrmRechartsTooltip`, `crmRoutes`, `useContactsData`

#### apps/crm-app/src/features/growth/pages

### AutomationsPage
- **Path:** `apps/crm-app/src/features/growth/pages/AutomationsPage.tsx`
- **Kind:** page-level
- **Purpose:** CRM Growth automations list/dashboard page — automation cards, trend charts, launches the `WorkflowBuilder` editor.
- **Props:** `none`
- **Variants/State:** Local state for filters, selected automation, editor open/closed.
- **Uses:** `WorkflowBuilder`, `STEP_TYPES`/`TRIGGER_TYPES`, ui-kit chart components, `CrmRechartsTooltip`, `useCrmStatus`/`useGrowthData`, `useCrmAutomationMutations`, `crm-toast`

### AutomationsSolidPage
- **Path:** `apps/crm-app/src/features/growth/pages/AutomationsSolidPage.tsx`
- **Kind:** page-level
- **Purpose:** Alternate automations page that hosts the Solid.js workflow builder via `SolidWorkflowBuilderBridge` (feature-flagged Solid studio route).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `SolidWorkflowBuilderBridge`, `useCrmAutomationMutations`, `useCrmStatus`/`useGrowthData`, `crm-toast`

### CalendarPage
- **Path:** `apps/crm-app/src/features/growth/pages/CalendarPage.tsx`
- **Kind:** page-level
- **Purpose:** Large (1600+ line) CRM calendar/scheduling page — bookings list/detail, availability, CRM contact linking, read-only/write-gated actions.
- **Props:** `none`
- **Variants/State:** Owner scope filter, view mode, modal state for booking create/edit.
- **Uses:** `CrmRechartsTooltip`, `CrmReadOnlyNotice`, `CrmWriteActionButton`/`crmWriteCapabilities`, `useCrmOptimisticWrite`, `useCrmCurrentUser`, `attachCalendarCrmFlow`, `useCompaniesData`/`useContactsData`/`useCrmStatus`/`useGrowthData`/`useLocationsData`

### ConversationOptimizerPage
- **Path:** `apps/crm-app/src/features/growth/pages/ConversationOptimizerPage.tsx`
- **Kind:** page-level
- **Purpose:** Growth page for reviewing/optimizing conversation flows/scripts with status metadata display.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CrmPageStatusMeta`, `crmQueryKeys`, `useCrmStatus`

### EmailAudiencesPage
- **Path:** `apps/crm-app/src/features/growth/pages/EmailAudiencesPage.tsx`
- **Kind:** page-level
- **Purpose:** Lists/manages email audiences with an import flow.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CrmDataTableCard`/`CrmDataTableColumn`, `EmailImportModal`

### FormsAndSurveysPage
- **Path:** `apps/crm-app/src/features/growth/pages/FormsAndSurveysPage.tsx`
- **Kind:** page-level
- **Purpose:** Large (1100+ line) page for building/managing forms and surveys, including field-type editing and response charts.
- **Props:** `none`
- **Variants/State:** Field definition editor state, submission analytics.
- **Uses:** `CrmRechartsTooltip`, `useCompaniesData`/`useContactsData`/`useCrmStatus`/`useGrowthData`, `useCrmFormMutations`, `crm-toast`, dedicated `FormsAndSurveysPage.css`

### ListsPage
- **Path:** `apps/crm-app/src/features/growth/pages/ListsPage.tsx`
- **Kind:** page-level
- **Purpose:** CRM contact-lists management page (create/edit/delete lists) with pagination and read-only/write gating.
- **Props:** `none`
- **Variants/State:** Pagination state.
- **Uses:** `CrmDataTableCard`, `CrmLoadErrorState`, `CrmPageLoadingState`, `CrmReadOnlyNotice`, `CrmWriteActionButton`, `useCrmOptimisticWrite`, `usePagination`, `createCrmList`/`deleteCrmList`/`updateCrmList`

### PaymentLinksPage
- **Path:** `apps/crm-app/src/features/growth/pages/PaymentLinksPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages payment links (create/edit/status toggle) with revenue trend chart and CRM flow attachment.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CrmRechartsTooltip`, `useCrmStatus`/`useGrowthData`/`useOffersData`, `buildPaymentLinksRevenueTrend`, `CrmReadOnlyNotice`, `CrmWriteActionButton`, `createCrmPaymentLink`/`deleteCrmPaymentLink`/`updateCrmPaymentLink`/`updateCrmPaymentLinkStatus`, `attachPaymentLinkCrmFlow`

### SegmentsPage
- **Path:** `apps/crm-app/src/features/growth/pages/SegmentsPage.tsx`
- **Kind:** page-level
- **Purpose:** Large (1200+ line) segment builder/list page with rule-group editor, overlap and trend charts.
- **Props:** `none`
- **Variants/State:** Segment rule editor state (rule vs rule-group).
- **Uses:** `CrmReadOnlyNotice`, `CrmWriteActionButton`, `useCrmOptimisticWrite`, `createCrmSegment`/`deleteCrmSegment`/`updateCrmSegment`, `createSegmentOverlaps`/`createSegmentTrend`, `CrmRechartsTooltip`

### SuppressionPage
- **Path:** `apps/crm-app/src/features/growth/pages/SuppressionPage.tsx`
- **Kind:** page-level
- **Purpose:** Large (1100+ line) suppression-list management page (add/remove suppressed contacts) with pagination.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PaginationControls`, `CrmReadOnlyNotice`, `CrmWriteActionButton`, `useCrmOptimisticWrite`, `addCrmSuppressionEntry`/`deleteCrmSuppressionEntry`, `CrmRechartsTooltip`

### TagsPage
- **Path:** `apps/crm-app/src/features/growth/pages/TagsPage.tsx`
- **Kind:** page-level
- **Purpose:** CRM tag management page (create/edit/delete tags) with entity filtering.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `useEntityFilter`, `CrmReadOnlyNotice`, `CrmWriteActionButton`, `useCrmOptimisticWrite`, `createCrmTag`/`deleteCrmTag`/`updateCrmTag`

### automations/components (shared automation widgets)
- **Path:** `apps/crm-app/src/features/growth/pages/automations/components.tsx`
- **Kind:** react (util-with-jsx / shared component module)
- **Purpose:** Bundle of automation-page presentational components: `MiniFlowPreview`, `ConversionFunnel`, `MiniSparkline`, `HealthBadge`, `PerformanceChart`, `ThroughputTimeline`, `StatCardWithTrend`, `HealthSummaryPanel`, `StepTypeDistribution`, `TriggerDistribution`, `AutomationDetail`, `TemplateGallery`, plus `statusConfig`/`triggerIcons`/`triggerLabels` maps.
- **Props:** Each component takes its own props (e.g. `MiniFlowPreview({ steps })`, `ConversionFunnel({ entered, completed })`, `PerformanceChart({ automations })`).
- **Variants/State:** —
- **Uses:** `WorkflowBuilder`, `WorkflowLifecyclePanel`, `CrmRechartsTooltip`, ui-kit chart primitives, `aggregateAutomationThroughput`/`createAutomationTrendData`

### calendar/components (shared calendar widgets)
- **Path:** `apps/crm-app/src/features/growth/pages/calendar/components.tsx`
- **Kind:** react (util-with-jsx / shared component module)
- **Purpose:** Calendar-page support module: `toCalendarMeetingLog` mapper and `CreateCalendarModal` (create/edit booking modal), plus `calendarViewOptions` and related scope/log types.
- **Props:** `CreateCalendarModal({ item; defaultOwnerScope; scopeTargets; onSave; onClose })`
- **Variants/State:** `CalendarScopeFilter`, `CalendarMeetingLogStatus` variants.
- **Uses:** `useContactsData`, `crm-toast`

#### apps/crm-app/src/features/invoicing

### InvoiceEditorModal
- **Path:** `apps/crm-app/src/features/invoicing/components/InvoiceEditorModal.tsx`
- **Kind:** react
- **Purpose:** Modal for creating/editing a customer invoice (line items, totals, status).
- **Props:** `InvoiceEditorModalProps` (invoice data + save/close callbacks)
- **Variants/State:** —
- **Uses:** `@wa-aas/crm-contracts` invoice types

### InvoiceStatusBadge
- **Path:** `apps/crm-app/src/features/invoicing/components/InvoiceStatusBadge.tsx`
- **Kind:** react
- **Purpose:** Small badge rendering a colored label for a `CustomerInvoiceStatus`.
- **Props:** `{ status: CustomerInvoiceStatus }`
- **Variants/State:** One variant per invoice status value.
- **Uses:** `@wa-aas/crm-contracts`

### InvoiceDetailPage
- **Path:** `apps/crm-app/src/features/invoicing/pages/InvoiceDetailPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail view for a single customer invoice — events timeline, edit/status actions.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `InvoiceStatusBadge`, `InvoiceEditorModal`, `CrmDetailPageSkeleton`, `crmRoutes`

### InvoicesListPage
- **Path:** `apps/crm-app/src/features/invoicing/pages/InvoicesListPage.tsx`
- **Kind:** page-level
- **Purpose:** List of customer invoices with status badges and quick edit via modal.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `getInvoiceListQueryOptions`/`formatInvoiceCents`, `InvoiceEditorModal`, `InvoiceStatusBadge`, `CrmTableSkeleton`

#### apps/crm-app/src/features/lead-magnets

### LeadMagnetAnalyticsPage
- **Path:** `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-analytics.tsx`
- **Kind:** page-level
- **Purpose:** Analytics dashboard for lead magnets (weekly trend area chart, category donut).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MiniAreaChart`, `MiniDonut` (ui-kit primitives), mock lead-magnet data

### LeadMagnetCategoriesPage
- **Path:** `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-categories.tsx`
- **Kind:** page-level
- **Purpose:** Browse/manage lead-magnet categories/folders with image cards.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ImageWithFallback` (ui-kit primitives)

### LeadMagnetDetail
- **Path:** `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-detail.tsx`
- **Kind:** page-level
- **Purpose:** Large detail page for a single lead magnet — milestones, A/B tests, leads, daily analytics, source breakdown.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MiniAreaChart`, mock lead-magnet-detail data, `crm-toast`

### LeadMagnetEditorPage
- **Path:** `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-editor.tsx`
- **Kind:** page-level
- **Purpose:** Very large (1270+ line) block-based content editor for building lead magnets (sections, content blocks by type).
- **Props:** `none`
- **Variants/State:** Block type/content editing state.
- **Uses:** `crm-toast`, lead-magnet-editor models

### LeadMagnetsPage
- **Path:** `apps/crm-app/src/features/lead-magnets/pages/lead-magnets.tsx`
- **Kind:** page-level
- **Purpose:** Main lead magnets list/dashboard (status/tag filters, folders, analytics widgets); also exports status color/label helpers.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Modal`/`ConfirmDialog`/`EmptyState`, `MiniDonut`, `MiniAreaChart`, `crm-toast`

#### apps/crm-app/src/features/lead-magnets/pages/subtypes

- **LMChecklistsPage** `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-checklists.tsx` — page-level; manage checklist-template lead magnets with analytics charts. Uses `CrmRechartsTooltip`, ui-kit chart/primitive components, `crm-toast`.
- **LMEbooksPage** `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-ebooks.tsx` — page-level; manage ebook-template lead magnets with analytics charts. Same shared pattern as LMChecklistsPage.
- **LMTemplatesPage** `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-templates.tsx` — page-level; manage template-pack lead magnets with analytics charts. Same shared pattern.
- **LMToolkitsPage** `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-toolkits.tsx` — page-level; manage toolkit-template lead magnets with analytics charts. Same shared pattern.
- **LMWebinarsPage** `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-webinars.tsx` — page-level; manage webinar-template lead magnets with analytics charts. Same shared pattern.
- **LMWhitepapersPage** `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-whitepapers.tsx` — page-level; manage whitepaper-template lead magnets with analytics charts. Same shared pattern.

(All six subtype pages: `Kind: page-level`, `Props: none`, `Uses: CrmRechartsTooltip, Modal/ConfirmDialog/EmptyState, ui-kit AreaChart/BarChart primitives, crm-toast`, each backed by its own subtype model + mock data module.)

#### apps/crm-app/src/features/legal/pages

### CompliancePage
- **Path:** `apps/crm-app/src/features/legal/pages/compliance.tsx`
- **Kind:** page-level
- **Purpose:** Legal compliance dashboard — tracks compliance items/tasks via tabs, cards, and progress bars.
- **Props:** `none` (default export)
- **Variants/State:** Tab selection state.
- **Uses:** ui-kit `Button`/`Input`/`Card`/`Badge`/`Progress`/`Tabs`

### ContractBuilderPage
- **Path:** `apps/crm-app/src/features/legal/pages/contract-builder.tsx`
- **Kind:** page-level
- **Purpose:** Large (1147-line) contract builder — form fields, clause library, tabbed sections for drafting a legal contract.
- **Props:** `none` (default export)
- **Variants/State:** Draft form state, active tab.
- **Uses:** ui-kit `Card`/`Button`/`Input`/`Label`/`Textarea`/`Badge`/`Tabs`, `crmRoutes`, `crm-toast`

### ContractPreviewPage
- **Path:** `apps/crm-app/src/features/legal/pages/contract-preview.tsx`
- **Kind:** page-level
- **Purpose:** Read/preview view of a generated contract with editable notes and status tabs.
- **Props:** `none` (default export)
- **Variants/State:** —
- **Uses:** ui-kit `Card`/`Button`/`Badge`/`Tabs`/`Textarea`/`Label`, `crmRoutes`, `crm-toast`

### ContractsPage
- **Path:** `apps/crm-app/src/features/legal/pages/contracts.tsx`
- **Kind:** page-level
- **Purpose:** List of legal contracts with status badges, search, and progress indicators.
- **Props:** `none` (default export)
- **Variants/State:** —
- **Uses:** ui-kit `Card`/`Button`/`Input`/`Badge`/`Tabs`/`Progress`, `crmRoutes`

### IntellectualPropertyPage
- **Path:** `apps/crm-app/src/features/legal/pages/intellectual-property.tsx`
- **Kind:** page-level
- **Purpose:** Tracks IP assets (patents/trademarks/etc.) with progress and tabbed views.
- **Props:** `none` (default export)
- **Variants/State:** —
- **Uses:** ui-kit `Button`/`Input`/`Card`/`Badge`/`Progress`/`Tabs`

### LitigationPage
- **Path:** `apps/crm-app/src/features/legal/pages/litigation.tsx`
- **Kind:** page-level
- **Purpose:** Tracks litigation cases with status, progress, and tabbed detail sections.
- **Props:** `none` (default export)
- **Variants/State:** —
- **Uses:** ui-kit `Button`/`Input`/`Card`/`Badge`/`Progress`/`Tabs`
