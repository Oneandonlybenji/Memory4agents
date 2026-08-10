# CRM — Builders / Workflows / Nodes Checklist

Created: 2026-07-10 · App: crm-app
Strategy: `.agents/knowledge-base/Scrolls/strategies/builders-workflows-nodes-consolidation-strategy-2026-07-10.md`
Report: `.agents/reports/frontend-and-design/BUILDERS_WORKFLOWS_NODES_INVENTORY_2026-07-10.md` (systems A1–A6)

## Lane 2 — Adopt the shared contract (highest leverage, highest risk)
- [x] Map `Automation`/`AutomationStep` (`src/features/growth/models/automations.ts`) ↔ `@wa-aas/workflow-contract` `WorkflowGraph` — spec the bidirectional mapping first
  - Evidence: Spec written first at `.agents/knowledge-base/Scrolls/apps/CRMscrolls/docs/CRM_AUTOMATION_WORKFLOW_GRAPH_MAPPING_SPEC_2026-07-27.md`; pure mapping module at `apps/crm-app/src/features/growth/logic/automationWorkflowGraph.ts` (`automationToWorkflowGraph` / `workflowGraphToAutomationCore` / `automationToWorkflowDefinition` / `workflowDefinitionToAutomation`, no React/network/app-shell imports). `@wa-aas/workflow-contract` declared in `apps/crm-app/src/app/package.json` + `paths` in both crm tsconfigs. Verified: `bun test ../features/growth/logic/automationWorkflowGraph.test.ts` → 10 pass / 0 fail / 28 expect() (nested-branch deep-equal round-trip, sibling order in `next` edges with `position` absent, zero issues from the contract's own `validateWorkflowGraph()`, both status directions, unreachable-node rejection); `bun run check-types` exit 0. Renderer deliberately untouched — Lane 2 sequences the renderer migration behind these parity tests.
- [x] Add parity tests (canvas render + save round-trip) BEFORE touching the renderer — `WorkflowBuilder.tsx` is ~production and large
  - **CLOSED 2026-08-03.** Both gaps that held this row open earlier the same day are now fixed, and the
    tests are an effective gate rather than an inert file:
    1. **Wired into the suite.** Added to `test:readiness` in `apps/crm-app/src/app/package.json`, which
       `test:production` runs after `quality:dependencies` → `lint` → `check-types`. It now runs in CI
       rather than only on demand.
    2. **An in-canvas interaction is now exercised between mount and save.** The original three
       round-trip tests mounted and saved without touching anything, so they could not catch
       serialize-on-interaction bugs. Added a `describe("WorkflowBuilder branch preservation across
       canvas interaction")` block that clicks a real canvas control and *then* saves.
    The new tests were written to target a specific, real failure mode found in the sibling renderer
    the same day: `WorkflowBuilderRuntimePage.tsx` descends `trueSteps`/`falseSteps` only for the
    literal `type === "condition"`, and re-serializes on **zoom** and **fit-view** — so merely viewing
    a workflow could drop its branches on the next save. The CRM fixture therefore carries **both**
    CRM branching families (`condition` **and** `crm.control.if`), clicks `Fit to Screen` and `Zoom In`,
    saves, and asserts nested step ids *and* nested config survive on both. A third test asserts the
    same through the shared `@wa-aas/workflow-contract` mapping.
    **Result — CRM's renderer does NOT have the shell's bug:** all branch assertions pass, which is a
    verified negative worth keeping, since these parity tests exist precisely to guard the upcoming
    contract migration of this renderer.
    Verified (conductor-run, not taken on report): `bun test …WorkflowBuilder.canvas-render.test.tsx`
    → **8 pass / 0 fail / 33 expect()** in 18.98s; `bun run --cwd apps/crm-app/src/app check-types`
    → exit **0**; `test:readiness` confirmed to contain the file.
    One honest limitation retained: the interaction exercised is a *view* change (the exact class that
    broke the sibling), not a structural edit such as adding or reordering a node. Extending to
    structural edits is worthwhile but was not required to make this row's gate real.
  - Earlier same-day record (superseded by the close above, kept for the audit trail):
    Added `apps/crm-app/src/features/growth/components/WorkflowBuilder/WorkflowBuilder.canvas-render.test.tsx`
    (5 tests: shallow SSR mount; DOM mount asserting both placed steps' catalog labels render; and three
    save round-trip tests — canvas → `onSave` payload unchanged, that payload through the existing
    `automationToWorkflowGraph`/`workflowGraphToAutomationCore` contract mapping, and that payload accepted
    by the real `prepareAutomationForSave` with `validation.valid === true`). Plus a local ambient shim
    `workflow-builder-test-shims.d.ts` (the repo's `apps/crm-app/src/app/bun-test.d.ts` omits `mock`).
    `WorkflowBuilder.tsx` deliberately untouched, which is the point of the row.
    **Independently re-verified by the conductor, not taken on report:** `bun test …canvas-render.test.tsx`
    → `5 pass / 0 fail / 15 expect()` in 57.75s; `bun run --cwd apps/crm-app/src/app check-types` → exit 0.
    **Why it is still open:** this row exists to *gate* a renderer migration, and the tests do not yet gate it.
    1. The file is **not wired into `test:readiness`** (`apps/crm-app/src/app/package.json:22`), so it never
       runs under `bun run test:production` — an unrun test protects nothing and will silently rot.
    2. The save round-trip mounts and saves **without making an in-canvas edit**, so it proves the canvas
       does not corrupt state at rest, not that an edit round-trips. That is the actual migration risk —
       and the exact failure mode found this same day in the sibling renderer, where zoom/fit-view silently
       dropped `crm.control.if` / `creative.condition.*` branches on save.
    Same treatment as the 2026-07-27 `check-crm-launch-readiness.mjs` row: real work done, recorded, gate
    not yet effective, so not flipped.
- [x] Extract `schema-step-validation.ts` into the shared node-catalog/validation registry keyed off `contracts/workflow/src/catalog.ts`
  - Evidence (2026-08-01): shared catalog-keyed validator plus CRM compatibility re-export passed 5 focused tests with 8 assertions; `bun run --cwd apps/app-shell-app/contracts/workflow check-types` exited 0.
- [ ] Do NOT rewrite from scratch (the Solid A2 path is the anti-pattern)

## Lane 3 — Reconcile duplicate CRM editors
- [x] Decide A1 (`WorkflowBuilder.tsx`) vs A13 (app-shell `/tools/workflow-builder`) — one editor or two renderers over one contract; both edit `/backend/crm/automations`
  - Evidence (2026-08-03): Decided **two renderers, one contract, non-equivalent scopes** — CRM `WorkflowBuilder.tsx` is the single first-class CRM automation editor; `/tools/workflow-builder` is retained as a scope-limited platform surface for cross-app (Creative↔CRM) authoring and operator graph/JSON repair, and is explicitly **not** required to reach CRM palette parity. Neither renderer is source of truth: `crm_automations.definition_json` is, with `@wa-aas/workflow-contract` as the shared in-code model. Decision basis is a measured catalog gap, not preference: CRM `STEP_TYPES` = **92** node types (48 core + 44 schema-pack-derived) vs shell `workflowNodeCatalog` = **18**; 5 shared, so shell coverage of the CRM palette is **5/92 = 5.4%** and parity would cost **+87** node types that `launch/boundaries.yml` forbids the shell importing from CRM. Retiring the shell route was rejected instead because it is the only surface that can author the 12-strong `creative.*` node family and 6 `creative_*` triggers the backend executes — the catalogs are disjoint at the edges. Independently spot-checked by the conductor: 13 exclusive `creative.*`-family types in the shell tree, ~50 literal `type: "` entries in CRM `config.ts` before schema-pack derivation — consistent with the reported gap. "Platform-only" is scope, **not** access: the route stays CRM-entitled (`tool-entitlements.ts:152`).
- [x] Write the decision as an ADR
  - Evidence (2026-08-03): `.agents/Scrolls/architecture/adrs/adr-2026-08-03-crm-workflow-editor-ownership.md` (211 lines) — Context, Decision, Alternatives considered, Consequences, Gates, Follow-ups, Evidence, plus recorded doc-drift and defect notes. Follows the dominant `adr-YYYY-MM-DD-topic.md` convention of that 59-file ADR directory and is cross-linked to the workflow-contract, Solid-paused, and cross-app-intent ADRs. A route-local scope doc was also added at `apps/app-shell-app/src/app/tools/workflow-builder/README.md`. Note: `.agents/Scrolls/` is gitignored (`.gitignore:252`), so this ADR is untracked — the same as all 59 existing ADRs; that is the established location, not an omission.
- [x] Resolve the Solid rewrite A2 (`SolidWorkflowBuilder.solid.tsx`): park per strategy; keep behind `isSolidAutomationStudioEnabled()` flag or remove — do not let it proceed as an independent from-scratch rewrite
  - Evidence (2026-08-01): The existing route and editor affordance remain opt-in, and `SolidWorkflowBuilderBridge.tsx` now independently checks `isSolidAutomationStudioEnabled()` before rendering or dynamically importing Solid. Missing, empty, `false`, and `0` stay disabled; focused `config.test.ts` verification: 10 pass / 0 fail / 58 expect(). CRM `check-types` exit 0.

## Lane 5 — Finish / harden CRM surfaces
- [x] Replace synthetic analytics — `mock-data-workflow-builder.ts::getStepAnalytics()` fabricates open/click/AI-cost rates; wire real run telemetry
  - **CLOSED 2026-08-03.** The fabricator is no longer reachable from the authoritative production
    builder. Conductor-verified: `grep 'mock-data-workflow-builder\|getStepAnalytics\|getAnalyticsTrends'`
    on `WorkflowBuilder.tsx` returns **no matches**.
    New pure module `apps/crm-app/src/features/growth/data/run-derived-workflow-analytics.ts` derives
    per-step analytics from real persisted `crm_automation_runs` detail via the existing
    `automations-api`. It returns a **discriminated union** — `{status:"insufficient-data"}` vs
    `{status:"measured", entered, completed, failed, rate, branch, runsSampled, …}` — so "this step
    processed 0 contacts" and "we have no execution data for this step" are distinct in the type
    system, not just in copy. That distinction was the whole point of the row.
    **The fabricated engagement metrics were deleted, not re-sourced.** Opens/clicks/bounces/AI-cost
    have no persisted schema, so they are omitted with an explicit provenance note rather than
    replaced with another invented number. The 14-day sparkline/trend UI and the channel-keyed "Card
    Display Preferences" section were removed for the same reason — a deliberate feature reduction,
    flagged here because the per-step-card metric toggle disappears with them.
    A regression guard (`WorkflowBuilder.no-fabricated-analytics.test.ts`) asserts the fabricator
    cannot creep back in; it caught a real leftover reference during development.
    Verified (conductor-run): `bun test` across the derivation suite, the regression guard, and the
    pre-existing canvas-render suite → **23 pass / 0 fail / 74 expect()**; `check-types` exit 0; lint
    clean in all touched files. The canvas-render suite passed 8/8 both before and after, confirming
    the new fetch-on-mount effect does not break rendering.
    Honest note: today every automation shows the insufficient-data state, because the seeded demo
    automations (`a1`–`a6`) match no `automation_record_key` in `crm_automation_runs`. That is the
    correct outcome for the data that exists — not a claim that analytics are populated.
- [x] Resolve `status: "planned"` schema triggers/steps (`deal.created`, `sales.close_probability.scored`, `task.created`, `note.created`) — implement or hide from the palette
  - Evidence: Hidden. `PLANNED_WORKFLOW_EVENT_STATUS` / `isSelectableWorkflowEvent()` / derived `SELECTABLE_WORKFLOW_EVENT_OPTIONS` added in `WorkflowBuilder/config.ts`; both palette surfaces in `WorkflowBuilder.tsx` now read the filtered list — the Event Catalog chip grid (incl. its source-grouping `Set`, ~L4351) and the single `<datalist id="workflow-event-options">` (~L5337) that all three `list=`-bound inputs share. `rg WORKFLOW_EVENT_OPTIONS` across `apps`/`libraries`/`services` returns only `config.ts`, `config.test.ts`, and the `WorkflowBuilder.tsx` import line — zero unfiltered palette reads remain. Full catalog left intact so automations saved before the gate still label/validate. Palette gap confirmed events-only: all 23 `status: "planned"` entries in `config.ts` sit in `WorkflowEventOption[]` arrays; `SCHEMA_BACKED_STEP_TYPES`/`CORE_STEP_TYPES` (defined above L227) carry none. Verified: `bun test config.test.ts` → 9 pass / 0 fail / 52 expect(), including a test asserting each of the four named events is planned-yet-unselectable and `selectable === total − planned`; `bun run check-types` exit 0.
- [x] Surface OR relocate Conversation Tree Sheet Import (A5, `src/features/growth/logic/conversationTreeSheetImport.ts`) — logic-complete + tested but referenced only by its own test; add a UI import entry point or document as lib-only
  - Evidence: "Document as lib-only" branch taken, and the bullet's premise corrected — the module is CLI+lib, not test-only. Module header block on `conversationTreeSheetImport.ts` names both consumers, the no-UI rationale (operator-run migration with a file in hand; a UI would need upload + scrub/consent + preview-canvas for a flow that runs a handful of times per tenant), and where the entry point would go if revisited (`buildConversationTreeSheetPreview` → `compileConversationTreeSheetAutomation`, no logic change). Mirrored as a dedicated section with the full CLI flag list in the nearest README, `apps/crm-app/scripts/README.md`. Verified: `rg -l conversationTreeSheetImport` (excl. node_modules/worktrees) → `apps/crm-app/scripts/import-conversation-tree-sheet.mjs` (exposed as `bun run --cwd apps/crm-app conversation-tree:import`), its own test, `scripts/README.md`, and a design-system runtime-source doc — no React consumer. Change is comment-only; `conversationTreeSheetImport.test.ts` behaviour unchanged, `bun run check-types` exit 0.
- [x] Conversation Tree Optimizer (A6, `ConversationOptimizerPage.tsx`) — wire backend scoring or mark clearly as advisory-only; today hard-codes `activeTreeMutationAllowed: false` (never mutates a live tree)
  - Evidence (2026-08-01): Advisory-only path selected. `conversation-optimizer-policy.ts` fixes `backendScoringWired: false`, `activeTreeMutationAllowed: false`, and review actions to recommendation classification only; `ConversationOptimizerPage.tsx` exposes those limits in its badge, summary, action label, policy, and review-queue copy. Pure policy verification: 2 pass / 0 fail / 3 expect(). CRM `check-types` exit 0. No browser or backend-scoring proof claimed.
- [x] Smart List Filter Builder (A3) — confirm whether a dedicated save-smart-list persistence contract is needed (persistence currently rides `ContactsPageV2`)
  - **Verifier confirmed 2026-08-03 — answer is NO, no dedicated contract is needed.** This is an
    investigation row and the investigation is complete. Independently re-checked by the conductor:
    `rg 'useCrmSavedViews\(\{ viewType'` over `apps/crm-app/src/features/people/pages/list/` returns
    five pages across four distinct view types (`ContactsPage`/`ContactsPageV2` → `"contact"`,
    `CompaniesPage` → `"company"`, `AccountsPage` → `"account"`, `PropertiesPage` → `"property"`),
    which disproves the row's "rides `ContactsPageV2`" premise directly. All four REST verbs exist at
    `CrmWorkspaceWriteController.kt:259,267,275,284`. Live DDL readback of `crm_saved_views`:
    12 columns, `view_type varchar(64)` default `'contact'`, 4 RLS policies, plus separate
    personal/team uniqueness indexes keyed on `view_type` — i.e. the table was designed generic.
    Proof lane: source + Postgres DDL readback (this checkout). No browser/API round trip.
  - Investigation finding (2026-08-03): the row's premise is stale. A dedicated persistence contract already exists and is not ContactsPageV2-specific. `apps/crm-app/src/features/crm-core/saved-views-api.ts` + `saved-views-hooks.ts` (`useCrmSavedViews`/`useCreateCrmSavedViewMutation`/`useUpdateCrmSavedViewMutation`/`useDeleteCrmSavedViewMutation`) call a generic `CrmSavedViewDTO`/`CrmSavedViewWriteRequest` REST surface at `/backend/crm/saved-views` (GET/POST) and `/backend/crm/saved-views/{recordKey}` (PUT/DELETE), keyed by a `viewType` query/body field. Five People list pages all wire `SmartListFilterBuilder`'s `onSave` through this same contract, each with its own `viewType`: `ContactsPage.tsx` ("contact"), `ContactsPageV2.tsx` ("contact"), `CompaniesPage.tsx` ("company"), `AccountsPage.tsx` ("account"), `PropertiesPage.tsx` ("property") — `rg -n "useCrmSavedViews\(\{ viewType"` across `apps/crm-app/src/features/people/pages/list/*.tsx` shows all four non-V2 pages plus ContactsPageV2. Backend: `services/crm/crm-service/crm/writes/CrmWorkspaceWriteController.kt:259-290` implements `GET/POST /saved-views` and `PUT/DELETE /saved-views/{recordKey}` on `CrmWorkspaceWriteService`. Table `crm_saved_views` (`services/chat/chat-gateway/src/main/resources/db/migration/crm/V33__create_crm_schema.sql:651`, hardened by V266) is generic (`view_type varchar(64)`, per-viewType unique constraints for personal/team visibility) with RLS enabled — confirmed live via `docker exec wa-aas-postgres psql -U postgres -d wa_aas -c "\d crm_saved_views"` (12 columns, 4 RLS policies, `view_type` default `'contact'`) and a `GROUP BY view_type` readback (0 rows currently, schema present). **Conclusion: no new contract is needed; the existing `saved-views` contract already covers smart-list save generically.** Proof lane: source/test + Postgres DB readback (this checkout). No browser/API-round-trip proof taken.
- [ ] Forms & Surveys (A4) — verify the form-render/runtime submission path that fires the `form_submitted` trigger
  - Investigation finding (2026-08-03, box intentionally left unchecked — this is a defect, not a pass): **`form_submitted` cannot fire today; the runtime path is missing, not the UI.** Traced end to end:
    1. `apps/crm-app/src/features/growth/components/WorkflowBuilder/config.ts:433` lists `form_submitted` in `TRIGGER_TYPES` (label "Form Submitted", panel at `WorkflowBuilder.tsx:4103` lets an author pick a specific growth-tool form). Backend validation accepts it too — `services/chat/chat-gateway/.../integrations/airtable/frontend/CrmAutomationRuntime.kt:15` lists `"form_submitted"` in `allowedTriggers`, so an automation with this trigger saves as `active` and can be **manually run/dry-run** against one target via `buildAutomationRuntimeResult` — that path is real and works.
    2. But `services/crm/crm-service/crm/automation/CrmAutomationTriggerService.kt` — the actual automatic trigger-dispatch engine (`dispatchTrigger` → `listActiveAutomationsByTrigger` → run every matching automation for real, not just one target) — only exposes `onContactCreated`, `onContactUpdated`, `onSmsReplied`, `onEmailReplied`. **No `onFormSubmitted` method exists.** Its own test, `CrmAutomationTriggerServiceTest.kt`, only exercises `contact_updated`.
    3. The one caller that wires this service, `CrmEntityWriteService.kt`, only calls `onContactCreated`/`onContactUpdated`.
    4. The real-world form-submission ingestion path — `services/App-Shell/app-shell/.../frontend/LeadCaravanCrmForwarder.kt` (`forwardInquiry`/`forwardQuiz`/`forwardEstimate`/`forwardJobApplication`, `persistModuleSubmission`) — does persist a `form_submitted` **activity** row (for contact-history display, consumed by `ContactDetailPage.tsx`'s "FORM SUBMISSIONS" card) but contains **zero** references to `trigger`/`Trigger`/`automation`/`Automation` (`rg -n "trigger|Trigger|automation|Automation"` → no matches) — it never calls the trigger service.
    5. `apps/crm-app/src/features/crm-core/forms-api.ts` / `CrmFormsController.kt` (backing `FormsAndSurveysPage.tsx`, the A4 "builder") is form-**definition** CRUD only (`POST /forms`, `PUT /{formId}`, `POST /{formId}/status`, `DELETE /{formId}`) — there is no submission-runtime endpoint in this controller either.
    - **Conclusion: an automation built with the "Form Submitted" trigger can be authored, validated, and manually dry-run, but will never fire on a real form submission** — this is a genuine functional gap (the trigger is UI/validation-complete but has no automatic dispatch wiring), not a documentation or test gap. Closing it needs a `CrmAutomationTriggerService.onFormSubmitted(...)` plus a call site in the LeadCaravan/growth-tool submission path — that's a cross-service (App-Shell + crm-service) change, out of this lane's owned files (`apps/crm-app/src/features/growth/**`, `apps/crm-app/src/features/people/**`) and larger than one checklist bullet; flagged for its own follow-up rather than attempted here.
    - Proof lane: source-only (Kotlin + TypeScript read, cross-referenced against the service's own unit test). No DB/runtime/browser proof taken for this row.
