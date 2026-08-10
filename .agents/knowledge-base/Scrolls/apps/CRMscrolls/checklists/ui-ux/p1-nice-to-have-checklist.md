# CRM UI/UX P1 Nice To Have Checklist

Purpose: define the next layer of CRM UI/UX improvements after P0 trust, navigation, and core workflow readiness are handled.

Review date: 2026-06-03

## P1 Definition

P1 means improvements that make the CRM feel cohesive, faster, and easier to operate at scale. These items should not block basic daily use, but they should be prioritized before exploratory product ideas.

## Shared Page Patterns

- [ ] Convert the highest-traffic non-core pages from one-off layouts to `CrmPageKit` primitives.
- [x] Create documented page templates for list, detail, dashboard, settings, editor, and workflow pages.
  - **Closed 2026-08-03 (swarm wave 5) — independently verifier-CONFIRMED before flipping.**
    Implementer evidence: NEW file apps/crm-app/crm_components/CrmPageTemplates.tsx (7 exported functions) + NEW shim apps/crm-app/src/app/crm_components/CrmPageTemplates.tsx. Ships exactly the six named archetypes as named exports -- CrmListPageTemplate, CrmDetailPageTemplate, CrmDashboardPageTemplate, CrmSettingsPageTemplate, CrmEditorPageTemplate, CrmWorkflowPageTemplate -- plus CrmWorkflowStepRail for flows that cannot host the full templ
    Verifier: Independently reproduced. All six named archetypes exist as named exports in the NEW file apps/crm-app/crm_components/CrmPageTemplates.tsx (CrmListPageTemplate, CrmDetailPageTemplate, CrmDashboardPageTemplate, CrmSettingsPageTemplate, CrmEditorPageTemplate, CrmWorkflowPageTemplate, plus CrmWorkflowStepRail), each preceded by a block comment naming the archetype, when to use it, and the failure it prevents; a shared CrmPageTemplateBaseProps keeps them prop-compatible. I re-ran their test verbatim: `bun test apps/crm-app/crm_components/CrmComponentGallery.test.ts` -> '56 pass / 0 fail / 113 expect() calls', TEST_EXIT=0, exact match to their report. I re-ran `bun run --cwd apps/crm-app check-ty
- [x] Add shared toolbar patterns for search, filters, saved views, bulk actions, refresh, and export.
  - **Closed 2026-08-03 (swarm wave 5) — independently verifier-CONFIRMED before flipping.**
    Implementer evidence: Built 5 new presentational, controlled toolbar primitives in NEW file apps/crm-app/crm_components/CrmPageKitPatterns.tsx: CrmToolbar (frame with `search`/`filters`/`actions`/`secondaryRow` slots), CrmSavedViewsMenu (views/activeViewId/onSelectView/optional onSaveView; shows an explicit "Unsaved view" option when activeViewId is null so the control cannot lie about which view is active), CrmBulkActionBar (returns null
    Verifier: All six named toolbar jobs now have a shared pattern, and I proved the four new ones RENDER, not just compile. My independent scratchpad probe (bun test probe.render.test.tsx from apps/crm-app/src/app) = 10 pass / 0 fail / 22 expect() / exit 0, asserting real rendered output: CrmSavedViewsMenu emits 'Unsaved view' + 'Mine (12)' when activeViewId is null; CrmBulkActionBar returns exactly '' at selectedCount=0 and 'role="status"' + '1,200 deals selected' at 1200; CrmExportButton emits title='No rows to export' + disabled; CrmRefreshButton emits 'Updated 10:00' + 'Refreshing'; CrmToolbar emits crm-toolbar with all four slots. Search/filters legs are NOT newly built and rest on WEAKER proof than
- [x] Add shared section patterns for KPI strips, queue cards, activity timelines, and related-record panels.
  - **Closed 2026-08-03 (swarm wave 5) — independently verifier-CONFIRMED before flipping.**
    Implementer evidence: Added the three that were missing, in CrmPageKitPatterns.tsx: CrmQueueCard (CrmQueueItem[] with title/meta/trailing/to/onClick), CrmActivityTimeline (ordered <ol> with rail; CrmActivityItem takes a PRE-FORMATTED timestamp string so the component never guesses a timezone or invents a relative time), CrmRelatedRecordPanel (CrmRelatedRecord has a `relation` field — "Primary contact" — because a bare list of names tells 
    Verifier: All FOUR named section patterns are covered, and I have executed render proof for every leg — including the one they only claimed by source reading. probe.render.test.tsx (10 pass / 22 expect / exit 0) rendered the three new ones: CrmQueueCard emits 'Nothing in this queue.' at items=[] and 'Row one' when populated; CrmActivityTimeline emits 'No activity recorded yet.' at items=[] and '<ol' + the caller's verbatim pre-formatted '2026-08-03 10:00 UTC'; CrmRelatedRecordPanel emits 'No related records linked yet.' at records=[] and 'Primary contact' when populated. The KPI-strip leg was NOT built this session and was claimed pre-existing on source reading alone, which the brief's ALREADY-DONE ru
- [ ] Standardize status chips across contacts, companies, offers, documents, integrations, and service runs.
- [x] Standardize page-level status banners for live, read-only, demo, hybrid, and needs-setup states.
  - **Closed 2026-08-03 (swarm wave 5) — independently verifier-CONFIRMED before flipping.**
    Implementer evidence: NOT already-done — my lane brief called this 'verify-and-pin-with-a-test' and that was wrong. The type listed five states but only THREE rendered: both CrmPageStatusBanner and CrmPageStatusMeta opened with `if (status === "live" || status === "demo") return null;`, so `demo` was dead code. That is a live sell-readiness bug: a page rendering demo figures announced nothing and read as production data. Three real call s
    Verifier: The demo-suppression bug was REAL — git show HEAD:CrmPageKit.tsx lines 211 and 258 both open with 'if (status === "live" || status === "demo")', so demo rendered nothing. I independently proved the fix by rendering, not by grep: probe2.render.test.tsx (6 pass / 0 fail / 32 expect / exit 0) renders CrmPageStatusBanner for every member of CRM_PAGE_STATUSES — 'live' returns exactly '', and read-only/hybrid/demo/needs-setup each emit crm-page-status-banner with their distinct label ('Read-only','Hybrid','Demo data','Needs setup') plus the caller's title AND description; CrmPageStatusMeta status='demo' now emits 'Demo data' where it previously emitted nothing. This row passes the same adoption te
- [ ] Standardize destructive-action confirmations and undo/recovery patterns.
- [ ] Standardize empty states so they include a single next action and optional secondary setup link.
- [ ] Standardize error states so they show user action, diagnostic detail, and retry behavior consistently.
- [x] Add a short internal usage note for each shared CRM page pattern.
  - **Closed 2026-08-03 (swarm wave 5) — independently verifier-CONFIRMED before flipping.**
    Implementer evidence: NEW file apps/crm-app/crm_components/README.md -- the nearest-README for the folder. Covers EVERY shared CRM page pattern, not just the new templates: (S2) 5 page-frame primitives, (S3) 7 toolbar/filter primitives, (S4) 5 section/state primitives, (S5) 8 loading skeletons, (S6) all 10 CrmPageKitPatterns.tsx patterns (CrmToolbar, CrmSavedViewsMenu, CrmRefreshButton, CrmExportButton, CrmBulkActionBar, CrmInlineEmpty, C
    Verifier: The 'each' quantifier holds under independent set-diff. I extracted every `^export function` name from apps/crm-app/crm_components/CrmPageKitPatterns.tsx (10: CrmInlineEmpty, CrmDiagnosticDetail, CrmToolbar, CrmSavedViewsMenu, CrmRefreshButton, CrmExportButton, CrmBulkActionBar, CrmQueueCard, CrmActivityTimeline, CrmRelatedRecordPanel) and grepped each against README.md -> ZERO missing. This was the real risk, because the machine ratchet deliberately does NOT follow CrmPageKit.tsx:43 `export * from "./CrmPageKitPatterns"`; the implementer disclosed that boundary rather than hiding it, and prose coverage is in fact complete, so the ratchet gap is a durability weakness, not a coverage gap -- a

## Navigation And Discoverability

- [ ] Add saved workspace shortcuts for frequently used routes.
- [ ] Add recently visited records and pages to the command palette.
- [x] Add route synonyms to command search for common CRM language.
  - **Closed 2026-08-03 (swarm wave 5) — independently verifier-CONFIRMED before flipping.**
    Implementer evidence: 30 CrmNavItem.keywords strings extended in apps/crm-app/crm_components/navigation.ts with the vocabulary an operator's previous CRM used. Examples: contacts += 'leads prospects clients database'; pipeline += 'kanban funnel forecast won lost'; offers += 'quotes proposals sku catalog'; automations/Workflows += 'sequence drip nurture cadence'; invoices += 'accounts receivable ar dunning outstanding'; suppression += 'dnc
    Verifier: Single-part, data-shaped row, and I verified the whole chain independently rather than taking the test on faith. SEAM CORRECT AND MATCHES END-TO-END. apps/app-shell-app/platform/app-shell/src/components/workspace-command-palette.tsx:59-63 itemSearchText = [label, description, section, ...keywords].join(' ').toLowerCase(); :137 filteredItems = items.filter(item => itemSearchText(item).includes(normalizedQuery)); libraries/search-contract/src/index.ts:184-186 normalizeQuery = value.trim().toLowerCase(). Substring matching on a lowercased haystack, so multi-word pinned terms ('book of business', 'accounts receivable', 'do not call', 'objection handling') really do match - they are not tokenized
- [ ] Add lightweight descriptions to grouped mobile More sections where route labels are ambiguous.
- [ ] Add local subnavigation for large workspaces such as Growth, Content, Sales, and Ops.
- [ ] Add "related pages" links on detail screens so users can move between record, activity, documents, and outreach context.
- [ ] Add route-level badges for setup-required, read-only, beta, and deferred surfaces.
- [ ] Make deferred/extended surfaces discoverable without making them look production-ready.
- [ ] Reduce the number of clicks from dashboard to common daily actions.
- [ ] Add a route coverage report that compares visible navigation, command palette entries, and route definitions.

## Data-Dense CRM Usability

- [ ] Add configurable table density: comfortable, compact, and condensed.
- [ ] Add column visibility controls to core CRM tables.
- [ ] Add saved filter presets for owner, status, segment, source, stage, last activity, and next action.
- [ ] Add batch select and bulk action affordances where backend write paths exist.
- [ ] Add inline previews for notes, recent activity, related company, and next task.
- [ ] Add row-level health markers for missing owner, stale activity, duplicate, invalid contactability, and blocked status.
- [ ] Add a consistent right-side inspector pattern for records selected from lists.
- [ ] Add optimistic state only where backend confirmation and rollback are implemented.
- [ ] Add copy-to-clipboard actions for email, phone, URLs, IDs, and record links.
- [ ] Add export affordances only after permission and data lineage are clear.

## Forms, Editors, And Write Paths

- [ ] Group long forms into meaningful sections with a sticky progress outline.
- [ ] Preserve unsaved changes across accidental route changes where feasible.
- [ ] Add field-level help for CRM-specific concepts such as lead score, segment, source, and suppression.
- [ ] Add consistent required-field, optional-field, disabled-field, and read-only-field styling.
- [ ] Add inline validation before submit for common record fields.
- [ ] Add success toasts that include the changed record and a next action.
- [ ] Add failed-write recovery that preserves user input.
- [ ] Add audit trail visibility on write-heavy surfaces.
- [ ] Add review-queue UX for changes that require approval before backend write.
- [ ] Add bulk-write preview and confirmation before applying changes to multiple records.

## Mobile And Tablet Experience

- [ ] Add mobile-specific list filters that avoid oversized desktop filter panels.
- [ ] Add swipe or quick-action patterns only for low-risk actions.
- [ ] Add bottom-sheet patterns for filters, record previews, and quick create.
- [ ] Keep primary mobile actions within thumb reach without hiding critical status information.
- [ ] Add compact dashboard queues that remain usable on 320px screens.
- [ ] Add tablet split-view patterns for list/detail workflows.
- [ ] Verify mobile More menu remains searchable or segmented when extended surfaces are enabled.
- [ ] Add mobile-safe chart alternatives for charts that become unreadable.
- [ ] Add offline/sync warnings that do not get hidden behind the bottom nav.
- [ ] Add mobile screenshot checks to the CRM visual QA routine.

## Visual System Cleanup

- [ ] Reduce CRM inline style usage by migrating repeated styles into shared classes or component variants.
- [ ] Reduce hard-coded color classes by migrating to design-system tokens.
- [ ] Define a CRM-specific density scale for operational screens.
- [ ] Define consistent chart colors and tooltip behavior.
- [ ] Define standard card radius, border, shadow, and spacing rules for CRM pages.
- [ ] Replace legacy decorative gradients with restrained status and information hierarchy.
- [ ] Keep light and dark themes visually aligned as the same product.
- [ ] Add a visual token audit to CRM quality gates.
- [ ] Add a small component gallery for CRM shell primitives.
- [ ] Document which visual patterns belong in `@wa-aas/ui` versus CRM-only local components.

## Performance Perception

- [ ] Add skeletons that match final layout dimensions for high-traffic pages.
- [ ] Add route-level loading labels that name what is being fetched.
- [ ] Defer expensive charts below primary operator actions.
- [ ] Avoid chart or table reflow after data loads.
- [ ] Prefetch likely next routes from dashboard queues and core list rows.
- [ ] Split very large page components when it improves interaction latency.
- [ ] Add lightweight progress feedback for long-running enrichment, sync, and import operations.
- [ ] Add stale-while-refresh indicators where data remains usable during refresh.
- [ ] Add performance budgets for first screen render of dashboard and core lists.
- [ ] Capture perceived-performance screenshots or videos for before/after comparison.

## Verification

- [ ] Re-run CRM readiness and app-local type gates after each pattern migration batch.
- [ ] Add component-level tests for shared CRM page patterns.
- [ ] Add visual smoke screenshots for dashboard, core list, detail, settings, and editor templates.
- [ ] Add route/nav coverage checks to prevent hidden or duplicate route drift.
- [x] Add a source audit trend report for legacy layout imports, inline styles, and hard-coded colors.
  - **Closed 2026-08-03 (swarm wave 5) — independently verifier-CONFIRMED before flipping.**
    Implementer evidence: NEW apps/crm-app/scripts/report-crm-source-audit-trend.mjs - executed successfully, exit 0, three times (--dry-run, then twice for real). Scans apps/crm-app/src + apps/crm-app/crm_components (584 source files, tests excluded) for exactly the three categories the row names: (1) legacy layout imports via the LegacyWorkspaceLayout / @wa-aas/workspace-ui/Legacy pattern lifted from crm-source-audit.test.ts; (2) inline sty
    Verifier: I re-ran and independently cross-checked rather than accepting the report. `bun apps/crm-app/scripts/report-crm-source-audit-trend.mjs --dry-run` from repo root: exit 0, 'Legacy layout imports 0 (0) / Inline style objects 4425 (0) / Hard-coded colours 0 (0), Scanned 585 source files' (585 not 584 because concurrent lanes added a file since their run; the (0) deltas prove it read the prior series). Re-ran from apps/crm-app cwd: byte-identical output, exit 0 - roots derive from `import.meta.dirname` (lines 40-47), not process.cwd(), so the pending package.json wiring will not misresolve. All three categories the row names are covered and the scanners are not vacuous: LEGACY_LAYOUT_PATTERN is v
- [ ] Update this checklist with completed migration batches and remaining high-traffic pages.
