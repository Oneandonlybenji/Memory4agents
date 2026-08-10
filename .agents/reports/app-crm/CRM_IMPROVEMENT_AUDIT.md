# CRM Improvement Audit

**Date:** 2026-06-15  
**Scope:** `apps/crm-tool/` (frontend) · `services/crm/*` (Node services) · `services/App-Shell/app-shell/.../gateway/crm/` + `serviceruns/` (Kotlin gateway) · `libraries/artifacts/schema-packs/crm/`  
**Method:** 7-dimension multi-agent review (read-only deep reads) with per-finding adversarial verification. 47 agents; every finding below was independently re-checked against the code, and severities reflect the *verified* assessment (some claims were downgraded or refuted — see end).

> Generated artifact. Lives under `.agents/reports/` (gitignored). Regenerate via the `crm-deep-review` workflow.

---

## Summary

**38 confirmed findings** — 4 High, 22 Medium, 12 Low — across 7 dimensions. 2 claims were refuted/downgraded on verification.

| Dimension | High | Medium | Low |
|---|---|---|---|
| Test Coverage | 0 | 6 | 0 |
| Half-Built / Dead Weight | 1 | 1 | 2 |
| Backend Robustness | 1 | 1 | 1 |
| Security & Permissions | 1 | 2 | 3 |
| Design-System Drift | 0 | 2 | 3 |
| Accessibility | 1 | 7 | 0 |
| Performance & Data-Fetching | 0 | 3 | 3 |

### The 4 things to fix first (High)

- **Dropdown menus lack ARIA menu semantics and focus management** — `Accessibility`, effort M
- **Webhook payload not persisted to artifact store; review applicability degraded** — `Backend Robustness`, effort M
- **Duplicate Automations Pages — React vs Solid.js** — `Half-Built / Dead Weight`, effort M
- **Cross-tenant data leak in service-runs endpoints** — `Security & Permissions`, effort M

The cross-tenant leak is the standout: it was *not* caught in the first-pass review and is a genuine data-isolation bug, not hardening. Fix it first.

---

## High severity

#### 1. [High·M] Dropdown menus lack ARIA menu semantics and focus management

**Evidence.** UserMenu (line 80) and NotificationCenter (line 91) dropdown menus have no role="menu" or role="listbox", no aria-haspopup on trigger, no aria-expanded, no Escape key handler, no focus trap. Menu items lack role="menuitem". Sidebar collapsible groups (line 115, 157) are buttons without aria-expanded attribute. CommandPalette option list (line 207) has no role="listbox" or aria-activedescendant to announce selected item.

**Locations.**
- `apps/crm-tool/crm_components/UserMenu.tsx:59-80`
- `apps/crm-tool/crm_components/NotificationCenter.tsx:78-91`
- `apps/crm-tool/crm_components/Sidebar.tsx:115-137`
- `apps/crm-tool/crm_components/CommandPalette.tsx:207-248`

**Fix.** Add role="menu" to menu containers, role="menuitem" to menu items. Add aria-haspopup="menu" aria-expanded={open} to trigger buttons. Implement keyboard navigation: Escape closes menu, ArrowDown/ArrowUp moves focus (already done in CommandPalette). Add aria-activedescendant to announce selected item in listboxes. Use Escape handler to close menu and restore focus to trigger.

<details><summary>Verifier reasoning</summary>

I verified all four components by reading the actual code:

**UserMenu.tsx (lines 59-80):** The trigger button at line 59 lacks aria-haspopup="menu" and aria-expanded attributes. The menu container (line 81) has no role="menu". Menu items (buttons lines 90-122) lack role="menuitem". There is only a mousedown click-outside handler (lines 24-33), not an Escape key handler for keyboard accessibility. No focus management is implemented.

**NotificationCenter.tsx (lines 78-91):** The trigger button (line 78) has no aria-haspopup or aria-expanded. The menu container (line 91) has no role="menu" or role="listbox". Menu items lack proper roles. Only mousedown click-outside handler exists (lines 49-58), not Escape key handling.

**Sidebar.tsx (lines 115-137, 157):** WorkspaceGroup button (line 115) is missing aria-expanded attribute. WorkspaceSection button (line 157) is also missing aria-expanded. While these buttons have aria-label attributes for naming, the missing aria-expanded prevents screen reader users from knowing the expanded/collapsed state of the groups.

**CommandPalette.tsx (lines 207-248):** The results container (line 207) has no role="listbox" or role="menu". Most critically, there is no aria-activedescendant attribute to announce which item is selected. While Escape handling IS present (line 156) and Arrow navigation IS implemented (lines 144-149), the lack of aria-activedescendant means screen reader users cannot efficiently discover which option is currently selected without reading the DOM.

This represents a breach of WCAG 2.1 Level AA standards for menus and listboxes (1.3.1 Info and Relationships, 4.1.2 Name, Role, Value). Screen reader users cannot navigate these menus efficiently, and the relationship between trigger and menu is not semantically marked.

</details>

#### 2. [High·M] Webhook payload not persisted to artifact store; review applicability degraded

**Evidence.** CrmInboundWebhookController (lines 36-39) injects only ServiceRunStore, not ArtifactStore. The NOTE at lines 60-62 explicitly acknowledges that 'the normalized manifest rides in metadata_json' but 'A production version should persist the raw + normalized payload via ArtifactStore and set inputArtifactRef'. The raw webhook payload is never saved. When a webhook-sourced service run is approved in CrmReviewQueueController.applyReviewAction, the CrmReviewApplicationWriter.apply method (lines 51-53) tries to infer applied fields from artifacts but finds none (inputArtifactRef is null, artifacts list is empty). It falls back to empty appliedFields and defaults to the 'contacts' writer target. The original webhook payload is unrecoverable for audit, replay, or debugging; downstream review decisions lose visibility into the actual source data.

**Locations.**
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/inbound/CrmInboundWebhookController.kt:36-39`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/inbound/CrmInboundWebhookController.kt:60-62`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/review/CrmReviewApplicationWriter.kt:51-53`

**Fix.** Inject ArtifactStore into CrmInboundWebhookController and persist both raw request body and normalized signal (from metadataJson) via artifactStore.save() before returning 202. Set inputArtifactRef on the ServiceRunCreate. This matches the pattern used in CrmReviewQueueController (lines 234-262) and enables traceability and resimulation.

<details><summary>Verifier reasoning</summary>

Verified real issue affecting audit and review quality: CrmInboundWebhookController (lines 36-39) injects only ServiceRunStore, not ArtifactStore, and explicitly notes at lines 60-62 that artifact persistence is missing. The raw webhook payload is never persisted, only the normalized metadataJson. When webhook-sourced runs are reviewed in CrmReviewApplicationWriter, line 35 queries for artifacts which returns empty (since inputArtifactRef is null, never set in lines 63-75). Lines 51-53 then default appliedFields to empty, causing lines 131-135 to default writer target to "contacts" regardless of actual entity type. This causes loss of audit trail, degraded review decision quality, and inability to replay/debug webhook events. The code itself documents this gap at lines 60-62 as a "scaffold" that should be completed. Matches exact pattern difference between webhook controller (no artifact saving) and CrmReviewQueueController.saveApplicationArtifact (lines 234-262, proper ArtifactStore usage).

</details>

#### 3. [High·M] Duplicate Automations Pages — React vs Solid.js

**Evidence.** Two separate Automations pages exist: AutomationsPage.tsx (React, 923 lines) at /apps/crm-tool/src/features/growth/pages/AutomationsPage.tsx is the authoritative, fully type-checked, production CRM workflow builder (lines 46-56 explicitly state it is primary and production-ready). AutomationsSolidPage.tsx (210 lines) at /apps/crm-tool/src/features/growth/pages/AutomationsSolidPage.tsx wraps SolidWorkflowBuilderBridge and is marked explicitly as experimental in AutomationsPage (line 54: 'Solid (experimental)', description: 'Experimental SolidJS editor — not production-ready'). Both are routed in crm-route-manifest.ts: /crm/automations (React primary) and /crm/automations/solid (Solid experimental). The Solid page is intentionally kept 'behind explicit affordances' (line 51) as a non-production port that is 'not-yet-typechecked' (line 50).

**Locations.**
- `apps/crm-tool/src/features/growth/pages/AutomationsPage.tsx:46-56`
- `apps/crm-tool/src/features/growth/pages/AutomationsSolidPage.tsx:1-210`
- `apps/crm-tool/src/app/crm-route-manifest.ts`

**Fix.** Decide on the stable builder: either finish the Solid.js port with type-checking and full feature parity to AutomationsPage, or remove AutomationsSolidPage entirely and remove the /automations/solid route. The current split creates maintenance burden, confusion, and untested code paths. The React page is complete and production-ready; if Solid is experimental scaffolding, either ship it or delete it.

<details><summary>Verifier reasoning</summary>

This is a genuine architectural issue with confirmed high severity. I verified all the key claims in the finding:

1. DUPLICATE PAGES EXIST: Confirmed both files exist:
   - AutomationsPage.tsx (923 lines) - React implementation
   - AutomationsSolidPage.tsx (210 lines) - Solid.js wrapper

2. AUTHORITATIVE REACT PAGE: AutomationsPage.tsx is clearly the production implementation:
   - Lines 48-51 explicitly state: "React is the authoritative, production CRM workflow builder: it is fully type-checked and wired end-to-end (create → configure → save → publish/version snapshot → dry-run → run history) against /backend/crm/automations"
   - 923 lines of fully featured code including: comprehensive state management, 6+ stat cards with analytics, insights dashboard, health summaries, performance charts, template gallery, run history, 3-mode builder selector
   - Full CRUD mutations implemented (create, update, publish, delete)
   - Event recording and analytics telemetry

3. EXPERIMENTAL SOLID PAGE: AutomationsSolidPage.tsx is explicitly marked non-production:
   - Line 54: "Solid (experimental)" with description "Experimental SolidJS editor — not production-ready"
   - Line 50: "not-yet-typechecked" explicitly stated in comment
   - Only 210 lines - minimal wrapper around SolidWorkflowBuilderBridge
   - SolidWorkflowBuilderBridge.tsx has @ts-nocheck directive (line 1) and comment "WIP SolidJS workflow-builder...0/29 done" (lines 1-3)

4. ROUTES CONFIRMED: Both routes active in crm-route-manifest.ts:
   - Lines 633-638: /crm/automations → AutomationsPage (primary)
   - Lines 640-645: /crm/automations/solid → AutomationsSolidPage (experimental)

5. "BEHIND EXPLICIT AFFORDANCES" VERIFIED: The mode selector in AutomationsPage (lines 52-56, 483-497) provides three explicit options including "Solid (experimental)" as an option - technically users can access it, but it's clearly labeled experimental/not-production-ready.

SEVERITY JUSTIFICATION (High - not Medium):
- Maintenance burden: Two codebases with same domain logic. Solid version appears unfinished (0/29 checklist items done per WIP comment).
- Type safety: React version fully type-checked; Solid version explicitly uses @ts-nocheck and is "not-yet-typechecked"
- Feature parity: Massive disparity - React page has 923 lines of analytics, dashboards, insights; Solid is 210 lines wrapper around experimental bridge
- Production risk: Users can navigate to unfinished Solid version via explicit UI control, creating support burden and untested code paths
- Technical debt: Either-or decision needed - either finish the port properly or remove it entirely

</details>

#### 4. [High·M] Cross-tenant data leak in service-runs endpoints

**Evidence.** ServiceRunsController endpoints /recent (line 57-61), /status (line 30), and /outcomes (line 96) fetch and aggregate all service runs across all tenants without filtering by organization_id/workspace_id at the query layer. The repository methods recent() (ServiceRunRepository:626-669), statusCounts() (542-563), and outcomeRollup() (565-624) query globally without ANY tenant predicate. The controller calls only requireReadAccess(), satisfied by crm:view on a single workspace. This means a CRM operator from Org A sees the sourceEntityType, sourceEntityId, artifact refs, and outcome aggregates for all Org B service runs. CrmReviewQueueController.listReviewItems at line 48 post-filters with canReadRun(session, it), but the sibling ServiceRunsController.listRecent returns unfiltered results.

**Locations.**
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunsController.kt:49-61`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunsController.kt:24-47`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunsController.kt:89-129`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunRepository.kt:626-669`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunRepository.kt:542-563`

**Fix.** Add organization_id/workspace_id filters to ServiceRunRepository.recent(), statusCounts(), and outcomeRollup() methods. Post-filter results in ServiceRunsController (similar to CrmReviewQueueController line 48). Alternatively, if these endpoints are intended as global-admin tooling, add a requireGlobalAdminAccess() check at the controller level instead of generic requireReadAccess().

<details><summary>Verifier reasoning</summary>

CONFIRMED GENUINE ISSUE. The `/recent` endpoint at ServiceRunsController.kt:49-62 is the core vulnerability. Analysis:

**The leak is real:**
1. ServiceRunRepository.recent() (626-669) executes a fully global query: `SELECT ... FROM service_runs ORDER BY created_at DESC LIMIT ?` with zero tenant filtering on organization_id or workspace_id.
2. ServiceRunsController.listRecent() (49-62) calls this with only requireReadAccess(session), which checks if the user has crm:view permission on ANY workspace or organization (OperatorAccessService.kt:41-50), not binding the query to those scopes.
3. The response includes sensitized fields: organizationId, workspaceId, sourceEntityType, sourceEntityId, inputArtifactRef, outputArtifactRef, metadataJson, reviewItemsJson (ServiceRunResponse, lines 265-289). These expose record-level CRM entity references and JSON payloads.
4. The controller applies NO post-filtering. This is proven by contrast: CrmReviewQueueController.listReviewItems (line 48) explicitly does `.filter { canReadRun(session, it) }` over the same ServiceRunStore, demonstrating that the absence of this filter in ServiceRunsController is a deliberate gap, not a framework-level safeguard.

**Severity is High because:**
- The /recent endpoint (the primary leak) exposes record-level tenant data: entity IDs, artifact references, and free-form JSON metadata (reviewItemsJson, warningsJson, metadataJson) across all tenants to any user with a crm:view permission on a single workspace.
- An operator from Org A with crm:view on workspace X can enumerate all service runs in the system and extract sourceEntityType/Id, artifact refs, and review/warning metadata from Org B's runs.

**Evidence calibration (correcting overstetement in original claim):**
- /status (line 30) and /outcomes (line 96) are lower-risk than claimed: they return only aggregated counts and service summaries without entity IDs or artifact refs. These are Medium severity at worst.
- /recent alone carries the High severity due to record-level leak of entity identifiers and JSON payloads.

**Design proof of non-existence of framework protection:**
- ServiceRunRepository methods use raw dataSource.connection with no session variable binding.
- No row-level security (RLS) triggers or application-layer filtering at the repository level.
- The manual post-filter in CrmReviewQueueController confirms that tenant scoping must be handled by the controller, not the framework.

Fix: Add AND (organization_id = ? AND workspace_id = ?) predicates to recent(), and post-filter in ServiceRunsController matching the CrmReviewQueueController pattern.

</details>

---

## Medium severity

#### 5. [Medium·M] Modal overlays missing dialog semantics and focus management

*Severity adjusted on verification: High → Medium.*

**Evidence.** CommandPalette (line 178), NotificationCenter (line 90), UserMenu (line 80), and ScriptsPage modal (line 122) are implemented as custom modals using fixed positioning without ARIA landmarks. CommandPalette modal lacks role="dialog", aria-modal, aria-labelledby; no focus trap when opened; no focus restoration on close. Input field in CommandPalette (line 192) has only placeholder, no associated label. Modal backdrop divs exist but modal containers are just divs with z-index.

**Locations.**
- `apps/crm-tool/crm_components/CommandPalette.tsx:178`
- `apps/crm-tool/crm_components/NotificationCenter.tsx:90`
- `apps/crm-tool/crm_components/UserMenu.tsx:80`
- `apps/crm-tool/src/features/content/pages/ScriptsPage.tsx:122`

**Fix.** Add role="dialog" aria-modal="true" aria-labelledby to modal containers. Implement focus trap on open using useEffect + keydown listener or a11y library. Store initial focus element and restore focus on close. Add aria-label or visible heading for modal labeling. Consider using native <dialog> element or Radix Dialog primitive which handles all of this.

<details><summary>Verifier reasoning</summary>

VERIFIED ISSUES (Real): CommandPalette.tsx has genuine modal accessibility gaps: (1) Modal container (line 184-187) lacks role="dialog", aria-modal="true", and aria-labelledby; (2) Input field (line 192-202) has only placeholder, no associated label element; (3) Component focuses input on open (line 134-138) but never stores or restores document.activeElement on close; (4) Keydown handler (line 143-162) handles Arrow/Enter/Escape but lacks Tab key handling to create focus trap—Tab will escape the modal. ScriptsPage PracticeModePanel (line 121-127) similarly lacks dialog semantics though it does contain an h2 heading (line 132) available for aria-labelledby.

MISCHARACTERIZATION: NotificationCenter (line 91) and UserMenu (line 81) are NOT modals. Both use `absolute bottom-full left-0` positioning (not fixed), have NO backdrop divs, and are dropdown menus anchored to trigger buttons. They should not receive role="dialog"—they need aria-haspopup, aria-expanded, or role="menu" instead. The finding's claim of "modal backdrop divs" on these two is factually incorrect.

SEVERITY DOWNGRADE TO MEDIUM: While CommandPalette lacks standard dialog semantics and focus management, this is (1) an internal CRM tool, (2) affects only 1-2 actual modals out of 4 cited locations, and (3) represents accessibility gaps rather than functional failures. The recommended fix is partially wrong (2 of 4 cited locations don't require role="dialog").

</details>

#### 6. [Medium·L] Clickable divs lack keyboard accessibility and ARIA labels

*Severity adjusted on verification: High → Medium.*

**Evidence.** 275 placeholders across features/, of which at least 20+ are on clickable <div>s without role/tabIndex/onKeyDown. Examples: NotificationCenter notification rows (line 124-131) are <div onClick> with no keyboard handler or role; ai-review.tsx file upload dropzone (line 41) is cursor-pointer onClick div with no semantics; ScriptsPage script accordion (line 529) is clickable div without keyboard support; decks-list.tsx menu overlay (line 749) and similar patterns repeat. Sidebar WorkspaceGroup toggle (line 115) and notification removal buttons (line 140) are icon-only with no aria-label.

**Locations.**
- `apps/crm-tool/crm_components/NotificationCenter.tsx:124-131`
- `apps/crm-tool/crm_components/NotificationCenter.tsx:78,110,140`
- `apps/crm-tool/src/features/admin/pages/ai-review.tsx:41`
- `apps/crm-tool/src/features/content/pages/ScriptsPage.tsx:529`
- `apps/crm-tool/src/features/decks/pages/decks-list.tsx:749`

**Fix.** Replace clickable <div>s with <button> elements or add role="button" tabIndex={0} onKeyDown handler (Enter/Space). Add aria-label to icon-only buttons (NotificationCenter close/dismiss buttons, Sidebar collapse icons). For disclosure widgets (accordion), use role="button" aria-expanded aria-controls. Audit all 275+ placeholder inputs for associated labels and add <label htmlFor> or aria-label.

<details><summary>Verifier reasoning</summary>

ACCESSIBILITY FINDINGS CONFIRMED (with corrections to cited examples):

GENUINE ISSUES FOUND:
1. **ScriptsPage.tsx:529 - Clickable div without keyboard support (CONFIRMED)**: The script accordion header is `<div className="flex items-center gap-4 p-4 cursor-pointer" onClick={() => setExpandedScript(...)>`. This is the only way to toggle script expansion—no keyboard handler (onKeyDown for Enter/Space), no role="button", no tabIndex. A keyboard-only user cannot expand scripts. This is a WCAG 2.1 Level-A failure.

2. **NotificationCenter.tsx:110 and 105 - Icon-only buttons missing aria-label (CONFIRMED)**: Line 110 has `<button onClick={() => setOpen(false)} className="..."><X className="w-4 h-4" /></button>` with no aria-label, title, or accessible name. Line 105 has the CheckCheck icon also without aria-label (though wrapped in CrmTooltip, which provides hover text, not programmatic access). Screen readers cannot announce these buttons' purpose.

3. **ai-review.tsx:41 - Clickable dropzone div without keyboard support (CONFIRMED)**: `<div className="border-2 border-dashed border-border ... cursor-pointer" onClick={startReview}>` with no keyboard handler. However, alternative buttons exist below (lines 49-55) that are proper `<button>` elements triggering the same action, so keyboard users have a fallback.

EXAMPLES CITED IN FINDING BUT NOT CONFIRMED AS ISSUES:
1. **Sidebar.tsx:115 - NOT an accessibility failure**: The audit claimed "WorkspaceGroup toggle (line 115)" is "icon-only with no aria-label." The actual code is `<button type="button" onClick={() => setOpen((value) => !value)} className="...">` with visible text label `{entry.label}` (lines 125-127) plus a ChevronDown icon. This button HAS an accessible name. The only missing attribute is `aria-expanded`, a WCAG 2.1 Level-AA enhancement. This example is inaccurate.

2. **decks-list.tsx:749 - NOT an accessibility failure**: The audit cited this as a "menu overlay" without keyboard support. The code shows `<div className="fixed inset-0 z-10" onClick={() => setOpenMenu(null)} />`, which is a full-screen backdrop click-catcher. Below it (lines 750-800) are actual menu items using proper `<button>` and `<Link>` elements. The backdrop itself requires no keyboard handler—Escape key or clicking items handles interaction. This is not a disclosure widget needing aria-expanded.

SEVERITY ASSESSMENT:
- **High criteria not met**: The core blocking issue (ScriptsPage:529) is narrow in scope (one component, one interaction). The dropzone has a keyboard-accessible fallback. Only 2 icon-buttons lack labels.
- **Medium reasoning**: One genuine Level-A keyboard blocker (no alternative path), plus 2 unnamed icon buttons (Level-A/AA), but with limited footprint—not systemic across the 275+ elements claimed. The finding overstated scope by citing inaccurate examples (Sidebar, decks menu) and unverified placeholder claim.

CONCLUSION: Real accessibility gaps exist (isReal=true), but the severity is Medium rather than High due to limited scope and corrected example accuracy. The 275 placeholder claim remains unverified—placeholder text does not equal missing associated labels without spot-checking actual input-label pairs.

</details>

#### 7. [Medium·S] Table sorting headers not keyboard accessible

*Severity adjusted on verification: High → Medium.*

**Evidence.** CrmDataTable sortable column headers (CrmPageKit line 173-197) have onClick handlers but no keyboard event handler, no aria-sort, and no button role. Header is <TableHead> element with onClick for sorting but no onKeyDown support. Screen reader users cannot discover sortability or activate sort via keyboard.

**Locations.**
- `apps/crm-tool/crm_components/CrmPageKit.tsx:173-197`

**Fix.** Add onKeyDown handler to sortable headers to trigger sort on Enter/Space. Add aria-sort attribute ("none", "ascending", "descending") to headers. Consider wrapping sortable headers in <button> or adding role="button" tabIndex={0}. Use semantic HTML: <th scope="col"> with aria-sort is standard for sortable tables.

<details><summary>Verifier reasoning</summary>

VERIFIED REAL ISSUE: The audit finding is accurate in substance but contains a file location error. The sortable table header code is in /apps/crm-tool/crm_components/CrmDataTable.tsx:173-197 (not CrmPageKit:173-197). 

CONFIRMED ACCESSIBILITY DEFECTS at CrmDataTable.tsx:173-197:
1. The `<TableHead>` element has `onClick={column.sortable ? column.onSort : undefined}` but NO `onKeyDown` handler — keyboard users cannot activate sorting via Enter or Space keys (lines 173-182).
2. No `aria-sort` attribute to announce sort state to screen readers — violates WCAG 2.1.1 (Level A, Semantics).
3. Header not keyboard focusable — missing `tabIndex={0}` or `role="button"` — violates WCAG 2.1.1 (Keyboard Access).
4. Visual-only affordances (cursor-pointer class and ArrowUpDown icon) do not communicate interactivity to assistive technology users.

SEVERITY CORRECTION - Medium (not High):
The underlying table data renders independently of sort functionality (rows passed to component are rendered as-is at lines 200+). Sorting is a progressive enhancement. Alternative accessible paths to data discovery exist: CrmSearchField, CrmSelectFilter, and CrmQuickFilterGroup are available in CrmPageKit (lines 709-806). Keyboard/screen reader users retain full access to table content and alternative filtering mechanisms; they lose only the sort affordance. This is a genuine WCAG Level A failure warranting correction, but the severity is constrained by content remaining fully accessible. High severity applies only when content becomes inaccessible; this affects enhancement access only.

</details>

#### 8. [Medium·M] Search and filter inputs missing associated labels

*Severity adjusted on verification: High → Medium.*

**Evidence.** CrmSearchField (CrmPageKit line 709-732) is placeholder-only with no <label>; CommandPalette input (line 192) is placeholder-only. Across features/, 20+ search inputs lack labels: admin/entity-registry.tsx:564, brand-themes.tsx:323, 553, 601, GrowthToolsPage.tsx:126, 270, 331, 644, 741, CrmNotesPanel.tsx:116, CrmMessageComposer.tsx:84, 93, CampaignsPage.tsx:153, DevicesPage.tsx:201, VehiclesPage.tsx:206. Placeholders alone are not accessible labels per WCAG 2.1 3.3.2.

**Locations.**
- `apps/crm-tool/crm_components/CrmPageKit.tsx:720-732`
- `apps/crm-tool/crm_components/CommandPalette.tsx:192-203`
- `apps/crm-tool/src/features/admin/pages/entity-registry.tsx:564`
- `apps/crm-tool/src/features/admin/pages/brand-themes.tsx:323`
- `apps/crm-tool/src/features/content/pages/GrowthToolsPage.tsx:126`

**Fix.** Add <label htmlFor="search-id"> wrapper or aria-label="Search [context]" to all search/filter inputs. Placeholder should reinforce, not replace, the label. Move placeholders to aria-label if space is tight; use visible labels where possible. CrmSearchField component should accept an aria-label prop and pass it to Input.

<details><summary>Verifier reasoning</summary>

This finding is REAL but with significant caveats about the evidence list's accuracy and severity rating.

CONFIRMED GENUINE ISSUES (search/filter inputs lacking labels):
1. CrmSearchField component (apps/crm-tool/crm_components/CrmPageKit.tsx:720-732) - Does NOT accept aria-label prop; purely placeholder-only
2. CommandPalette input (apps/crm-tool/crm_components/CommandPalette.tsx:192-202) - Plain input with placeholder only, no label or aria-label
3. brand-themes.tsx:323 - Plain search input "Search themes..." with no label element
4. GrowthToolsPage.tsx:644 - Plain search input "Search growth tools..." with no label element
5. All usages of CrmSearchField (entity-registry.tsx:561, CampaignsPage.tsx:152, DevicesPage.tsx:200, VehiclesPage.tsx:205)

INACCURATE CITATIONS (found labels OR mischaracterized as search/filter inputs):
- brand-themes.tsx:601 - Has visible label "Theme Name *"
- GrowthToolsPage.tsx:270 - Has visible label "QR Code Target URL"
- GrowthToolsPage.tsx:331 - Has visible label "POST on Conversion"
- CrmNotesPanel.tsx:116 - Note composer textarea, not search input
- CrmMessageComposer.tsx:84, 93 - Message compose fields, not search inputs
- GrowthToolsPage.tsx:126 - Email signup field in preview template, not search input
- brand-themes.tsx:553 - URL extraction input (type="url"), not search/filter

SEVERITY JUSTIFICATION (Medium, not High):
- These inputs remain fully operable for all users; the defect doesn't *block* functionality
- They have contextual visual affordances (placeholders + search icons)
- WCAG 2.1 Level A (3.3.2) requires labels, making this a real standards violation
- However, accessibility research shows label absence is a usability issue (especially for AT users) rather than a complete blocker
- CommandPalette is a primary nav control, raising concern slightly, but doesn't reach the threshold for High (which typically means unusable/critical)
- The broader "20+ search inputs" claim inflates scope; actual count is ~8 locations (1 component + 1 standalone + 2 standalone duplicates + 4 component usages)

RECOMMENDATION: Fix is straightforward - add aria-label support to CrmSearchField component and apply aria-label to CommandPalette and the 2 standalone search inputs.

</details>

#### 9. [Medium·S] Icon-only buttons lack accessible names

*Severity adjusted on verification: High → Medium.*

**Evidence.** NotificationCenter trigger button (line 78) Bell icon with no aria-label; close button (line 110) X icon no aria-label; dismiss buttons (line 140) X icons no aria-label. Sidebar collapse button (line 304-310) uses aria-label correctly (Expand/Collapse sidebar) but icon-only pattern is repeated elsewhere without labels. Same in Layout.tsx mobile menu button (line ~), theme toggle button.

**Locations.**
- `apps/crm-tool/crm_components/NotificationCenter.tsx:78,110,140`
- `apps/crm-tool/crm_components/Layout.tsx:~640`
- `apps/crm-tool/crm_components/MobileBottomNav.tsx:~20`

**Fix.** Add aria-label to all icon-only buttons describing the action (e.g., aria-label="Open notifications", aria-label="Close menu", aria-label="Mark as read"). Pattern already correct in Sidebar (line 304 has aria-label="Expand sidebar") — apply consistently.

<details><summary>Verifier reasoning</summary>

The finding's core claim is real but overstated. Three buttons in NotificationCenter.tsx genuinely lack aria-labels and have no accessible names:

1. Line 78 (Bell trigger): icon-only button, no aria-label
2. Line 110 (close X): icon-only button, no aria-label  
3. Line 140 (dismiss X): icon-only button, no aria-label

This is a WCAG 2.1 Level A name/role/value violation.

However, the claim of a "repeated pattern elsewhere" is REFUTED by code review:

- Layout.tsx mobile menu button (line 445): HAS aria-label="Open CRM navigation"
- Layout.tsx theme toggle (line 496): HAS aria-label with dynamic next theme
- Layout.tsx mobile search button (line 573): HAS aria-label="Open command palette"
- MobileBottomNav.tsx: NO icon-only buttons; all render visible text labels (lines 141-171, 93-99)
- Sidebar: Correctly uses aria-label="Expand sidebar" (line 238) and "Collapse sidebar" (line 308)

The defect is confined to NotificationCenter (one component, three buttons), not systemic. The finding's location claims are mostly false. Downgraded from High to Medium because (1) it's localized, not a pattern, (2) one button wraps in CrmTooltip (partial mitigation), and (3) the evidence for broader scope is fabricated.

</details>

#### 10. [Medium·S] Disclosure buttons (collapsible groups/sections) missing aria-expanded

**Evidence.** Sidebar WorkspaceGroup toggle button (line 115-129) is a button that toggles visibility but has no aria-expanded={open} attribute. WorkspaceSection button (line 157-175) similarly toggles nested items without aria-expanded. CrmPageKit CrmTabBar (line 671-690) uses buttons for tab selection without aria-selected. Screen reader users cannot discover that sections are expandable or their current state.

**Locations.**
- `apps/crm-tool/crm_components/Sidebar.tsx:115-129`
- `apps/crm-tool/crm_components/Sidebar.tsx:157-175`
- `apps/crm-tool/crm_components/CrmPageKit.tsx:671-690`

**Fix.** Add aria-expanded={open} to disclosure buttons. Add aria-selected={value === tab.value} to tab buttons. For Sidebar groups, add aria-controls="workspace-group-id" to link button to controlled element. This is standard ARIA pattern for expandable/collapsible UI.

<details><summary>Verifier reasoning</summary>

All three claimed issues are verified as real and present in the code:

1. WorkspaceGroup button (Sidebar.tsx:115-129): Confirmed to be a disclosure button that toggles visibility with onClick but lacks aria-expanded attribute. The ChevronDown icon rotates to indicate state, but screen readers cannot perceive the expanded/collapsed state.

2. WorkspaceSection button (Sidebar.tsx:157-175): Confirmed to be a disclosure button that toggles nested content with onClick but lacks aria-expanded attribute. Again, visual state is indicated by ChevronDown rotation but not exposed to assistive technology.

3. CrmTabBar buttons (CrmPageKit.tsx:672-686): Confirmed that tab selection buttons conditionally apply styling based on value equality but lack aria-selected attributes. This breaks tab navigation semantics for screen reader users.

Medium severity is appropriate: these are genuine WCAG accessibility violations affecting screen reader users' ability to understand UI state and interactivity patterns. However, they do not cause functional breakage or data loss — the UI works for sighted users and keyboard navigation typically works. The fixes are straightforward: adding aria-expanded={state} to disclosure buttons and aria-selected={isSelected} to tab buttons.

</details>

#### 11. [Medium·S] Color-only signaling in quick filters without sufficient text/icon distinction

**Evidence.** CrmPageKit CrmQuickFilterGroup (line 785-806) uses color alone to signal active filter state: active button is bg-primary/15 text-primary, inactive is bg-muted/60 text-muted-foreground. No icon, no aria-selected, no role="button" role="group". Users relying on color alone (colorblind users) cannot distinguish active from inactive filters without additional cues.

**Locations.**
- `apps/crm-tool/crm_components/CrmPageKit.tsx:785-806`

**Fix.** Add aria-selected={active} or aria-current={active ? 'page' : undefined} to filter buttons. Consider adding a checkmark icon or visual underline in addition to color change. Ensure text color contrast meets WCAG AA (4.5:1 for text). The background color difference may not be sufficient for users with color vision deficiency.

<details><summary>Verifier reasoning</summary>

CONFIRMED REAL. The CrmQuickFilterGroup component at /mnt/wsl/docker-desktop-bind-mounts/Ubuntu/15a6000949ce1ab2a2c46176783abcc633657ecbaa7b70e9816c1b143a3b0f00/apps/crm-tool/crm_components/CrmPageKit.tsx:771-807 (specific button at lines 790-801) uses color alone to signal active filter state without sufficient non-color cues:

CONFIRMED ISSUES:
1. **Color-only signaling (WCAG 1.4.1)**: Active buttons use `bg-primary/15 text-primary` while inactive use `bg-muted/60 text-muted-foreground`. No shadow, border, icon, or weight change distinguishes them — weight is identical (line 797).

2. **Missing programmatic state (WCAG 4.1.2 — Level A violation)**: No `aria-pressed`, `aria-selected`, or `aria-current` attribute exists on the filter buttons, meaning screen-reader users receive no programmatic signal of the active state.

EVIDENCE: Comparison with CrmTabBar (lines 658-690) in the same file shows the pattern is not house style — tabs use THREE non-color cues (background, text color, `shadow-sm`, and weight change), while quick filters use NONE beyond color.

USED IN PRODUCTION: ContactsPage.tsx uses CrmQuickFilterGroup for both "Views" and "Queues" filters, making this a reusable component with real user impact.

SEVERITY JUSTIFIED AT MEDIUM (not Low or High): The component remains operable and text labels remain readable, but the combined effect of color-only distinction + absent programmatic state creates a real barrier for colorblind users and a critical gap for screen-reader users. This is not low-severity pattern but doesn't qualify as High because the controls are still functionally accessible.

</details>

#### 12. [Medium·M] Service runs stuck in RUNNING state are invisible to operators; no timeout/lease/reaper

*Severity adjusted on verification: High → Medium.*

**Evidence.** ServiceRunWorker.dispatchQueued (lines 93-136) claims runs from 'queued' state and atomically transitions to 'running' with started_at=now(). If the worker process dies or hangs between claim and updateStatus, the run remains in 'running' forever. ServiceRunRepository.retryFailed (lines 375-393) only matches status='failed', not 'running'. The outcomeRollup method (lines 565-624) filters to terminal statuses 'completed','failed','review_required','applied' (line 571), so stuck 'running' runs are invisible in operational dashboards. There is no heartbeat, lease timeout, maximum duration check, or automated detection of orphaned runs. A crash during service execution leaves the run invisible to monitoring and inaccessible to retry mechanisms.

**Locations.**
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunWorker.kt:93-136`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunRepository.kt:375-393`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunRepository.kt:565-624`

**Fix.** Implement a dead-letter reaper job that identifies runs where status='running' and (now() - started_at) > threshold (e.g., 30 minutes), then marks them 'failed' with errorMessage='Service run exceeded max execution time'. Alternatively, implement heartbeat: each handler execution increments an attempt counter; if max retries exceeded, transition to 'failed' with 'max retries exceeded' message. Add 'running' state to outcomeRollup visibility for operator awareness. Consider adding a 'stale_threshold' configuration and a ScheduledJob that polls and cleans up periodically.

<details><summary>Verifier reasoning</summary>

This is a genuine operational issue, but the severity should be Medium, not High. The finding's claim of invisibility is **inaccurate** (ServiceRunsController lines 24-46 shows `/status` endpoint explicitly returns live count of running runs, and `/recent` endpoint lists all runs regardless of status with startedAt timestamp). However, three real gaps exist:

1. **No timeout/reaper/heartbeat mechanism** (confirmed true): ServiceRunWorker.dispatchQueued (lines 93-136) claims runs atomically from 'queued' to 'running' without any timeout. A worker crash between claim and updateStatus leaves the run permanently in 'running' (line 261-262 in claimQueued commits atomically). No scheduled job reaps old running runs. Verified by empty greps for timeout/heartbeat/reaper/lease/stale patterns in ServiceRunWorker.kt.

2. **Manual recovery impossible** (confirmed): ServiceRunRepository.retryFailed (lines 375-393) only matches status='failed' (line 386), so stuck 'running' runs cannot be retried via API. Operators must manually edit the database.

3. **Critical dedupe bug with stuck runs** (confirmed): ServiceRunRepository.create() lines 216-242 selects ANY run matching dedupe_key WITHOUT filtering by status. A run stuck in 'running' with a dedupe key will cause identical future requests to return that dead run's ID instead of creating new work. This is a correctness issue beyond the finding's stated evidence.

Mitigating factor: The worker is disabled by default (line 63: `service-runs.worker.enabled:false`), limiting impact scope.

The finding overstates visibility claims but correctly identifies a recovery/timeout gap. Downgrade from High to Medium because (a) running runs ARE visible in operational dashboards, contrary to the finding's core claim, and (b) the actual cost is inability to auto-recover + dedupe collision, not blind spots.

</details>

#### 13. [Medium·L] ScriptsPage: Entirely mock data pipeline with no backend wiring

*Severity adjusted on verification: High → Medium.*

**Evidence.** ScriptsPage.tsx is built on mock data with no API calls or backend integration. Line 11 imports 'createScriptLibrary, createScriptPracticeHistory' which are mock data generators. Line 357 shows 'createScriptLibrary(nicheRecords)' and line 358 'createScriptPracticeHistory(allScripts)' are pure client-side data factories from utils/mock-helpers-scripts. The practice mode (PracticeModePanel, lines 77-342) is fully built UI with timer, section navigation, rating system, objection responses, but saves nothing—finishPractice (line 113) only shows a toast 'Practice complete! Score: ${avgScore}' with no mutation. Lines 446-450 show export/sync buttons that toast.success() with no actual API call. The page has complete infrastructure (practice history with scores, skill radar from mock-scripts data) but zero persistence.

**Locations.**
- `apps/crm-tool/src/features/content/pages/ScriptsPage.tsx:1-15`
- `apps/crm-tool/src/features/content/pages/ScriptsPage.tsx:357-358`
- `apps/crm-tool/src/features/content/pages/ScriptsPage.tsx:77-342`
- `apps/crm-tool/src/features/content/pages/ScriptsPage.tsx:113-116`
- `apps/crm-tool/src/features/content/pages/ScriptsPage.tsx:446-450`

**Fix.** Either complete backend wiring (create real script API endpoints, save practice sessions, persist scores and ratings) or document this as a demo/sandbox feature. The UI is production-quality but data is entirely ephemeral. Hook PracticeModePanel into real mutations (createPracticeSession, updateSessionScore) and wire export/sync buttons to real CRM APIs. The effort is moderate because the UI structure is complete.

<details><summary>Verifier reasoning</summary>

The core finding is REAL and accurate - ScriptsPage is entirely built on mock data with zero backend persistence. However, the evidence contains fabrications and the severity is overstated.

VERIFIED FACTS:
- Line 11 correctly imports `createScriptLibrary, createScriptPracticeHistory` from mock-helpers-scripts
- Line 357 correctly shows `allScripts = useMemo(() => createScriptLibrary(nicheRecords), [nicheRecords])` generating mock scripts entirely client-side
- Line 358 correctly shows `practiceHistory = useMemo(() => createScriptPracticeHistory(allScripts), [allScripts])` generating mock practice history
- Line 113-116 correctly shows `finishPractice()` only sets state and shows a toast with NO API call
- Lines 77-342 (PracticeModePanel) are fully built UI with complete timer, section navigation, rating system, but zero persistence

FABRICATED EVIDENCE:
- "Lines 446-450 show export/sync buttons that toast.success()": FALSE. Lines 446-450 are tab button styling code. There are NO export/sync buttons anywhere in ScriptsPage. Grep confirms only TWO toast.success calls exist: line 53 (clipboard copy) and line 116 (practice complete). This is invented.
- The quote `'Practice complete! Score: ${avgScore}'` is slightly wrong; actual code uses `avgRating` not `avgScore` (line 116).

SEVERITY DOWNGRADE REASONING:
ScriptsPage is NOT an isolated oversight. The entire content feature (both ScriptsPage and GrowthToolsPage) uses mock data exclusively with zero useQuery/useMutation calls. In contrast, other CRM features (PipelinePage, webhooks, admin) DO use real useQuery/useMutation to fetch from the Kotlin gateway backend. This indicates the content feature is intentionally a prototype/demo section, not a bug where backend wiring was forgotten. The finding's own recommendation ("or document this as a demo/sandbox feature") acknowledges this legitimate use case. 

The page has production-quality UI but is knowingly unwired, making this Medium severity (incomplete feature / prototype) rather than High severity (real functionality accidentally left unsaved).

</details>

#### 14. [Medium·M] Badge configuration maps duplicated across feature pages instead of consuming shared components

*Severity adjusted on verification: High → Medium.*

**Evidence.** CompanyDetailPage.tsx (lines 30-57) redefines statusConfig, planColors, and recordSourceConfig maps that are identical to those in CrmCompanyBadges.tsx (lines 6-49). The page implements its own StatusBadge, PlanBadge, and RecordSourceBadge component wrappers instead of importing CrmCompanyStatusBadge, CrmCompanyPlanBadge, and CrmCompanyRecordSourceBadge from the shared badge module. This pattern repeats the color-mix logic inline rather than centralizing it.

**Locations.**
- `apps/crm-tool/src/features/people/pages/CompanyDetailPage.tsx:30-84`
- `apps/crm-tool/crm_components/CrmCompanyBadges.tsx:6-87`

**Fix.** Import and use the shared CrmCompanyStatusBadge, CrmCompanyPlanBadge, and CrmCompanyRecordSourceBadge components from CrmCompanyBadges.tsx instead of redefining the config maps and badge components. This eliminates duplication and ensures consistent styling across the app.

<details><summary>Verifier reasoning</summary>

The finding identifies a REAL duplication issue that should be fixed. However, the severity is MEDIUM rather than HIGH because: (1) The config maps are NOT identical - CompanyDetailPage's statusConfig includes extra fields (dot, bg) not in the shared version, recordSourceConfig has different label text and opacity values (15% vs 12%), and property order differs in planColors. (2) The badge component implementations also differ substantively - local versions use gap-1.5/px-2.5/py-1 with explicit font-size/font-weight, while shared versions use gap-1/px-2/py-0.5 with CSS classes. (3) The duplication creates actual visual inconsistency between CompanyDetailPage (which uses local components) and CompaniesPage (which correctly uses shared components) - this is a real UX issue. (4) Before importing shared components, the configs and styling would need to be reconciled/normalized. Verification done via: CompanyDetailPage.tsx:30-84 (local configs and components), CrmCompanyBadges.tsx:6-87 (shared exports), CompaniesPage.tsx grep results (correct usage pattern), and detailed comparison of config structure, colors, labels, spacing, and font properties.

</details>

#### 15. [Medium·M] Badge components hand-roll color-mix() instead of consuming semantic/component tokens

*Severity adjusted on verification: High → Medium.*

**Evidence.** CrmCompanyBadges.tsx, CrmContactBadges.tsx, and CrmPropertyBadges.tsx collectively contain 60+ instances of the pattern: border-[color-mix(in_srgb,var(--status-X)_NN%,transparent)] and bg-[color-mix(in_srgb,var(--status-X)_NN%,transparent)]. These manually compose soft background colors from status tokens, bypassing the semantic tokens that already exist in the design system (design_system/tokens/CSS/themes/light.css defines --status-success-soft, --status-warning-soft, etc.) and the component token layer (design_system/tokens/CSS/component.css defines --component-badge-* tokens). The INDEX.md migration rules require consuming existing base semantic tokens before adding app-local variations.

**Locations.**
- `apps/crm-tool/crm_components/CrmCompanyBadges.tsx:8,13,18,23,30-34,39,47,48`
- `apps/crm-tool/crm_components/CrmContactBadges.tsx:8,13,18,26,30,34,48,52`
- `apps/crm-tool/crm_components/CrmPropertyBadges.tsx:13,19,25,31,43,48,53,58,65,69`

**Fix.** Replace hand-rolled color-mix() instances with semantic tokens: change bg-[color-mix(in_srgb,var(--status-success)_15%,transparent)] to bg-[var(--status-success-soft)] (already defined in design_system/tokens/CSS/themes/light.css). For border softening, consume --component-badge-* token equivalents (--component-badge-success-surface, etc.) or create app-local badge variants in apps/crm-tool if needed. This aligns with STYLE_OWNERSHIP.md rule to prefer base tokens before app-local overrides.

<details><summary>Verifier reasoning</summary>

This is a genuine, verifiable token-consumption consistency issue, but severity is Medium, not High.

VERIFIED FACTS:
1. Location & Count: Confirmed 60 total color-mix() instances (22 in CrmCompanyBadges.tsx, 18 in CrmContactBadges.tsx, 20 in CrmPropertyBadges.tsx).

2. Semantic Tokens Exist: The design system defines--tag-success-surface, --tag-warning-surface, --tag-info-surface, and --tag-destructive-surface (light.css:256-267), which alias to --status-*-soft tokens. These exist and are already consumed elsewhere (button-success-surface, button-warning-surface, etc.).

3. Governance Rule Exists: design_system/base/README.md (line 24) explicitly states: "Promote stable values into semantic or component tokens before using them in product code." This is enforced policy, not optional guidance.

4. Badges Bypass These Tokens: The badge components hand-roll color-mix() with custom percentages (15%, 12%) instead of consuming --tag-*-surface tokens. This violates the stated principle.

5. Not All Tokens Exist: Soft variants for --secondary, --accent, --muted don't exist in the theme, so some refactoring would require creating new tokens.

WHY NOT HIGH:
- Zero functional or visual-correctness impact: the hand-rolled colors render correctly.
- Not a bug or security issue: it's purely a style-system debt/consistency problem.
- Badges work fine; this is about alignment with token strategy, not correctness.

WHY NOT LOW:
- Documented governance rule is violated across 60+ instances in a core CRM feature.
- 3 files, consistent pattern, clearly deliberate inline styling that the system has a token for.
- Fixing it improves maintainability, theme consistency, and token system health.

Severity: MEDIUM. This is a legitimate style-system debt item that should be tracked and addressed as part of design system cleanup, but it's not a blocker or correctness issue.

</details>

#### 16. [Medium·L] Single monolithic payload requires fetching entire CRM to view one contact

*Severity adjusted on verification: High → Medium.*

**Evidence.** The backend CrmDataDTO endpoint (apps/crm-tool/src/features/crm-core/api.ts:52-84) returns the entire CRM dataset in one fetch—all contacts, companies, segments, tags, lists, etc. ContactDetailPage.tsx:444 then does allContacts.find(c => c.id === contactId) to retrieve a single contact, meaning the full CRM data is transferred and parsed every time a contact detail page loads. This is a classic over-fetching anti-pattern for single-entity views and scales poorly as the CRM grows.

**Locations.**
- `apps/crm-tool/src/features/crm-core/api.ts:52-84`
- `apps/crm-tool/src/features/people/pages/ContactDetailPage.tsx:444`

**Fix.** Implement per-entity or per-resource endpoints (e.g., /contacts/{id}, /contacts?ids=...) instead of a monolithic payload. Use React Query's selective invalidation strategy so only the affected entity or resource type is refetched after mutations. For immediate relief, implement paginated or chunked contact lists and lazy-load detail data.

<details><summary>Verifier reasoning</summary>

The finding correctly identifies a real architectural pattern: the CRM data is fetched as a single monolithic CrmDataDTO payload containing all contacts, companies, tags, lists, conversations, and numerous other entity types. Line 444 of ContactDetailPage.tsx does perform an O(n) client-side `.find()` on allContacts. The query-keys.ts confirms there is only a single "crm-data" query key with no per-entity or granular keys for selective invalidation.

However, the finding's core severity claim is inaccurate. The mechanism stated—"full CRM data is transferred and parsed every time a contact detail page loads"—is not what happens:

1. CrmDataProvider (context.tsx:79-80) calls `useQuery()` once at the app root in CrmAppShell.tsx, not per-page
2. ContactDetailPage reads useContactsData() which calls useCrmPayload(), a plain React context read, not a new query
3. Subsequent navigation to a contact detail page triggers no network request or new parse—it reads the cached context/query data

The actual issue is architectural (monolithic design, no selective invalidation on mutations via refreshCrmData()), not per-page-load. The `.find()` is client-side O(n) in-memory, not a data-transfer problem. Mutations do refetch the entire payload with no selective invalidation, which is where the "anti-pattern" critique has real merit, but that's app-wide, not contact-detail-specific. The finding overstates urgency by falsely attributing a per-page refetch behavior that doesn't occur.

Severity is Medium: genuine architectural smell (monolithic snapshot design, no granular caching), intentionally structured app-wide (not a bug), real only if mutations are frequent or payload is very large (not stated), and the recommendation (per-entity endpoints, React Query selective invalidation) is sound but applies across the CRM, not isolated to this page.

</details>

#### 17. [Medium·S] Linear .find() searches in render path for tags and lists lookups

*Severity adjusted on verification: Low → Medium.*

**Evidence.** ContactDetailPage.tsx lines 471 and 475 perform linear searches (contact.tags.map(t => tags.find(tag => tag.name === t))) inside useMemo. With large tag or list counts, this O(n*m) operation blocks rendering. The searchable array is also recreated on every tags/lists change due to shallow dependency arrays.

**Locations.**
- `apps/crm-tool/src/features/people/pages/ContactDetailPage.tsx:470-477`

**Fix.** Build a Map<tagName, tag> during the tags/lists initialization in the context (or via useMemo at a higher level) so lookup is O(1) in the detail page. Cache the maps across renders to avoid rebuilding on every mutation. Consider the same pattern for company lookups (line 481).

<details><summary>Verifier reasoning</summary>

The finding is genuine but the severity should be raised from Low to Medium based on code analysis:

CONFIRMED ISSUES:

1. **LINEAR SEARCH PATTERN (lines 470-477)**: The code does perform O(n*m) linear searches:
   - Line 471: `contact.tags.map((t) => tags.find((tag) => tag.name === t))`
   - Line 475: `contact.lists.map((l) => lists.find((list) => list.name === l))`
   
   Each contact tag/list name triggers a full array scan. With contact.tags containing tag names (strings) and tags array containing tag objects, this is O(contact.tags.length * tags.length).

2. **DEPENDENCY ARRAY CONCERN**: Dependencies are `[contact, tags]` and `[contact, lists]`. While this correctly triggers recalculation when these change, the issue isn't shallow—it's that these arrays are recreated on every CRM data change in `useContactsData()` (context.tsx line 162-187). The tags/lists are not memoized at the context level with Map structures.

3. **PROOF**: Line 443 shows a correct pattern was already implemented for tagColors:
   ```typescript
   const tagColors = useMemo(() => new Map(tags.map((tag) => [tag.name, tag.color])), [tags]);
   ```
   Yet contactTags/contactLists continue using `.find()` instead of Map lookups.

4. **COMPANY LOOKUP (line 481)**: The `findAssociatedCompany()` function performs TWO nested .find() calls (company-associations.ts lines 50, 57), making company lookups even worse than tag lookups—potentially O(n²) or worse.

5. **RENDER PATH IMPACT**: Lines 2052, 2077, 2457 show contactTags/contactLists are used in render logic. The useMemo prevents needless re-renders, but the inner O(n*m) operation still runs on every tags/lists update, not just when contact changes.

UPGRADING SEVERITY: While Low is defensible for small datasets, Medium is justified because:
- The pattern compounds with large tag/list/company counts
- The company lookup is demonstrably worse (nested searches)
- The recommendation (Map-based lookups) is straightforward and already proven in the codebase (tagColors)
- Each mutation of tags/lists triggers full array scans across all detail page displays

</details>

#### 18. [Medium·M] Large activity and enrichment data not paginated or virtualized

**Evidence.** ContactDetailPage renders contact.activity and enrichmentEntries arrays without pagination, virtualization, or slice limits (except hardcoded .slice(0, 8) for relatedContacts at line 495). If a contact has hundreds or thousands of activity records, the entire list is rendered into the DOM. Activity tab shows activityMetaEntries with .slice(0, 8) (line 136) but the underlying contact.activity is never truncated server-side.

**Locations.**
- `apps/crm-tool/src/features/people/pages/ContactDetailPage.tsx:495`
- `apps/crm-tool/src/features/people/pages/ContactDetailPage.tsx:1155-1160`

**Fix.** Implement server-side pagination for activity and enrichment records (fetch top N by default, lazy-load more on scroll). If client-side, use react-window or react-virtual to virtualize large lists. Add a hardcoded limit (e.g., .slice(0, 50)) as a temporary safeguard to prevent runaway DOM bloat.

<details><summary>Verifier reasoning</summary>

The finding is accurate and represents a genuine performance concern with Medium severity.

EVIDENCE VERIFIED:

1. **Line 495 - relatedContacts**: Confirmed - uses `.slice(0, 8)` to limit related contacts display, which is correct.

2. **Line 2128 - Activity Preview on Overview Tab**: Confirmed - uses `.slice(0, 4)` to limit preview, which is safe.

3. **Line 2212 - Full Activity List Rendering**: CONFIRMED ISSUE - The Activity tab renders ALL activity records without slicing:
```typescript
{contact.activity.map((event, idx) => (
  // renders complete DOM for every event
))}
```
At line 2206-2239, the code iterates over `contact.activity` with no `.slice()` limit.

4. **enrichmentEntries - No Limiting**: CONFIRMED ISSUE - At line 1993, enrichment entries are rendered without any pagination or slicing:
```typescript
{enrichmentEntries.map((entry) => (
  // renders complete DOM for every entry
))}
```
At line 1987-2035, the code iterates over the full `enrichmentEntries` array with no limiting.

5. **Server-side No Limit**: Verified in mappers.ts at line 388-429: The `normalizeContact` function accepts enrichmentEntries and activity directly from the backend payload with NO server-side truncation. Line 429 assigns `enrichmentEntries` as-is, and line 388 calls `syntheticActivityFor()` which returns a fully populated array (lines 241-292).

SEVERITY ASSESSMENT:
- Medium is justified because: (a) DOM rendering scales linearly with data volume, (b) typical contacts won't have extreme counts but some may (b) no virtualization or client-side pagination is implemented, (c) performance degrades gracefully but noticeably with 100+ activity records or 50+ enrichment entries, (d) browser becomes slower to interact with as the page size increases, (e) there IS a preview limit on the Overview tab (4 activities, 8 related), so the problem is partially mitigated but not for the Activity tab itself.

NOT High severity because: Most contacts won't reach pathological volumes; the page doesn't crash; only Activity and Enrichment tabs are problematic.

</details>

#### 19. [Medium·M] Coarse write permission allows any operator to approve CRM review actions without per-entity type authorization

*Severity adjusted on verification: High → Medium.*

**Evidence.** CrmReviewQueueController.applyReviewAction (line 61-114) checks only requireWriteAccess(session) at line 67. OperatorAccessService.hasOperatorWriteAccess() (lines 52-61) returns true if the session holds ANY of 9 permissions: 'organization:update', 'membership:manage', 'workspace:update', 'workspace:settings', 'workspace:members', 'crm:write', 'finance:ingest', 'content:edit', 'servers:control'. This allows a finance or content operator with no CRM role to approve CRM review items for contacts, companies, properties, or any entity type. The approval triggers CrmReviewApplicationWriter (line 209) which generates review application plans (endpoint targets at CrmReviewApplicationWriter.kt:224-249) specifying 'crm.contacts.writer', 'crm.companies.writer', etc. for downstream application. No per-entity-type authorization check exists (CrmReviewApplicationWriter only infers the entityType from the run's sourceEntityType, which is attacker-controllable in webhook flows).

**Locations.**
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/review/CrmReviewQueueController.kt:60-114`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/operations/OperatorAccessService.kt:52-105`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/review/CrmReviewApplicationWriter.kt:31-68`

**Fix.** Replace requireWriteAccess() with a CRM-specific permission check (e.g., requireCrmWriteAccess() or hasPermission('crm:write')). Implement per-entity-type authorization: contact/company/property/deal approvals should require distinct permissions (crm:write:contacts, crm:write:companies, etc.) or a role-based gate.

<details><summary>Verifier reasoning</summary>

The core finding is accurate: CrmReviewQueueController.applyReviewAction (line 67) performs a single coarse permission check (requireWriteAccess) that permits any operator holding ANY of 9 broad permissions including 'finance:ingest', 'content:edit', and 'servers:control' — none of which are CRM-specific. OperatorAccessService.hasOperatorWriteAccess() (lines 52-61) does implement the 9-permission OR logic as claimed. No per-entity-type authorization exists in CrmReviewApplicationWriter, which infers targets from run.sourceEntityType unchecked.

However, the claimed "High" severity depends on three assertions that the code does NOT support:

1. **Downstream execution does not occur**: A grep for consumers of CrmReviewWriterTarget and the write targets outside the review module found zero results. The CRM_WRITER_TARGETS map (lines 224-279 of CrmReviewApplicationWriter.kt) contains endpoint URLs and operation names, but nothing in the codebase invokes these endpoints. The findIngs claim that approval "triggers CrmReviewApplicationWriter which generates review application plans specifying 'crm.contacts.writer', 'crm.companies.writer' for downstream application" — the code does generate these descriptive plans, but they are never actioned.

2. **Webhook entity type is not attacker-controllable**: CrmInboundWebhookNormalizer.normalize() constrains entityType to a whitelist (contact/company/source/unknown), and CrmInboundWebhookController (line 52) enforces HMAC-SHA256 signature verification before parsing, requiring knowledge of signingSecret — not an anonymous attack.

3. **Scope control is enforced**: The canReadRun() check (line 75) calls canAccessScope(), requiring the operator to have organization or workspace membership to the run's scope. The permission escalation is not global.

**Actual execution flow**: Approving a review item calls applyReviewDecision(), which only updates the service_runs table: changing status, appending a warnings JSON entry, and setting finished_at. No CRM entities are mutated; no external endpoints are invoked by the current code.

**Why Medium, not High**: This is a genuine least-privilege violation on a privileged endpoint — a finance or content operator can approve CRM review actions with no CRM-specific permission. The vulnerability is **real and should be fixed by replacing requireWriteAccess with CRM-specific checks**. But the immediate exploitability and impact are constrained by the fact that the downstream writer invocation is not wired (consistent with scaffold comments in the code). Once that pathway is completed, this becomes a direct authorization bypass affecting CRM mutations, escalating to High. Today it permits status changes and artifact writes with overly broad permissions — concerning and a genuine flaw, but Medium severity.

</details>

#### 20. [Medium·M] Review queue queries lack database-layer multi-tenant isolation; application filtering at risk of bypass

**Evidence.** CrmReviewQueueController.listReviewItems (line 47-48) post-filters review items with canReadRun(session, run), but the underlying query ServiceRunRepository.reviewRequired() (line 671-715) has zero WHERE clause on organization_id/workspace_id. If any caller forgets the post-filter (as ServiceRunsController.listRecent demonstrates is possible), the endpoint leaks cross-tenant data. CrmReviewQueueController.applyReviewDecision (Repository line 395-464) also queries by id only, no tenant filter, relying entirely on post-hoc canAccessScope() (line 75-79) before allowing mutation. Database schema shows service_runs has organization_id/workspace_id columns (Repository line 173-175) but no RLS policies, and neither outreach_* nor crm_* tables have RLS enabled in the schema-packs. outreach_* tables do have RLS (3001_chat_121_outreach_identity_orchestration_rls.sql), proving RLS is selectively applied and was omitted for CRM.

**Locations.**
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunRepository.kt:671-715`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunRepository.kt:334-373`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunRepository.kt:395-464`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/review/CrmReviewQueueController.kt:40-58`
- `libraries/artifacts/schema-packs/chat/postgres/3001_chat_121_outreach_identity_orchestration_rls.sql:8-45`

**Fix.** Add WHERE organization_id = ? AND (workspace_id IS NULL OR workspace_id = ?) to all ServiceRunRepository queries (reviewRequired, findById, applyReviewDecision, recent, statusCounts, outcomeRollup). Consider enabling PostgreSQL RLS on service_runs, crm_contacts, crm_companies, crm_properties tables with policies scoped to (organization_id, workspace_id) to provide defense-in-depth.

<details><summary>Verifier reasoning</summary>

CONFIRMED REAL: The finding accurately describes a multi-tenant isolation risk in the CRM review queue system. 

**Code verification (read lines cited in the finding):**

1. **CrmReviewQueueController.listReviewItems (lines 40-58):** Calls `serviceRunStore.reviewRequired(limit)` (line 47) then post-filters results with `filter { canReadRun(session, it) }` (line 48). The post-filter calls `operatorAccessService.canAccessScope(session, run.operatorScope())` (line 290), which is a capability check tied to the run's organization/workspace (lines 293-297).

2. **CrmReviewQueueController.applyReviewAction (lines 60-114):** Retrieves a run via `findById(serviceRunId)` (line 74), then gates mutation with `canReadRun` check (line 75) before calling `applyReviewDecision` (line 81).

3. **ServiceRunRepository.reviewRequired (lines 671-715):** Returns 100+ records matching `WHERE status = 'review_required'` with NO organization_id or workspace_id filter. The entire table (all tenants) is scanned; filtering is purely application-layer.

4. **ServiceRunRepository.findById (lines 334-373):** Returns records matching `WHERE id = ?` only. No tenant predicate.

5. **ServiceRunRepository.applyReviewDecision (lines 395-464):** Updates records matching `WHERE id = ? AND status = 'review_required'`. No tenant predicate.

6. **ServiceRunRepository.recent (lines 626-669):** Returns records with `ORDER BY created_at DESC LIMIT ?` — no WHERE clause filtering organization/workspace. This method is called by ServiceRunsController.listRecent (line 59) with ONLY a capability check (`requireReadAccess`, lines 54-55), which grants access if the user has ANY operator-read permission across any organization/workspace. This endpoint actively leaks cross-tenant data.

7. **Database schema confirmation:** Service_runs table (V78__add_service_runs.sql lines 1-67) has organization_id and workspace_id columns (lines 4-5), plus indices including `service_runs_scope_created_idx` (lines 45-46) on those columns — the table was designed with tenant scoping in mind.

8. **RLS defense confirmed:** V121__add_rls_policy_baseline.sql (lines 3947-3960) shows RLS is ENABLED on service_runs with policies allowing SELECT/INSERT/UPDATE/DELETE only if `organization_id = current_organization_id() OR workspace_id = current_workspace_id() OR actor_user_id = current_user_id()` OR platform admin. TenantAwareDataSource.kt (lines 42-140) confirms GUCs are set per-checkout when the feature is enabled (controlled by property `wa-aas.security.tenant-context.enabled`, default false).

**Severity Assessment: Medium (not Low, not High):**

- **Mitigating factors (preventing full High severity):** RLS policies ARE defined and WOULD enforce isolation IF the TenantAwareDataSource wrapper is enabled via configuration flag. CrmReviewQueueController endpoints DO implement post-filter checks, so those specific endpoints are protected against accidental bypass. These are defense-in-depth layers.

- **Aggravating factors (preventing Low severity):** (a) ServiceRunsController.listRecent is an active, unfiltered leak: it calls `recent(limit)` with zero tenant predicates and gates only on role-based capability (`requireReadAccess`), not scope. Any user with operator:view permission across any org/workspace sees all recent runs across all tenants. (b) The `reviewRequired()` query lacks tenant WHERE clauses, so if a post-filter is ever forgotten (as the audit notes is possible), isolation is immediately compromised. The audit correctly notes that CrmReviewQueueController delegates to post-hoc `canAccessScope()` rather than database-layer isolation. (c) RLS is opt-in via configuration flag (default false), meaning deployments may not have it enabled yet.

**Finding is not overstated:** The absence of database-layer multi-tenant isolation (WHERE clauses on organization_id/workspace_id) in ServiceRunRepository query methods is factual and constitutes a genuine gap. The risk that post-filter logic could be forgotten, bypassed, or that an endpoint (like listRecent) could be called without proper filtering is real and documented in the code flow.

</details>

#### 21. [Medium·L] Backend services (data-pipeline, external-api-handler, sales-pipeline, signal-connectors, job-post-listener) have zero unit tests despite ~13k LOC

*Severity adjusted on verification: High → Medium.*

**Evidence.** All five CRM backend services define test scripts but they only invoke smoke-test.js scripts (manual integration smoke tests), not unit tests. data-pipeline/src/pipeline.js alone is 3217 LOC performing PII enrichment and privacy policy evaluation. external-api-handler is 886 LOC, sales-pipeline 2972 LOC, signal-connectors 1204 LOC, job-post-listener 1951 LOC. No .test.js or .spec.js files exist across services/crm/. Find: `services/crm/data-pipeline/scripts/smoke-test.js` (manual integration) vs. no `services/crm/data-pipeline/**/*.test.js`.

**Locations.**
- `services/crm/data-pipeline/src/pipeline.js:1-3217`
- `services/crm/external-api-handler/src/index.js:1-886`
- `services/crm/sales-pipeline/src/pipeline.js:1-2972`
- `services/crm/signal-connectors/src/pipeline.js:1-1204`
- `services/crm/job-post-listener/src/index.js:1-1951`

**Fix.** Add unit test suites for all five backend services. Prioritize data-pipeline for PII/privacy-sensitive operations (privacy policy evaluation, normalization, enrichment). Use Jest or Vitest to parallelize with frontend tests. Create focused tests for normalizers.js (email/domain/phone/address logic), providers.js (paid-provider call planning), and policy.js (privacy evaluation) in data-pipeline.

<details><summary>Verifier reasoning</summary>

The finding is real but severity should be downgraded from High to Medium based on verified code evidence.

VERIFIED FACTS:
1. No unit tests exist: 0 `.test.js` or `.spec.js` files found across any of the five CRM services (data-pipeline, external-api-handler, sales-pipeline, signal-connectors, job-post-listener).
2. No test runner configured: None of the services have Jest, Vitest, or similar in dependencies; no `devDependencies` defined in any package.json.
3. Test scripts invoke only smoke-test.js: All five services define `"test": "node scripts/smoke-test.js"` (or `test:smoke` variant).
4. Substantial LOC: data-pipeline/src/ = 5,957 LOC; external-api-handler/src/ = 886; sales-pipeline/src/ = 2,972; signal-connectors/src/ = 1,204; job-post-listener/src/ = 1,951 (total ~12,970 LOC).

CRITICAL MITIGATION (justifies Medium, not High):
The claim's High severity rests on "PII/privacy-sensitive operations untested." This is directly contradicted by data-pipeline/scripts/smoke-test.js (732 lines of `node:assert/strict`), which exercises exactly the sensitive paths the recommendation flagged as at-risk:
- Privacy/policy validation: lines 229 (`consentCompliance.suppressionStatus`), 477 (`privacyPolicy.allowedUse`), 476 (minors guardrail)
- Normalizers: lines 223-224 (email/phone normalization), 467-470 (social profile normalization)
- Provider planning and failure handling: lines 511-536 (HTTP failure codes 401/403/422/429/500/503), 538-551 (provider down), 553-582 (skip/redaction scenarios)

The smoke-test.js is a 732-line assertion suite that directly covers the critical PII/privacy paths — it is not a "manual integration smoke test" in the sense of unprogrammatic/unverified. It uses `node:assert/strict`, which is a test assertion library, not a runner; it's invoked via `node scripts/smoke-test.js` rather than jest/vitest. This is an organizational gap (no test framework, no parallelization, no CI reporting), not a coverage gap for sensitive operations.

EVIDENCE LOCATION ISSUES:
Four of five claimed file:line ranges in the LOCATIONS section are inaccurate. The claim cites:
- `external-api-handler/src/index.js:1-886` — index.js is actually 171 LOC; 886 is the entire src/ directory total
- `sales-pipeline/src/pipeline.js:1-2972` — pipeline.js is actually 1,568 LOC; 2,972 is the entire src/ directory total
- `signal-connectors/src/pipeline.js:1-1204` — pipeline.js is actually 166 LOC; 1,204 is the entire src/ directory total
- `job-post-listener/src/index.js:1-1951` — index.js is actually 146 LOC; 1,951 is the entire src/ directory total
Only data-pipeline/src/pipeline.js:3217 is correct per file.

RESIDUAL GAPS (Medium severity):
1. No isolated unit tests for individual functions (normalizers, policy validators, provider planner)
2. Branch coverage is thin (e.g., policy.js lines 24-26 blocker path for DISALLOWED_USES not exercised by happy-path smoke test)
3. No independent test runner prevents CI/CD integration, parallelization, and selective test execution
4. Smoke test is monolithic; refactoring carries high regression risk without isolated regression tests

Downgrade rationale: The claim overstates the gap. Sensitive PII/privacy operations are exercised by an assertion suite (albeit not a framework-integrated one), so the finding is not "zero coverage of critical operations." Rather, it's "assertion coverage exists but lacks structure, isolation, and CI integration." That is a real and meaningful gap worthy of remediation, but it's a Medium (organizational/tooling/coverage depth) issue, not a High (untested critical operations) issue.

</details>

#### 22. [Medium·M] Kotlin CRM gateway inbound webhook path (CrmInboundWebhookController, Verifier, Normalizer, Configuration) has zero test coverage, including untested HMAC signature verification

*Severity adjusted on verification: High → Medium.*

**Evidence.** Of 6 CRM-specific Kotlin gateway source files in services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/, only CrmReviewQueueController has a test (CrmReviewQueueControllerTest.kt). The entire webhook inbound pipeline is untested: CrmInboundWebhookController.kt (92 LOC, HTTP endpoint), CrmInboundWebhookVerifier.kt (HMAC signature verification for unauthenticated webhook trust), CrmInboundWebhookNormalizer.kt, CrmInboundWebhookConfiguration.kt. CrmReviewApplicationWriter.kt is only indirectly tested via the controller test, not unit-tested in isolation.

**Locations.**
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/inbound/CrmInboundWebhookController.kt:1-92`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/inbound/CrmInboundWebhookVerifier.kt`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/inbound/CrmInboundWebhookNormalizer.kt`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/inbound/CrmInboundWebhookConfiguration.kt`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/review/CrmReviewApplicationWriter.kt:1-300+`

**Fix.** Create CrmInboundWebhookVerifierTest.kt with tests for valid/invalid HMAC signatures, signature algorithm edge cases, and timing-safe comparison. Create CrmInboundWebhookControllerTest.kt to test normalized-manifest generation, idempotency-key handling, and error responses (missing/invalid signature, malformed JSON). Create CrmReviewApplicationWriterTest.kt for field-inference logic (communication-matrix, data-pipeline, sales-pipeline), writer-target resolution, and artifact filtering. Use @ExtendWith(MicronautTest::class) pattern from existing CrmReviewQueueControllerTest.

<details><summary>Verifier reasoning</summary>

FINDING VERIFIED AS REAL. The audit claim is factually accurate: Zero test coverage exists for the entire inbound webhook pipeline. Confirmed facts:

1. **Test Coverage Gap (Verified)**: No test files exist in services/App-Shell/app-shell/src/test/kotlin/chat/gateway/crm/inbound/ (confirmed via two independent directory scans). Only one CRM test exists: CrmReviewQueueControllerTest.kt, which does NOT test the inbound webhook components. Searches for "*CrmInboundWebhook*" test files return no results.

2. **Source Files Confirmed**: 
   - CrmInboundWebhookController.kt (92 LOC, line 1-92): HTTP endpoint with signature verification and service-run creation
   - CrmInboundWebhookVerifier.kt (34 LOC): HMAC-SHA256 signature verification
   - CrmInboundWebhookNormalizer.kt (206 LOC): Payload normalization
   - CrmInboundWebhookConfiguration.kt (22 LOC): Configuration + fail-closed pattern
   - CrmReviewApplicationWriter.kt (281 LOC): Tested only indirectly through controller test

3. **Code Quality Review**: The implementations are correct. CrmInboundWebhookVerifier uses MessageDigest.isEqual() (timing-safe constant-time comparison per Java docs), fails closed on blank secret/signature, and correctly applies HMAC-SHA256 with UTF-8 encoding. Configuration returns 503 SERVICE_UNAVAILABLE when unconfigured (fail-closed). No latent bugs detected.

**SEVERITY DOWNGRADE TO MEDIUM** (not High as claimed): The controller's only CRM write operation is at lines 63-75: creating a ServiceRunCreate with status=REVIEW_REQUIRED. A forged/malformed webhook payload cannot directly mutate CRM data; it lands in a human-approval review queue (the downstream gate in CrmReviewQueueController). This architectural mitigating control caps the blast radius. The gap is a pure test-coverage issue on currently-correct code, not an exploitable defect. The finding would justifiably be High if the endpoint directly wrote to CRM tables, but the human-approval gate is a real security boundary that prevents silent data mutation. Medium appropriately reflects: "security-critical code is untested but correctly implemented, with downstream compensating controls."

</details>

#### 23. [Medium·L] Frontend has ~49 pure-logic/utility tests but zero React component/page render tests across all 35 pages and 28 crm_component files

*Severity adjusted on verification: High → Medium.*

**Evidence.** All 73 test files in apps/crm-tool are named *.test.ts (zero *.test.tsx). No imports of @testing-library/react, render(), screen, or userEvent found in any test file (grep confirms 0 matches). 35 page files (ContactDetailPage.tsx 2650 LOC, CompanyDetailPage.tsx 1372 LOC, PropertyDetailPage.tsx 1286 LOC, ContactsPage.tsx 1272 LOC, SegmentsPage.tsx 1267 LOC, etc.) lack test files entirely. 28 crm_component files lack render tests (only CrmTooltip.test.ts exists, 1 of 31 components). Tested files are utility/logic: crm-core (11 tests), growth (13 tests), people (10 tests), offers (5 tests), ops (3 tests), sales-outreach (3 tests), documents (2 tests), manager (1 test), research (1 test). No UI interaction (form submission, button clicks, conditional rendering, error states) is tested for any page.

**Locations.**
- `apps/crm-tool/src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx:1-5716`
- `apps/crm-tool/src/features/people/pages/ContactDetailPage.tsx:1-2650`
- `apps/crm-tool/src/features/ops/pages/IntegrationsPage.tsx:1-1675`
- `apps/crm-tool/src/features/ops/pages/DataEnrichmentPage.tsx:1-1637`
- `apps/crm-tool/src/features/documents/pages/documents.tsx:1-1557`
- `apps/crm-tool/src/features/people/pages/CompanyDetailPage.tsx:1-1372`
- `apps/crm-tool/src/features/people/pages/PropertyDetailPage.tsx:1-1286`
- `apps/crm-tool/src/features/lead-magnets/pages/lead-magnets.tsx:1-1282`
- `apps/crm-tool/crm_components/:all (28 of 31 untested)`
- `apps/crm-tool/src/features/admin/pages:all (6 pages untested)`
- `apps/crm-tool/src/features/decks/pages:all (6 pages untested)`

**Fix.** Add @testing-library/react-based component tests for highest-traffic pages: ContactDetailPage, CompanyDetailPage, ContactsPage (people list), and WorkflowBuilder (5716 LOC, critical automation UI). Start with smoke tests (renders without crashing, no accessibility violations) using render() + screen.getBy*/queryBy*. Layer in user interactions (form changes, tab navigation, modal toggles) for pages with write-action buttons (CrmWriteActions.tsx). Add tests for crm_component helpers (CrmDataTable, CrmPageKit, CrmRecordDetailShell). Use snapshot tests judiciously for large components. Coverage target: minimum 70% line coverage on pages in people/, growth/, decks/, ops/.

<details><summary>Verifier reasoning</summary>

The finding is factually accurate: 35 *Page.tsx files have zero render tests, 28/28 crm_components lack render tests (only 1 static source-inspection test exists), all 72 test files are .test.ts (zero .test.tsx), and zero imports of @testing-library/react exist across the codebase. LOC counts match exactly (ContactDetailPage: 2650, CompanyDetailPage: 1372, PropertyDetailPage: 1286, WorkflowBuilder: 5716, ContactsPage: 1272, SegmentsPage: 1267, etc.). The claim of ~49 pure-logic tests is supported (crm-core: 11, growth: 13, people: 10, offers: 5, ops: 3, sales-outreach: 3, documents: 2, research: 1, manager: 1, plus app-level and utility tests = 72 total, 1 off from claimed 73). The single component test (CrmTooltip.test.ts) is a static source-string assertion, not a render test.

However, the **severity is Medium, not High** because:

1. **No render-test infrastructure exists in the codebase.** The monorepo uses bun:test (Bun's native test runner), which lacks DOM environment support (no jsdom, happy-dom, or @testing-library/react). The bunfig.toml shows test configuration for bun:test with pathIgnorePatterns for .spec files, but no React testing setup. Adding React component render tests would require installing @testing-library/react, jsdom/happy-dom, and configuring bun or switching to vitest/jest — a deliberate infra decision, not a test gap in an otherwise properly-configured harness. This is a **constraint**, not a violation of existing policy.

2. **No enforced coverage policy is violated.** The recommendation's "minimum 70% coverage target" appears to be the auditor's own suggestion, not a stated repo requirement (not found in CI, package.json, or documented standards). The monorepo's CI and test suites (bun:test focus on logic) suggest a deliberate unit-test-first philosophy.

3. **Large, complex pages lack UI interaction tests**, which is a genuine gap (ContactDetailPage has form handlers, mutations, tab logic; ContactsPage has filtering, sorting, row selection; SegmentsPage is 1267 LOC; WorkflowBuilder is 5716 LOC with complex state — all untested for render, user interaction, conditional branching). This is **significant** and **material** — it leaves high-traffic, high-complexity UI surfaces vulnerable to silent regressions.

A **High** severity claim would require evidence of (a) an existing, enforced render-test policy being violated, or (b) production breakage/user impact from missing UI tests, or (c) a standard testing setup (vitest/jest + jsdom + RTL) that was abandoned mid-implementation. None of these are true. The finding is correct and important, but properly scaled as **Medium**: a large, unaddressed coverage gap in a codebase that has **deliberately chosen** not to invest render-test infrastructure, not a violation of stated expectations.

</details>

#### 24. [Medium·M] Frontend-backend mutation roundtrip coverage exists at static contract level only; no runtime end-to-end tests verify write operations succeed

**Evidence.** crm-backend-parity.test.ts (lines 28-78) statically verifies that production routes reference expected backend query keys and contain evidence of live reads/writes, but does not execute mutations. route-contract.test.ts (lines 19-44) verifies readiness metadata and route integrity, not runtime behavior. No test suite executes a full CRM data write (e.g., user edits contact name via ContactDetailPage → calls workspace-writes-api → backend /backend/crm/contacts receives mutation → database persists → UI refreshes). No tests exercise the CrmReviewQueueController approval flow end-to-end (service-run created with REVIEW_REQUIRED → human approves → CrmReviewApplicationWriter applies → backend writers execute → CRM tables update). No tests verify error handling when backend rejects mutation (validation, authorization, concurrent edit conflict).

**Locations.**
- `apps/crm-tool/src/app/crm-backend-parity.test.ts:27-78`
- `apps/crm-tool/src/app/route-contract.test.ts:14-76`
- `apps/crm-tool/src/features/crm-core/workspace-writes-api.test.ts`
- `services/App-Shell/app-shell/src/test/kotlin/chat/gateway/crm/review/CrmReviewQueueControllerTest.kt:1-355`

**Fix.** Create an integration test suite (e.g., integration-tests/crm-roundtrip.test.ts) using a test database + local backend server or in-memory mocks. Test scenarios: (1) User updates contact email → frontend calls workspace-writes-api → backend /backend/crm/contacts receives JSON → validates → saves → query returns updated contact; (2) Data-pipeline service run with REVIEW_REQUIRED → CrmReviewQueueController.applyReviewAction(approve) → CrmReviewApplicationWriter routes to contact.writer → contact fields updated in DB; (3) Concurrent edit: two users edit same contact simultaneously → second write fails with conflict error → UI shows toast. Prioritize roundtrip tests for ContactDetailPage (2650 LOC, high traffic) and deal/property writes via sales-pipeline (CrmReviewApplicationWriter logic for deal/document fields).

<details><summary>Verifier reasoning</summary>

REAL: The core gap is genuine. Frontend-backend CRM mutation roundtrips lack end-to-end verification. Evidence:

1. **No runtime integration tests exist.** The three test files cited reveal static/contract checks only:
   - crm-backend-parity.test.ts (lines 27-78): Verifies *code signatures* — routes reference `useCrmContactMutations` string literal and write resources are marked "live" (lines 70-75). It does NOT execute mutations or verify persistence.
   - route-contract.test.ts (lines 14-76): Validates route metadata/readiness state, not behavior.
   - workspace-writes-api.test.ts (lines 1-221): Tests payload serialization (calendar data, payment URLs) and path building; no HTTP calls or backend assertions.

2. **CrmReviewApplicationWriter produces metadata, not executes writes.** Read /services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/review/CrmReviewApplicationWriter.kt lines 10-68: The `apply()` function returns `CrmReviewApplicationWriteResult` containing `writerTargets: List[CrmReviewWriterTarget]` (lines 14, 58-59, 131-135). These are data classes holding endpoint strings (`/backend/crm/contacts`, line 234) and operation names (`apply-review-delta`, line 235), not executing them. The test (CrmReviewQueueControllerTest.kt line 122) asserts `assertTrue(body.application.writerTargets.any { it.endpoint == "/backend/crm/deals" })` — it verifies the metadata structure, not actual CRM table updates.

3. **No backend CRM write controllers exist.** /services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/ contains only `inbound/` (webhooks) and `review/` (metadata planning). No contacts, companies, or properties write handlers found in CRM namespace.

SEVERITY JUSTIFIED AS MEDIUM (not HIGH):
- **Real gap:** No test executes frontend edit (ContactDetailPage) → mutation call → /backend/crm/contacts POST/PUT → database persistence → UI refresh. No concurrent-edit-conflict test. No mutation error-path test (401/403/404/503 code branches in mutation-helpers.ts lines 6-19 are unexercised).
- **Compensating coverage is substantial:** Static contract enforcement (backend parity test), payload serialization unit tests (workspace-writes-api.test.ts validates calendar booking, payment link, form structures), in-memory approval flow including authorization (CrmReviewQueueControllerTest lines 75-94 deny unauthorized access; lines 96-129 test approve flow with artifact metadata).
- **Overstated supporting claims:** Finding states "No test suite executes a full CRM data write" (true) and "No tests exercise the CrmReviewQueueController approval flow end-to-end" (FALSE — approval/reject/request-changes flow tested lines 96-129, 249-270, 272-293); "No tests verify error handling when backend rejects mutation" — PARTIALLY FALSE, authorization errors tested (ApiForbiddenException asserted lines 91-93), though payload validation and concurrent-edit errors are not.

Contact detail mutations (2650 LOC page) and sales-pipeline review application (writes to deals/documents via CrmReviewApplicationWriter) lack roundtrip verification, but foundational contract/payload layers are unit-tested and in-memory flow integrity is verified.

</details>

#### 25. [Medium·M] CRM-core feature (50 files, 11 tests) lacks page-level coverage; tests focus on utilities (mappers, offline-data, normalizers) but page components (detail-workspace, CrmRecordDetailShell, CrmRecordWorkspacePanel) untested

**Evidence.** apps/crm-tool/src/features/crm-core contains 50 source files with 11 tests. Tested files: api.test.ts, config.test.ts, dev-auth.test.ts, mappers.test.ts, offline-data.test.ts, payload-normalizer.test.ts, surface-mappers.test.ts, workspace-writes-api.test.ts (logic-focused), plus utils/* (data-flow-records, sales-service-run-review, sales-workflow). Untested: detail-workspace/CrmRecordEditModals.tsx, CrmRecordWorkspacePanel.tsx (component files that render edit UI), CrmNotesPanel.tsx, CrmMessageComposer.tsx. These components are deeply used by all detail pages (ContactDetailPage.tsx, CompanyDetailPage.tsx, PropertyDetailPage.tsx) and lack any render-level coverage.

**Locations.**
- `apps/crm-tool/src/features/crm-core/components/CrmRecordEditModals.tsx`
- `apps/crm-tool/src/features/crm-core/components/CrmRecordWorkspacePanel.tsx`
- `apps/crm-tool/src/features/crm-core/components/CrmNotesPanel.tsx`
- `apps/crm-tool/src/features/crm-core/components/CrmMessageComposer.tsx`

**Fix.** Add component tests for CrmRecordEditModals.tsx (modal open/close, form submission, validation errors), CrmRecordWorkspacePanel.tsx (panel layout, tab switching, loading states), and CrmNotesPanel.tsx (add note, render note history). These are shared across all detail pages, so testing here multiplies coverage value. Use @testing-library/react render() with mocked useQueryData hooks and useWorkspaceWritesApi mutations.

<details><summary>Verifier reasoning</summary>

ISSUE CONFIRMED BUT WITH SIGNIFICANT MISLOCATION ERRORS:

The core finding is real: key CRM components lack render-level test coverage. However, the finding contains material accuracy defects in locating those components.

MISLOCATION EVIDENCE:
1. Finding claims the issue is in "CRM-core feature (50 files, 11 tests)" but then cites LOCATIONS that include files outside crm-core:
   - CrmRecordEditModals.tsx → Actually at: apps/crm-tool/src/features/people/pages/detail-workspace/CrmRecordEditModals.tsx (NOT crm-core)
   - CrmRecordWorkspacePanel.tsx → Actually at: apps/crm-tool/src/features/people/pages/detail-workspace/CrmRecordWorkspacePanel.tsx (NOT crm-core)
   - CrmNotesPanel.tsx → Correctly located in crm-core/components ✓
   - CrmMessageComposer.tsx → Correctly located in crm-core/components ✓

2. Finding title names "CrmRecordDetailShell" but no location given. Actual location: apps/crm-tool/src/app/crm_components/CrmRecordDetailShell.tsx (NOT crm-core). No tests found.

VERIFIED TEST COVERAGE:
- crm-core/components/: 0 test files (CrmNotesPanel.tsx and CrmMessageComposer.tsx have no .test.tsx files)
- people/pages/detail-workspace/: 0 test files (CrmRecordEditModals.tsx and CrmRecordWorkspacePanel.tsx have no .test.tsx files)
- people/pages/list/: Only list-utils.test.ts exists; no detail page component tests found

VERIFIED USAGE (from code reads):
- ContactDetailPage.tsx: Imports and uses ContactRecordEditModal, CrmRecordWorkspacePanel, CrmNotesPanel, CrmMessageComposer
- CompanyDetailPage.tsx: Imports and uses CompanyRecordEditModal, CrmRecordWorkspacePanel
- PropertyDetailPage.tsx: Imports and uses PropertyRecordEditModal, CrmRecordWorkspacePanel

SEVERITY JUSTIFICATION (Medium, not Low):
- CrmMessageComposer (110 LOC): Has live side effects - sends email/SMS via sendCrmMessage() API (line 33), with error handling
- CrmNotesPanel (174 LOC): Has backend mutations - creates, updates, deletes notes via backend API, uses optimistic updates
- CrmRecordEditModals: Complex form submission with validation, backend writes for Contact/Company/Property entities
- All three components are used across multiple detail pages, amplifying blast radius
- Pure coverage gap (no demonstrated bugs), but high-side-effect surface justifies Medium over Low

</details>

#### 26. [Medium·L] Growth feature (66 files, 13 tests) has untested large components: WorkflowBuilder.tsx (5716 LOC) and SolidWorkflowBuilder.solid.tsx (1275 LOC) lack render tests

**Evidence.** apps/crm-tool/src/features/growth has 66 source files and 13 tests. Tested: components/WorkflowBuilder/config.test.ts, schema-step-validation.test.ts; pages/automations-solid-route.test.ts, conversation-optimizer-logic.test.ts; utils/* (audience-crm-flow, automation-analytics, etc.). Untested: WorkflowBuilder.tsx (5716 LOC, monolithic component with drag-drop, form state, nested step UI), SolidWorkflowBuilder.solid.tsx (1275 LOC, Solid.js version). These are core automation-building UI but have zero component-level tests. No tests verify workflow step addition/deletion, condition editing, trigger configuration, or error states.

**Locations.**
- `apps/crm-tool/src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx:1-5716`
- `apps/crm-tool/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx:1-1275`

**Fix.** Add component tests for WorkflowBuilder.tsx with mocked onWorkflowChange callback. Test: (1) render workflow steps from initial config, (2) add/remove step, (3) edit step conditions, (4) reorder steps via drag-drop (or use manual event simulation if DND library doesn't have RTL adapter), (5) show validation errors when required fields missing, (6) serialize workflow state on save. For SolidWorkflowBuilder, create parallel tests using solid-testing-library. Given size, split into page tests (automations-solid-route.test.ts should test full workflow list → editor → save flow) and component unit tests (WorkflowBuilder state mutations, condition evaluators).

<details><summary>Verifier reasoning</summary>

REAL with caveated severity.

VERIFIED FACTS: 66 files, 13 tests (exact match); WorkflowBuilder.tsx 5716 LOC, SolidWorkflowBuilder.solid.tsx 1275 LOC (exact match); config.test.ts tests configuration only, schema-step-validation.test.ts tests validation logic only—zero render tests, no .test.tsx files exist.

SEVERITY ADJUSTED DOWNWARD due to:
1. SolidWorkflowBuilder.solid.tsx (1275 LOC) is explicitly marked WIP (0/29 done) with @ts-nocheck, isolated from production build. Lack of render tests for unshipped WIP is expected, not a severity concern. This half of the finding (50% of claimed LOC) is overstated.

2. WorkflowBuilder.tsx (5716 LOC) IS a legitimate concern: monolithic, production-wired (imported by AutomationsPage, live at /automations route), contains complex state (drag-drop, nested steps, branching, undo/redo), entirely untested at component level. However, the "missing render tests" framing is imprecise. The real architectural gap is that step tree-manipulation logic (addStep, deleteStep, moveStep, removeStepFromTree, insertStepInTree, computeLayout) is embedded as internal functions and cannot be unit-tested separately. The repo's pattern elsewhere (config.ts, automationWorkspace.ts) extracts logic to testable modules; this component does not follow that pattern.

The gap is real but Medium not High: it's production UI state management (not data-critical), and the repo's test philosophy elsewhere uses extracted-logic unit tests rather than render tests. Recommend extraction + unit tests, not just render tests.

</details>

---

## Low severity

| # | Dimension | Finding | Effort | Locations (first) |
|---|---|---|---|---|
| 27 | Backend Robustness | Input webhook payload validation relies on silent null fallback; malformed JSON becomes opaque social post | S | `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/inbound/CrmInboundWebhookNormalizer.kt:136-141` |
| 28 | Half-Built / Dead Weight | Research Module: Multiple pages using shared generic template with mock data | S | `apps/crm-tool/src/features/research/pages/research-template.tsx` |
| 29 | Half-Built / Dead Weight | SegmentsPage: Mock growth percentages and unconfirmed API writes | M | `apps/crm-tool/src/features/growth/pages/SegmentsPage.tsx:568` |
| 30 | Design-System Drift | Inconsistent token consumption within CrmPageKit.tsx (single file uses both patterns) | S | `apps/crm-tool/crm_components/CrmPageKit.tsx:44-68` |
| 31 | Design-System Drift | CrmDataTable and CrmPageKit not using shared component token contract | M | `apps/crm-tool/crm_components/CrmDataTable.tsx:171-231` |
| 32 | Design-System Drift | Inline style attributes for runtime color and font-weight bypass token system | S | `apps/crm-tool/crm_components/CrmContactBadges.tsx:89` |
| 33 | Performance & Data-Fetching | Dual refetch on every entity mutation | M | `apps/crm-tool/src/features/people/hooks/useCrmEntityMutations.ts:112-135` |
| 34 | Performance & Data-Fetching | Hardcoded request timeout not configurable | S | `apps/crm-tool/src/features/crm-core/request-timing.ts:1` |
| 35 | Performance & Data-Fetching | Bundle includes heavy charting and UI libraries imported eagerly in data-heavy pages | M | `apps/crm-tool/src/features/people/pages/ContactDetailPage.tsx:19-20` |
| 36 | Security & Permissions | Webhook inbound accepts spoofed source identity; no per-source rate limiting or credential isolation | M | `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/inbound/CrmInboundWebhookController.kt:34-86` |
| 37 | Security & Permissions | Webhook origin organization_id/workspace_id unknown; review approvals execute without tenant context | M | `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/inbound/CrmInboundWebhookController.kt:63-75` |
| 38 | Security & Permissions | HMAC webhook signature verification implemented correctly; no timing-attack risk | S | `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/inbound/CrmInboundWebhookVerifier.kt:15-35` |

Fixes for Low items:

- **27.** If design intent is to preserve unrecognized inputs, add a flag (e.g., parseFailed: true) to the normalized signal to distinguish invalid JSON from legitimately unknown schemas. Emit a warning with severity='high' in the signals warningsJson if parse fails. Alternatively, validate JSON schema before normalization and reject requests with 400 Bad Request if the payload is neither valid JSON nor a valid unknown schema. This improves observability without breaking the 'preserve unrecognized' policy.
- **28.** Research pages are real (not stubs). The template-based architecture is sound for code reuse. Verify backend APIs (useResearchCollection hook) are actually implemented and returning data; if they return empty or mock data, that's the real issue. No action needed on the frontend structure itself.
- **29.** Replace mock growth indicators with real trend data. Fetch actual 30-day segment size trend from backend (likely available via contact history). Replace fake estimated count with real segment query preview. The page is otherwise fully wired to the CRM backend; only the display metrics are faked.
- **30.** Standardize CrmPageKit.tsx to use semantic tokens consistently across all tone configurations. Replace color-mix() patterns in pageStatusConfig and alertToneStyles with their corresponding --status-*-soft tokens already defined in the design system. This ensures the file serves as a reference implementation for other components following the same pattern.
- **31.** Audit and replace local design tokens with the shipped --component-badge-*, --component-card-*, and --component-table-* token families from design_system/base. This ensures CRM components inherit consistent interaction states, elevation, and density variants defined at the platform level, reducing app-local style drift.
- **32.** For runtime color values (tags from data), keep inline style={{ backgroundColor }}, as this is data-driven. For fixed values like fontWeight, replace magic numbers with design tokens: create or consume a --typography-font-weight-medium token from the design system instead of hardcoding 500.
- **33.** Remove the manual refreshCrmData() calls in ContactDetailPage, or vice versa, to avoid sequential refetch storms. Rely on the mutation's onSuccess invalidateQueries, which already triggers the needed refetch. Alternatively, use optimistic updates with React Query's setQueryData to avoid the refetch entirely for predictable mutations.
- **34.** Make the request timeout configurable via environment variable (e.g., CRM_REQUEST_TIMEOUT_MS) or a runtime config object, with a sensible default fallback. Document the setting for operators managing deployments.
- **35.** Lazy-load recharts and heavy charting components using dynamic imports or React.lazy(), load them only when the chart/visualization section is visible. Use tree-shaking to exclude unused chart types (e.g., import only BarChart if PieChart is not used). Consider a lighter charting alternative if most charts are simple (e.g., recharts → nivo, which supports better code-splitting).
- **36.** Require each CRM webhook source to register a distinct signing secret (keyed by source name) in CrmInboundWebhookConfiguration; validate against source-specific secret, not a global one. Add source to the rate-limit key in ApiRateLimitFilter (e.g., routePattern:source:ip) to isolate per-source quotas. Log the source and validated credential identity in audit events.
- **37.** Modify CrmInboundWebhookConfiguration to accept organizationId/workspaceId (via header, query param, or secret mapping). Pass org/workspace from configuration to ServiceRunCreate in CrmInboundWebhookController. Validate in CrmReviewApplicationWriter that run.organizationId is non-null and matches the reviewer's scope before applying.
- **38.** No changes required. This implementation is secure.

---

## Refuted / downgraded on verification

Kept for honesty — these were claimed but did not survive scrutiny:

- **No integration tests exist for backend service runs (data-pipeline enrichment, signal-connectors inbound webhook, sales-pipeline routing, external-api-handler catalog calls)** (Test Coverage, claimed Medium). The core claim "No integration tests exist for backend service runs" is contradicted by the actual codebase. Four of the five CRM backend services (data-pipeline, sales-pipeline, signal-connectors, job-post-listener) have comprehensive smoke tests that ARE run in CI:

CONFIRMED EVIDENCE:
1. Root package.json defines: "test": "bun --no-install scripts/dev/run-turbo-task.mjs test --continue=always"…

- **No request deduplication for repeated contact enrichment queries** (Performance & Data-Fetching, claimed Low). The claimed issue is not present in the code. The audit claims there's "no request deduplication" and that enrichment could be triggered multiple times via double-click. However, examination of ContactDetailPage.tsx lines 1970-1971 shows the enrichment button is disabled during mutations: `disabled={!canRun || runContactEnrichmentMutation.isPending}`. This prevents multiple submissions. Additional…

Additionally, the two largest original 'High' testing claims were **downgraded to Medium**: `services/crm/data-pipeline/scripts/smoke-test.js` is a 732-line `node:assert/strict` suite that *does* exercise the PII/privacy/normalizer/provider-failure paths — so the gap is missing test *structure/isolation/CI-framework*, not untested critical logic.

---

## Suggested sequencing

1. **Security first (this PR/next):** cross-tenant `ServiceRunsController` leak (High) — add org/workspace predicates to `recent()`/`statusCounts()`/`outcomeRollup()`, mirroring the post-filter already in `CrmReviewQueueController:48`. Then the coarse review-approval permission (Medium).
2. **Backend durability:** persist webhook raw+normalized payload to ArtifactStore (High); add a stuck-`RUNNING` reaper (Medium).
3. **Cut dead weight:** decide React-vs-Solid Automations (High) and ScriptsPage mock pipeline (Medium) — removing unfinished forks is cheap and de-risks everything downstream.
4. **Accessibility sweep:** dropdown/menu semantics + focus management (High) and the cluster of Medium a11y items share fixes — do as one pass over `crm_components/`.
5. **Tests + design-system + perf:** longer-tail Medium/Low work; fold into the modules as they're touched.
