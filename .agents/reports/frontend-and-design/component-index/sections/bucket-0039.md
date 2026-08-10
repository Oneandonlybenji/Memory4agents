<!-- bucket 0039 -->

#### apps/crm-app/src/features/crm-core

### CrmCurrentUserProvider / useCrmCurrentUser
- **Path:** `apps/crm-app/src/features/crm-core/current-user.tsx`
- **Kind:** context/provider
- **Purpose:** Provides the CRM-scoped current-user session (workspace current user + offline fallback), backed by react-query and offline-mode gating.
- **Props:** `{ children: ReactNode; loadingFallback?: ReactNode; errorFallback?: (props: { error: string; retry: () => Promise<void> }) => ReactNode }`
- **Variants/State:** offline fallback data, lab seed data mode, loading gate state
- **Uses:** `useWorkspaceCurrentUser`, `useStableLoadingGate`, `getCrmQueryOptions`, `fetchCrmCurrentUser`

### ActivityPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/ActivityPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Lists unified CRM activity events with search/source filters, stats strip, and pagination.
- **Props:** `none` (route page)
- **Variants/State:** search, sourceFilter, pagination
- **Uses:** `CrmDataTableCard`, `CrmPageKit` (EmptyState/FilterBar/PageHeader/StatStrip/etc.), `CrmLoadErrorState`, `usePagination`

### CampaignsPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/CampaignsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Lists CRM campaigns with search/channel filters, record-source badges, and stats.
- **Props:** `none` (route page); local `CampaignRecordSourceBadge({ source })`
- **Variants/State:** search, channelFilter, record-source badge variants (source_derived/source_hybrid)
- **Uses:** `CrmDataTableCard`, `CrmPageKit`, `CrmLoadErrorState`, `usePagination`

### DeviceDetailPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/DeviceDetailPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Detail view for a single CRM device record with tabs (overview/activity/provenance), status/channel badges.
- **Props:** `none` (route param via `useParams`)
- **Variants/State:** tab state (overview/activity/provenance), device status & record-source badge configs
- **Uses:** `CrmPageKit` (DetailPageSkeleton/StatStrip/etc.), `CrmLoadErrorState`, `deriveDeviceRecords`

### DevicesPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/DevicesPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** List of derived CRM device records with search/filters and status badges.
- **Props:** `none` (route page)
- **Variants/State:** search filter, channel labels, status/record-source badge configs, pagination
- **Uses:** `CrmDataTableCard`, `CrmPageKit`, `CrmLoadErrorState`, `usePagination`, `deriveDeviceRecords`

### PipelinePage
- **Path:** `apps/crm-app/src/features/crm-core/pages/PipelinePage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Sales pipeline board/table with drag-and-drop deal-stage transitions, forecast stats, and write-guarded mutations.
- **Props:** `none` (route page)
- **Variants/State:** board vs table view, filters, drag-drop stage transitions (react-dnd), offline write-action guard
- **Uses:** `DndProvider`/`useDrag`/`useDrop`, `ShellWriteActionNotice`, `CrmDataTableCard`, `CrmPageKit`, `useCrmFlowData`, `transitionCrmDealStage`

### SalesLeaderboardPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/SalesLeaderboardPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Ranked sales leaderboard with configurable period/ranking-mode/visibility, manager-access gating, search & pagination.
- **Props:** `none` (route page)
- **Variants/State:** period (week/month/quarter/year/all_time), ranking mode (7 modes), visibility scope, manager access check
- **Uses:** `CrmDataTableCard`, `CrmPageKit`, `useCrmCurrentUser`, `hasCrmManagerAccess`, `getCrmSalesLeaderboardQueryOptions`

### TasksPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/TasksPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** CRM task list with create/update/delete/status-change actions via optimistic writes.
- **Props:** `none` (route page)
- **Variants/State:** status labels (open/in_progress/completed/cancelled), filters, optimistic write state
- **Uses:** `CrmActionBar`, `CrmPageKit`, `CrmLoadErrorState`, `CrmWriteActionButton`, `useCrmOptimisticWrite`, records-api CRUD functions

### VehicleDetailPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/VehicleDetailPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Detail view for a derived CRM vehicle record with tabs (overview/relationships/provenance).
- **Props:** `none` (route param via `useParams`)
- **Variants/State:** tab state, vehicle class labels
- **Uses:** `CrmPageKit`, `CrmLoadErrorState`, `deriveVehicleRecords`, `deriveCrmPropertyRecords`

### VehiclesPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/VehiclesPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** List of derived CRM vehicle records with search/filters and pagination.
- **Props:** `none` (route page)
- **Variants/State:** vehicle class labels, search, pagination
- **Uses:** `CrmDataTableCard`, `CrmPageKit`, `CrmLoadErrorState`, `usePagination`, `deriveVehicleRecords`, `deriveCrmPropertyRecords`

#### apps/crm-app/src/features/decks

### DeckAnalyticsPage
- **Path:** `apps/crm-app/src/features/decks/pages/deck-analytics.tsx`
- **Kind:** react (page-level)
- **Purpose:** Analytics dashboard for decks (views/shares, category pie, weekly trend) from mock deck data.
- **Props:** `none` (route page)
- **Variants/State:** —
- **Uses:** `MiniAreaChart`, `MiniDonut` (`@wa-aas/ui-kit/primitives`), mock-decks data

### DeckCategoriesPage
- **Path:** `apps/crm-app/src/features/decks/pages/deck-categories.tsx`
- **Kind:** react (page-level)
- **Purpose:** Browse/filter deck categories (grid/list view, tag filter, search).
- **Props:** `none` (route page)
- **Variants/State:** grid/list view mode, search, selected tag
- **Uses:** `ImageWithFallback` (`@wa-aas/ui-kit/primitives`), mock-deck-categories data

### DeckCreationPage
- **Path:** `apps/crm-app/src/features/decks/pages/deck-creation.tsx`
- **Kind:** react (page-level)
- **Purpose:** Slide-based deck builder/editor with block types (text/image/table/quote/chart/etc.), hotkeys, and animated transitions.
- **Props:** `none` (route page)
- **Variants/State:** slide/block editing state, drag-reorder, hotkey-driven actions
- **Uses:** `useHotkey`, `motion`/`AnimatePresence` (motion/react)

### DeckDetailPage
- **Path:** `apps/crm-app/src/features/decks/pages/deck-detail.tsx`
- **Kind:** react (page-level)
- **Purpose:** Deck detail/preview page with sharing, analytics, activity log, and status controls.
- **Props:** `none` (route param via `useParams`)
- **Variants/State:** tabs, sharing/lock state, deck status (active/paused/archived)
- **Uses:** `toast`, mock-decks data (activityLog/dailyViews/tabItems)

### DecksListPage
- **Path:** `apps/crm-app/src/features/decks/pages/decks-list.tsx`
- **Kind:** react (page-level)
- **Purpose:** Full decks list/grid with filters, bulk selection, folder/tag management, sorting, and modals for create/delete/share.
- **Props:** `none` (route page)
- **Variants/State:** grid/list view, sort direction, tag/folder filters, selection state
- **Uses:** `Modal`, `ConfirmDialog`, `EmptyState`, `MiniDonut`, `MiniAreaChart` (`@wa-aas/ui-kit/primitives`), `toast`

### MediaKitsPage
- **Path:** `apps/crm-app/src/features/decks/pages/media-kits.tsx`
- **Kind:** react (page-level)
- **Purpose:** Media-kit management (brand assets, social platform links, kit types) with inline custom area chart.
- **Props:** `none` (route page); local `MiniAreaChart({ data, width, height })`
- **Variants/State:** —
- **Uses:** `Modal`, `ConfirmDialog`, `EmptyState` (`@wa-aas/ui-kit/primitives`), mock-media-kits data

### PitchDecksPage
- **Path:** `apps/crm-app/src/features/decks/pages/pitch-decks.tsx`
- **Kind:** react (page-level)
- **Purpose:** Pitch-deck management with data room files, financial models, compliance badges, sort/filter/search.
- **Props:** `none` (route page)
- **Variants/State:** type filter, sort by name/raise/meetings, expanded deck
- **Uses:** `CrmRechartsTooltip`, `Modal`/`ConfirmDialog`/`EmptyState`, recharts `AreaChart`/`BarChart` (`@wa-aas/ui-kit/apps/app-shell-app/shell_components/chart`)

### PropertyDecksPage
- **Path:** `apps/crm-app/src/features/decks/pages/property-decks.tsx`
- **Kind:** react (page-level)
- **Purpose:** Property-deck management (real-estate listings decks) with sort/filter and deck templates.
- **Props:** `none` (route page)
- **Variants/State:** type filter, sort by address/price/views
- **Uses:** `CrmRechartsTooltip`, `Modal`/`ConfirmDialog`/`EmptyState`, recharts components

### VSLTemplatesPage
- **Path:** `apps/crm-app/src/features/decks/pages/vsl-templates.tsx`
- **Kind:** react (page-level)
- **Purpose:** VSL (video sales letter) template library with A/B tests, script blocks, analytics, sort/filter.
- **Props:** `none` (route page)
- **Variants/State:** category filter, sort by name/rating/uses/conversion
- **Uses:** `CrmRechartsTooltip`, `Modal`/`ConfirmDialog`/`EmptyState`, recharts components

### WebinarKitsPage
- **Path:** `apps/crm-app/src/features/decks/pages/webinar-kits.tsx`
- **Kind:** react (page-level)
- **Purpose:** Webinar-kit management (registrations/attendance, engagement tools, mock attendees) with pie/area charts.
- **Props:** `none` (route page)
- **Variants/State:** type filter, sort by name/registrations/attendRate, expanded kit
- **Uses:** `Modal`/`ConfirmDialog`/`EmptyState`, recharts `AreaChart`/`PieChart`

#### apps/crm-app/src/features/documents

### BulkSendPage
- **Path:** `apps/crm-app/src/features/documents/pages/bulk-send.tsx`
- **Kind:** react (page-level)
- **Purpose:** Send a document template to multiple selected/custom contacts in bulk.
- **Props:** `none` (route page)
- **Variants/State:** selected template, selected contacts set, custom recipients list
- **Uses:** `getCrmDocumentWorkspaceQueryOptions`, `toast`

### ClauseLibraryPage
- **Path:** `apps/crm-app/src/features/documents/pages/clause-library.tsx`
- **Kind:** react (page-level)
- **Purpose:** Browse/manage reusable contract clauses by category with search.
- **Props:** `none` (route page)
- **Variants/State:** category filter, search
- **Uses:** `CrmEmptyState`, `CrmLoadErrorState`, `CrmPageLoadingState`, `toast`

### ComparePage
- **Path:** `apps/crm-app/src/features/documents/pages/compare.tsx`
- **Kind:** react (page-level)
- **Purpose:** Document version diff/comparison view (unified vs side-by-side) showing additions/removals.
- **Props:** `none` (route page)
- **Variants/State:** unified vs side comparison mode
- **Uses:** `getCrmDocumentCompareQueryOptions`

### ContactsPage
- **Path:** `apps/crm-app/src/features/documents/pages/contacts.tsx`
- **Kind:** react (page-level)
- **Purpose:** Contacts list scoped to the documents workspace, with search and tag colors.
- **Props:** `none` (route page)
- **Variants/State:** search
- **Uses:** `CrmPageLoadingState`, `CrmLoadErrorState`, `CrmEmptyState`, `tagColors`, `toast`

### DocumentDetail
- **Path:** `apps/crm-app/src/features/documents/pages/document-detail.tsx`
- **Kind:** react (page-level)
- **Purpose:** Full document detail view: status, signing history, activity feed, export, recipient management.
- **Props:** `none` (route param via `useParams`)
- **Variants/State:** tabs/sections, status color/label mapping
- **Uses:** `fetchCrmDocumentExportHtml`, `getCrmDocumentDetailQueryOptions`, `getCrmQueryOptions`, `toast`

### DocumentEditor
- **Path:** `apps/crm-app/src/features/documents/pages/document-editor.tsx`
- **Kind:** react (page-level)
- **Purpose:** Multi-step wizard to create/edit a document (start method, details, recipients, fields, pricing).
- **Props:** `none` (route page)
- **Variants/State:** wizard step state, uploaded file, pricing items, recipients
- **Uses:** `DetailsStep`, `RecipientsStep`, `StartStep`, `DocumentEditorProgressBar` (sibling files), `toast`, `tagColors`

### DetailsStep
- **Path:** `apps/crm-app/src/features/documents/pages/document-editor/DetailsStep.tsx`
- **Kind:** react
- **Purpose:** Wizard step for entering document title, description, folder, tags, language, and expiration.
- **Props:** `{ title; description; selectedFolder; selectedTags; language; expirationDays; onTitleChange; onDescriptionChange; onSelectedFolderChange; ... }` (controlled step form)
- **Variants/State:** —
- **Uses:** `tagColors`, `languages` (constants.tsx)

### DocumentEditorProgressBar
- **Path:** `apps/crm-app/src/features/documents/pages/document-editor/DocumentEditorProgressBar.tsx`
- **Kind:** react
- **Purpose:** Horizontal step-progress indicator for the document editor wizard, clickable to jump steps.
- **Props:** `{ step: WizardStep; stepIndex: number; onStepSelect: (step: WizardStep) => void }`
- **Variants/State:** —
- **Uses:** `wizardSteps` (constants.tsx)

### RecipientsStep
- **Path:** `apps/crm-app/src/features/documents/pages/document-editor/RecipientsStep.tsx`
- **Kind:** react
- **Purpose:** Wizard step to add/order/remove document recipients and set signing order (parallel/sequential).
- **Props:** controlled recipients list + handlers (name/email/order changes)
- **Variants/State:** signing order (parallel/sequential)
- **Uses:** —

### StartStep
- **Path:** `apps/crm-app/src/features/documents/pages/document-editor/StartStep.tsx`
- **Kind:** react
- **Purpose:** Wizard first step to choose how the document is started (template/upload/blank) and set initial title.
- **Props:** `{ startMethod; selectedTemplate; uploadedFileName; title; onStartMethodChange; onSelectTemplate; onUploadedFileNameChange; onTitleChange }`
- **Variants/State:** start method variants
- **Uses:** `startMethods` (constants.tsx)

### document-editor constants
- **Path:** `apps/crm-app/src/features/documents/pages/document-editor/constants.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Shared constants for the document editor wizard: recipient colors, field types, start methods, languages, wizard step definitions.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** lucide-react icons

### DocumentsPage
- **Path:** `apps/crm-app/src/features/documents/pages/documents.tsx`
- **Kind:** react (page-level)
- **Purpose:** Main documents list/grid with extensive filters (status/tag/folder), bulk actions, sorting, and pagination.
- **Props:** `none` (route page)
- **Variants/State:** grid/list view, sort key/dir, filters, selection
- **Uses:** `Modal`, `EmptyState` (`@wa-aas/ui-kit/primitives`), `tagColors`, `toast`

### documents/config
- **Path:** `apps/crm-app/src/features/documents/pages/documents/config.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Shared config/helpers for the documents list page: status filters, sort types, quick links, value/progress/expiry/status-color helpers.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** lucide-react icons, `Document`/`DocumentStatus` types

### ObligationsPage
- **Path:** `apps/crm-app/src/features/documents/pages/obligations.tsx`
- **Kind:** react (page-level)
- **Purpose:** Lists contract obligations derived from documents, with status badges (pending/in_progress/completed/overdue).
- **Props:** `none` (route page)
- **Variants/State:** status color/icon maps
- **Uses:** `buildAllObligations`, `getCrmDocumentsQueryOptions`, `CrmEmptyState`, `CrmLoadErrorState`, `CrmPageLoadingState`

### RenewalsPage
- **Path:** `apps/crm-app/src/features/documents/pages/renewals.tsx`
- **Kind:** react (page-level)
- **Purpose:** Lists documents/contracts with upcoming/due/overdue renewals.
- **Props:** `none` (route page)
- **Variants/State:** status color map (upcoming/due/overdue)
- **Uses:** `getCrmDocumentWorkspaceQueryOptions`, `CrmEmptyState`, `CrmLoadErrorState`, `CrmPageLoadingState`

### SignPage
- **Path:** `apps/crm-app/src/features/documents/pages/sign.tsx`
- **Kind:** react (page-level)
- **Purpose:** Public/embedded document signing flow with field entry, verification, and completion states.
- **Props:** `none` (route param via `useParams`)
- **Variants/State:** signing verification state, step navigation
- **Uses:** `getCrmDocumentDetailQueryOptions`, `getCrmPublicSigningSessionQueryOptions`, `toast`

### TemplatesPage
- **Path:** `apps/crm-app/src/features/documents/pages/templates.tsx`
- **Kind:** react (page-level)
- **Purpose:** Document template library with grid/list view, favorites, search, and variable/field browsing.
- **Props:** `none` (route page)
- **Variants/State:** grid/list view, starred filter
- **Uses:** —

#### apps/crm-app/src/features/growth

### EmailImportModal
- **Path:** `apps/crm-app/src/features/growth/components/EmailImportModal.tsx`
- **Kind:** react
- **Purpose:** Modal dialog to import email subscribers into an email list (CSV/paste-style import).
- **Props:** `{ lists: EmailList[]; onClose: () => void }`
- **Variants/State:** import form state
- **Uses:** `Button`, `Dialog`, `DialogContent/Description/Footer/Header/Title`, `Label` (`@wa-aas/ui-kit`), `useImportEmailSubscribers`

### PublicFormPreview
- **Path:** `apps/crm-app/src/features/growth/components/PublicFormPreview.tsx`
- **Kind:** react
- **Purpose:** Renders a live, read-only-ish preview of a public niche form inside the CRM app using the shared forms-schema config.
- **Props:** `{ formKey: string; variantKey?: string }`
- **Variants/State:** —
- **Uses:** `FormRenderer` (`@wa-aas/forms-react`), `formConfigs` (`@wa-aas/forms-schema`)

### EmailTemplatePicker
- **Path:** `apps/crm-app/src/features/growth/components/WorkflowBuilder/EmailTemplatePicker.tsx`
- **Kind:** react
- **Purpose:** Dropdown linking a workflow "Send Email" step to a saved composed email message, prefilling subject on selection.
- **Props:** `{ value: string; onSelect: (messageId: string, subject: string) => void }`
- **Variants/State:** —
- **Uses:** `useEmailMessages` (growth/email-audiences-api)
