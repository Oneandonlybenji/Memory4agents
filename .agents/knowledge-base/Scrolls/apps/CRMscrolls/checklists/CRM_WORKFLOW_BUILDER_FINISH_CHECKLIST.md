# CRM Workflow Builder Finish Checklist

Date: 2026-06-06
Owner: CRM
Status: Resumed 2026-06-10. Frontend production slice landed (see "2026-06-10 Frontend Consolidation" below): React declared the authoritative builder, full lifecycle (publish→version snapshot, version restore, dry-run, run history) wired to the real backend, crm-tool type-check + workflow unit tests green. Backend execution runtime and all live-stack proof gates (authenticated endpoint / DB / browser) remain OPEN — they require a running chat-gateway + Postgres stack that is not available in the current environment. Do not treat this checklist as complete.
Scope: `/crm/automations`, `/crm/automations/solid`, `/tools/workflow-builder`, `/backend/crm/automations`, CRM workflow persistence, publish/version/run history, trigger execution, step execution, AI/model nodes, and workflow-builder proof gates.

## Current State

- CRM automation management is routed and live under `/crm/automations`.
- The CRM page exposes three builder modes:
  - Solid: primary CRM builder.
  - React: legacy in-app builder.
  - Next.js: App Shell workflow builder route.
- The Solid editor can create/edit drafts, add nested branch steps, validate publish readiness, save drafts, publish, restore versions, and show recent run records.
- The frontend has a rich step catalog in `apps/crm-tool/src/features/growth/components/WorkflowBuilder/config.ts`, including core steps, schema-backed steps, outbound, integrations, tracking, AI, MCP, and agent-runner nodes.
- Frontend compile/readiness logic exists in `apps/crm-tool/src/features/growth/logic/automationWorkspace.ts`.
- Backend CRUD, publish, versions, restore, runs, run detail, status, and delete routes exist in `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendController.kt`.
- Backend publish currently stores a version snapshot and inserts a completed run summary for publish activity.

## Main Gaps

The workflow builder is not finished until it proves more than definition persistence. The current stack can save and publish automation definitions, but it does not yet prove that active workflows execute against real CRM trigger events, process target contacts, perform step side effects, and record per-step outcomes.

## Progress Log

### 2026-06-06 Runtime Slice

- Added backend workflow-definition validation in `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmAutomationRuntime.kt`.
  - Validates supported statuses.
  - Validates CRM trigger IDs against the Solid builder trigger catalog.
  - Validates core step IDs and permits schema-backed extension steps.
  - Enforces required config fields for executable/published/active workflows.
  - Adds policy checks for webhook HTTPS URLs, MCP tool names, and audited AI output fields.
- Added backend dry-run/manual execution plumbing.
  - `POST /backend/crm/automations/{recordKey}/dry-run`
  - `POST /backend/crm/automations/{recordKey}/execute`
  - Dry-runs persist rows in `crm_automation_runs`.
  - Run detail now includes per-step status, input, output, planned side effects, branch decision, issues, and timing.
- Added Solid builder dry-run UI.
  - Saves the draft first.
  - Runs against a sample contact context.
  - Refreshes recent runs.
  - Shows step-level run detail in the existing Recent runs panel.
- Synced app-owned schema docs with backend migration tables.
  - Added `crm_automation_versions` and `crm_automation_runs` to `apps/crm-tool/db/postgres-schema/010_crm_core.sql`.
  - Added the same tables to `apps/crm-tool/db/postgres-schema/999_crm-schema-pack.sql`.
  - Added both tables to `apps/crm-tool/db/postgres-schema/schema-catalog.md`.
- Added repository tests covering invalid-definition rejection and dry-run branch/step persistence in `services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmAutomationRepositoryTest.kt`.
- Verification is not complete.
  - Targeted Gradle test was attempted from `services/chat/chat-gateway` with `./gradlew --no-daemon test --tests chat.gateway.integrations.airtable.frontend.PostgresCrmAutomationRepositoryTest`, but the tool session did not return a usable pass/fail result.
  - CRM `bun run --cwd apps/crm-tool/src/app check-types` was attempted, but the tool session did not return a usable pass/fail result.
  - No authenticated endpoint, database, or browser proof has been collected yet.

### 2026-06-06 Abandon Note

- User requested: update the checklist and abandon the goal.
- Work stopped with the checklist still incomplete.
- The in-flight escalated Gradle verification command was stopped:
  - Command: `./gradlew --no-daemon --console=plain :test --tests chat.gateway.integrations.airtable.frontend.PostgresCrmAutomationRepositoryTest -x :app-shell:test`
  - Last observed tasks: `:compileKotlin`, `:processResources`
  - Exit code after stop: `143`
  - Result: no backend test pass/fail proof was produced.
- Do not mark any Required Proof row complete from this abandoned run.
- Recommended resume point:
  1. Re-run focused backend tests after confirming KSP output/cache directories are healthy.
  2. Run CRM `check-types` for the Solid dry-run UI changes.
  3. Start the dev stack and collect authenticated dry-run endpoint/database/browser proof.
  4. Only then consider checking off the validation, dry-run, branch-detail, run-history, and schema rows.

### 2026-06-10 Frontend Consolidation

Decision: **React builder is the authoritative production CRM builder** — a deliberate deviation from the
checklist's earlier "make Solid authoritative" recommendation. Rationale: the React builder already
type-checks, is routed, and is wired end-to-end to the real backend; the Solid port is `@ts-nocheck`
(included in `src/**/*.tsx` so it only passes typecheck via the suppression) and was 0/29. Reaching
Solid parity would mean reimplementing a working builder, which is the opposite of finishing. The Solid
mode is relabelled "experimental" and the Next.js mode "Platform"; React is the default `builderMode`.

Changes landed:
- `apps/crm-tool/src/features/growth/components/WorkflowBuilder/WorkflowLifecyclePanel.tsx` (new) — typed,
  self-contained lifecycle surface: version history + restore, recent runs + per-step run detail, and a
  no-side-effect dry-run, all via the existing `automations-api` (`/backend/crm/automations/{id}/*`).
- `useGrowthMutations.ts` — added `publishAutomationMutation` → `publishCrmAutomation` (real `/publish`).
- `AutomationsPage.tsx` — publishing (`status: "active"`) now persists then hits `/publish` so the backend
  snapshots a deployable version, instead of a plain `PUT`; React made the default/authoritative mode;
  Solid/Next gated behind labelled affordances; `onRestored` refreshes the list after a version restore.
- `pages/automations/components.tsx` — `AutomationDetail` slide-over now renders `WorkflowLifecyclePanel`
  for the selected automation.

Verification (this environment):
- `bun run --cwd apps/crm-tool/src/app check-types` → **PASS** (exit 0), before and after.
- `bun test` on `automationWorkspace.test.ts`, `schema-step-validation.test.ts`, `config.test.ts` →
  **18 pass / 0 fail**.
- `biome lint` on the new/changed files → clean (pre-existing repo-wide `button type` lint debt untouched).
- NOT verified here (require a live chat-gateway + Postgres + authenticated browser session): the
  publish/version/dry-run/run calls against a real backend, DB row creation, and browser flow. These stay
  OPEN under "Required Proof" below.

### 2026-07-27 Schema Sync Repair

The app is now `apps/crm-app` (the `apps/crm-tool` paths above are stale); the schema pack files were renumbered
to `3002_crm_*`. A regeneration after the 2026-06-06 slice dropped `crm_automation_versions` /
`crm_automation_runs` from the app-owned pack, because the mirror list in
`apps/crm-app/scripts/generate-postgres-schema-pack.mjs` never learned about
`services/chat/chat-gateway/src/main/resources/db/migration/crm/V92__add_crm_automation_versions_and_runs.sql`.

- Added the V92 mirror entry (output `3002_crm_031_crm_automation_versions_and_runs.sql`) to the generator's
  `mirroredSchemaSources`, plus the README contents line and the "apply fragments through …" note.
- Regenerated with the documented command `bun run --cwd apps/crm-app schema:postgres`; the run is idempotent
  (re-running produces byte-identical output).
- Result: both tables are now in the app pack fragment, the concatenated `3002_crm_999_crm-schema-pack.sql`,
  `schema-catalog.md`, and the `libraries/artifacts/schema-packs/crm/postgres` mirror.
- `crm-automation-definition-contract.md` (128 lines) already documents the `definition_json` shape, trigger
  catalog, nested branches, per-step required config, compiled-plan/version-snapshot contract, and the run state
  machine, so the "definition JSON contract documentation" gap is closed too.
- Row status: all three sub-bullets of "Schema ownership is synced" are now satisfied — the app-owned pack
  carries both tables, `schema-catalog.md` documents them, and the `definition_json` contract is documented.
  No other row on this checklist is affected; execution runtime and live-stack proof are untouched.
- Verified here: `bun run --cwd apps/crm-app schema:postgres` ran twice with byte-identical output. The fragment
  differs from V92 only by the generator's documented `CREATE TABLE/INDEX` → `... IF NOT EXISTS` rerunnability
  normalization, applied identically to every other mirrored fragment.

### 2026-07-30 CRM Workflows Page Visibility

- [x] Add a CRM-owned `/crm/workflows` route that loads the production React `AutomationsPage` workflow surface.
- [x] Add a Marketing sidebar and command-palette entry labelled "Workflows" that points to `/crm/workflows`.
- [x] Keep `/crm/automations` as a compatibility path for the same workflow page.
- [x] Update the page copy and primary CTA so users can open the CRM workflow builder directly from the workflow stats page.
- [x] Keep workflow stats visible on the page: total, active, paused, drafts, contacts processed, completions/drop-off, average completion, top performer, step counts, health categories, throughput, performance, step-type, and trigger distribution.
- Verified here: `git diff --check` on scoped files, `bun run --cwd apps/crm-app check-types`, `bun run --cwd apps/crm-app quality:dependencies`, `bun run --cwd apps/crm-app lint` (exit 0 with existing warnings), focused route/sidebar governance tests, focused workflow logic/schema/Solid-route helper tests, and a local dev-server HTTP 200 for `/crm/workflows` on port 3002 after the cold Next compile completed.

## P0 Finish Criteria

- [x] One production builder path is declared authoritative. **(Done 2026-06-10)**
  - React builder is the authoritative production editor; it is type-checked and wired end-to-end.
  - Solid editor relabelled "experimental" (still `@ts-nocheck`); Next.js mode labelled "Platform".
  - `/tools/workflow-builder` remains the App Shell/platform editor (opens in a new tab), unchanged.

- [ ] Backend validates workflow definitions before save, publish, and status activation.
  - Reject unknown trigger types.
  - Reject unknown step types unless explicitly allowed as schema-backed extensions.
  - Enforce required fields for core and schema-backed steps.
  - Enforce `active | paused | draft` status values.
  - Store or recompute compiled-plan metadata server-side instead of trusting frontend-only compile output.
  - Progress: backend validation exists for create/update/publish/activation, but this row stays open until tests prove it and the compiled-plan contract is fully documented.

- [ ] Workflow execution runtime exists.
  - Active automations are selected by trigger type and workspace/org scope.
  - Trigger events enqueue a workflow run.
  - Runs process real targets such as contact, company, deal, form submission, list membership, payment, calendar booking, webhook event, or platform event.
  - Runs support queued, running, completed, failed, cancelled, and retrying states.
  - Runs persist per-step status, input, output, emitted events, side effects, errors, and timing.
  - Progress **(corrected 2026-08-03 — the previous note understated what has shipped)**: a real
    trigger→run→side-effect pipeline exists at
    `services/crm/crm-service/crm/automation/CrmAutomationTriggerService.kt` +
    `CrmAutomationSideEffectExecutor.kt` (committed at checkpoint `6d395f2d3`, i.e. this is
    pre-existing work, not new). `dispatchTrigger` → `listActiveAutomationsByTrigger` → executes every
    matching automation for real, not merely one dry-run target.
    What is genuinely still open, precisely: **only `contact_created` and `contact_updated` are
    live-wired** (via `CrmEntityWriteService.kt`). `onSmsReplied`/`onEmailReplied` are defined with
    **zero callers** — dead code presenting as capability. The other eight trigger types have no
    dispatch wiring. Run states remain completed/failed only; there is no queued/running/cancelled/
    retrying state anywhere. Executed-test proof is blocked by gradle build-directory contention,
    not by missing implementation — see the 2026-08-03 wave record in `CRM.final.md`.

- [ ] Core step executors exist and are tested.
  - `send_email`
  - `send_sms`
  - `add_tag`
  - `remove_tag`
  - `add_to_list`
  - `remove_from_list`
  - `delay`
  - `wait_for_event`
  - `condition`
  - `webhook`
  - `notify_team`
  - `crm.control.log`
  - CRM entity create/update steps
  - Progress **(corrected 2026-08-03 — the previous note was wrong for most of this list)**: real
    side-effect executors DO exist in `CrmAutomationSideEffectExecutor.kt`, conductor-verified by
    reading its dispatch table. Implemented and executing: `send_email`, `send_sms` (`:85`),
    `notify_team` (`:86`), `webhook` (`:87`), `crm.control.log` (`:88`), contact create/update
    (`:89-90`), `update_field` (`:91`), company create/update (`:92-93`). A companion
    `CrmAutomationSideEffectExecutorTest.kt` exists but cannot be executed today (build contention).
    The four membership steps — `add_tag`, `remove_tag`, `add_to_list`, `remove_from_list` (`:94`) —
    are **deliberately not executed**, and the reason is documented in the file header (`:27-28`) and
    at the call site (`:95`): the CRM has no membership write path, so they are recorded as run side
    effects only. That is a design decision, not an omission; treat it as such rather than
    "implementing" it without first creating a membership write path.
    Genuinely missing: `delay` and `wait_for_event` have **no scheduler at all**, and `condition` is
    evaluated by the runtime rather than this executor (see the branch-behaviour row below).
    So this row is short two real executors plus executed-test proof — not thirteen.

- [ ] Branch behavior is real, not only represented in JSON.
  - Condition steps evaluate configured fields against a real runtime context.
  - True/false branches execute deterministically.
  - Branch decisions are visible in run detail.
  - Bad condition expressions fail safely and record actionable errors.
  - Progress: dry-run/manual runtime evaluates `condition` and `crm.control.if`, records branch decisions, and records failed condition issues; live event execution proof is still open.

- [ ] Trigger sources are connected to live CRM events.
  - List joined.
  - Tag added.
  - Form submitted.
  - Contact created/updated.
  - Deal stage changed.
  - Calendar booking created.
  - Payment or checkout completed.
  - Webhook received.
  - Manual trigger.
  - Scheduled trigger.
  - Platform event trigger.
  - Decomposed 2026-08-03 into `crm-workflow-runtime-capability-gaps-2026-08-03.md` §1 (trigger coverage, sms/email reply callers, `form_submitted`, and the `delay`/`wait_for_event` scheduler). Do the work there; keep this row as the parent and close it only when §1 is green.

- [ ] Publish creates a deployable workflow version.
  - Version snapshot includes definition, compiled plan, schema version, source, operator, organization, workspace, and publish timestamp.
  - Publishing an invalid workflow is impossible from both UI and backend.
  - Restoring a version creates a draft and does not silently overwrite active production behavior.

- [ ] Run history reflects execution, not just publish activity.
  - Publish may still create an audit run or event, but it must be distinct from execution runs.
  - Run list shows status, target count, completed count, failed count, started/completed time, trigger, version, and last failed step.
  - Run detail shows step timeline and side effects.
  - Failed runs can be retried where safe.
  - Progress: dry-run/manual runs now write execution rows with step details; run list still lacks target counts, retry, replay, and live event execution proof.

- [ ] Dry-run/test-run mode exists before production activation.
  - User can run the workflow against a selected sample contact or fixture context.
  - Dry-run shows branch decisions and planned side effects without sending emails/SMS/webhooks.
  - Dry-run output can be attached to publish review.
  - Progress: backend endpoint and Solid UI control exist; browser and authenticated endpoint proof are still required.

- [ ] AI/model nodes are backend-owned.
  - Use the model registry/gateway described in `apps/crm-tool/scrolls/research/hugging-face-model-integration-recommendations.md`.
  - Do not expose Hugging Face tokens or arbitrary model IDs to the frontend.
  - AI outputs require review before writing to CRM records when policy requires it.
  - Prompt, model ID, output, cost, operator, workspace, and artifact IDs are audited.
  - Progress: backend validation requires AI output fields for executable workflows; model gateway execution/audit is still open.

- [ ] Integration and MCP nodes are policy-gated.
  - Credentials are looked up server-side by provider/workspace scope.
  - Secrets are never persisted in workflow definitions.
  - Webhooks validate URL policy, timeout, retries, and failure behavior.
  - MCP calls require allowlisted servers/tools.
  - Progress: backend validation rejects non-HTTPS webhooks for executable workflows and requires MCP tool names; credential lookup, allowlist enforcement, timeout, retries, and failure policy are still open.

- [x] Schema ownership is synced. **(Done 2026-07-27)**
  - App-owned schema packs include the tables needed by workflow builder persistence.
  - Backend migrations currently include `crm_automation_versions` and `crm_automation_runs`; app schema docs should also document them.
  - `crm_automations.definition_json` shape is documented with required step IDs, trigger shape, nested branches, and compiled-plan expectations.
  - Progress: closed — app schema packs carry the version/run tables, `schema-catalog.md` documents them, and the definition JSON contract documentation is in place.
  - Evidence: independently verified 2026-07-27. Root cause fixed in the generator, not by hand-editing SQL:
    `apps/crm-app/scripts/generate-postgres-schema-pack.mjs` now carries the V92
    (`V92__add_crm_automation_versions_and_runs.sql`) entry in `mirroredSchemaSources` (line 178), emitting
    `3002_crm_031_crm_automation_versions_and_runs.sql` plus the companion `3002_crm_032_crm_automation_rls.sql`
    (RLS for both tenant-scoped tables, which V92 ships without). Re-ran the documented
    `bun run --cwd apps/crm-app schema:postgres` as a verifier: `md5sum -c` over all 50 files in
    `apps/crm-app/db/postgres-schema` and `libraries/artifacts/schema-packs/crm/postgres` returned zero
    mismatches — the checked-in output is generator-produced and idempotent, not hand-written; `diff -q` between
    the app fragment and the libraries mirror is identical. All four `crm_automation*` tables that exist in the
    backend migration lane (`crm_automations`, `crm_automation_templates`, `crm_automation_versions`,
    `crm_automation_runs`) are now in `schema-catalog.md` (lines 779, 796, 1736, 1751, same in the mirror) and in
    the concatenated `3002_crm_999_crm-schema-pack.sql` (line 45705+). Contract doc
    `apps/crm-app/db/postgres-schema/crm-automation-definition-contract.md` cross-checked against the Kotlin it
    cites: its 31-trigger catalog matches `allowedTriggers` in `CrmAutomationRuntime.kt:7` exactly, required
    per-step config maps to `requiredCoreFields` (:41), unique-step-id and nested `trueSteps`/`falseSteps` shape
    are specified, and the compiled-plan section matches `buildVersionSnapshot` in
    `PostgresCrmAutomationRepository.kt:1419` field-for-field (`automationId`, `triggerType`, `status`,
    `stepCount`, `schemaVersion: 1`, `source`, `operator`). No boundary violation: the generator reads a
    `services/**` migration at build time (a file read, not an import), identically to its ten sibling fragments.

## P1 Finish Criteria

- [ ] Builder UX is production-polished.
  - Decide whether Solid path editor is enough for launch or whether a graph/canvas editor is required. **Settled by ADR 2026-08-03 — not a task.**
  - If a graph editor is required, use the App Shell graph conversion helpers but expand the node catalog to the full CRM step catalog. **Moot by that ADR.**
  - Add keyboard-efficient editing for repeated step configuration. **Implemented (narrow) 2026-08-03.**
  - Add clear unsaved-change prompts on navigation. **Implemented 2026-08-03.**
  - Add searchable step categories with source badges. **Pre-existing; test coverage added 2026-08-03.**
  - Add inline validation beside the exact broken field. **Implemented 2026-08-03.**
  - Progress (2026-08-03) — **all six sub-bullets are now addressed; the row still does not close, on
    proof-lane grounds only.** Sub-bullets 1-2 are settled by
    `.agents/Scrolls/architecture/adrs/adr-2026-08-03-crm-workflow-editor-ownership.md` (React
    `WorkflowBuilder.tsx` is the single CRM editor; no new graph editor required, so parity is moot).
    - **Inline field validation:** schema-backed steps already had it; the gap was the ~11 hardcoded
      core step types. Added `mapValidationIssuesToStepFields` / `buildFieldErrorsByStep` to
      `logic/automationWorkspace.ts`, re-projecting the **existing** path-addressed
      `AutomationValidationIssue[]` (the same ones the publish-readiness banner shows — no second
      validation pass) onto `{stepId, field}`, nested branches included. Wired through a new
      `fieldErrors` prop into `StepConfigPanel` and the already-present-but-unused `FieldGroup error=`.
      *Declared caveat:* several core steps ship an empty required field in `defaultConfig`
      (`send_sms.message`, tag/list fields, `wait_for_event.event`), so those now show red the moment a
      step is dropped. That is the banner's existing message relocated beside the field, not a new
      defect — but it will look loud in a visual review. Also `crm.control.switch` renders `matchValue`
      while the shared validator keys the message under `value`; worked around by reading both, the
      underlying validator quirk deliberately left alone.
    - **Unsaved-change prompts:** `beforeunload` plus a `requestClose()` confirm gate on Back, Cancel,
      and the Escape hotkey (all three previously called `onClose()` unguarded). Dirtiness is a
      **value-based diff** against a snapshot taken at load, deliberately *not* the pre-existing
      `hasChanges` edit-latch — that latch stays `true` even after `undo` restores the original, so
      reusing it would prompt on a draft that does not actually differ. The row's own wording
      ("differs from the loaded automation") is why the real diff was built.
    - **Keyboard editing (narrow, by choice):** `mod+d` duplicate via the existing `useHotkey` pattern,
      matching the repo convention in `deck-creation.tsx` / `landing-page-builder`. Copy/paste across
      step types and multi-select were judged too speculative to invent without a UX spec.
      *Self-caught regression:* the extracted `duplicateStep` initially searched only the top-level
      `steps` array, so duplicating a step nested in an If/Else branch silently no-opped; rewritten to
      recurse and insert into the correct branch array.
    - **Palette search/badges** already existed at checkpoint `6d395f2d3`; the inline filter predicate
      was extracted into a pure, tested `filterPaletteSteps` in `config.ts`. The deliberate exclusion
      of `status: "planned"` events remains untouched and still test-covered.
    - Verified (conductor-run): guard suites + new tests → **42 pass / 0 fail / 174 expect()**, with
      `WorkflowBuilder.canvas-render` (incl. branch preservation) and the fabricator regression guard
      both green **before and after** these edits. `check-types` exit 0. Lint clean in the touched
      logic files; the agent found and fixed one issue it introduced (`noAssignInExpressions`).
  - **Why it does not close:** "production-polished" is a quality claim and **every** statement above is
    source/test-level. There is no browser proof in this lane — the local-dev proof lane is down on the
    React dual-instance hydration crash (see the Companies L14 row). Inline-error rendering, `mod+d`
    collision behaviour, and the confirm-dialog UX are reasoned from source, never observed.
    **This row becomes closable as soon as that hydration crash is fixed** — it needs a visual pass, not
    more implementation.

- [ ] Version and run UX is operationally useful.
  - Compare versions. **Shipped 2026-08-03 (summary-level).**
  - Label production/live version. **Shipped 2026-08-03 as "Latest published" — see caveat.**
  - Show who published/restored a version. **Blocked — two different blockers.**
  - Show run timeline by step. **Already existed; extended 2026-08-03.**
  - Support cancel/retry/replay where backend policy allows it. **Deliberately not built — see below.**
  - Link runs to source contacts, entities, service runs, and generated artifacts. **Half shipped.**
  - Progress (2026-08-03) — **3 of 6 sub-bullets now shipped; the row cannot close on the other 3.**
    - **Compare versions:** new pure module `automation-version-diff.ts` (`diffAutomationVersions`,
      `selectLatestPublishedVersion`) wired into `WorkflowLifecyclePanel.tsx` behind a Compare toggle
      (max 2 selections). It is **summary-level only** — step count, status, summary, publishedAt.
      Step-level diff is impossible without a Kotlin change: `FrontendAutomationVersionSummary`
      (`AirtableFrontendModels.kt:1245`) carries `stepCount` but never `steps[]`. The panel states this
      limitation in the UI instead of quietly showing an incomplete diff.
    - **Version label — deliberately "Latest published", NOT "Live"/"Production".** DB readback showed
      `publishAutomation` forces `status="active"` on *every* published version row (both sampled rows
      are `active`), so `status` cannot distinguish the current live version from a historical one.
      True liveness is not derivable from this DTO, so the label does not claim it.
    - **Run timeline:** the per-step list already existed; added ordinal index and `step.path`
      (e.g. `steps[1].trueSteps[0]`, which locates a step inside a branch). Per-step **duration was
      deliberately omitted** — every step in a run shares one identical timestamp because evaluation is
      synchronous, so a duration column would read `0ms` forever and look broken.
    - **Run→source linking, half shipped:** `targetType`/`targetId` were already returned by `findRun`
      but never surfaced; they now render (e.g. "Target: contact · contact-solar-1") with no backend
      change. Service-run and generated-artifact linking is **not fabricable** — no such fields exist
      anywhere in `FrontendAutomationRunSummaryJson`.
    - Bonus: `emittedEvents`/`sideEffects` were already on the TS type and returned by the API but
      never rendered; they now show in run detail.
    - Verified (conductor-run): `bun test automation-version-diff.test.ts` → **7 pass / 0 fail /
      17 expect()**; `check-types` exit 0; lint clean in the three touched files.
  - **Why the row cannot close — the remaining 3 are not "more UI work":**
    - *Publisher attribution* is a plumbing gap: `snapshot_json.operator` **is** captured at publish
      (confirmed by readback — present on one sampled row, absent on the other, so it is sparse), but
      `listVersions` (`PostgresCrmAutomationRepository.kt:210-236`) discards it and the DTO has no
      field for it. Needs Kotlin.
    - *Restorer attribution* is worse than plumbing: `restoreVersion`
      (`PostgresCrmAutomationRepository.kt:243-293`) writes **no version row and no run row at all**, so
      who-restored-what is never persisted anywhere. Needs backend design, not a DTO field.
    - *Service-run/artifact links* have no persisted fields to expose.
  - **Correction to a previously recorded fact — cancel/retry endpoints now exist.** Earlier this
    session it was recorded that the backend has no queued/running/cancellable states. That is now
    **out of date**: `AirtableCrmFrontendController.kt:211,222` expose `retryRun`/`cancelRun` with a
    queued→running→terminal state machine. **But it is uncommitted WIP from a concurrent lane** and
    unverifiable here (gradle contention). Reading it: `runTrackedAutomation` transitions
    queued→running→terminal inside a single synchronous `dataSource.connection.use` block, so cancel
    has **no reachable window** and would 400 on every press; `retryRun` requires `status=="failed"`,
    which never occurs — live readback shows `completed | 4` and nothing else. So building UI against
    it today would produce controls that cannot work. Re-check this sub-bullet if that Kotlin lands.

- [ ] Templates become live CRM-owned records.
  - ~~Solid builder currently imports `automationTemplates` from mock data.~~ **Done 2026-08-03.**
  - Templates should come from backend `crm_automation_templates`. **Read path wired 2026-08-03; table is still empty.**
  - Template creation, update, review, and deprecation need owner/workspace metadata. **Still open — no write API exists.**
  - Progress (2026-08-03) — **sub-bullet 1 closed, row stays open on 2 and 3.** The mock import is gone:
    `SolidWorkflowBuilder.solid.tsx` no longer imports `automationTemplates` from
    `@crm/features/growth/data/mock-automations` (conductor-verified: `grep mock-automations` on that
    file returns no match). It now takes `automationTemplates` as a prop, threaded from the **existing**
    real backend read path — `AutomationsSolidPage.tsx:37` destructures `automationTemplates` from
    `useGrowthData()` (the same `PostgresCrmFrontendRepository.loadAutomationTemplates()` →
    `context.tsx` chain `AutomationsPage.tsx` already used) and passes it at `:238` through
    `SolidWorkflowBuilderBridge`. No new data channel was invented.
    With the table at 0 rows the gallery now renders an explicit "No CRM templates yet" empty state
    (`:1179`) with a "Start from a blank canvas" action, rather than silently falling back to the mock
    list — that fallback would have recreated this exact defect in a harder-to-see form.
    Verified: `check-types` exit 0, `lint` clean **in the three touched files** (repo-wide findings are
    pre-existing and unrelated).
    **Why the row is NOT flipped:** "templates become live CRM-owned records" is not yet true.
    `crm_automation_templates` holds **0 rows**, so the swap moves this from *wrong data source* to
    *correct source, currently empty*. Newly found and worth scheduling with the seeding work: there is
    **no template write/publish API at all** (`rg` over `automations-api.ts` / `useGrowthMutations.ts`),
    so sub-bullet 3's creation/update/review/deprecation lifecycle has no backend to hang off — seeding
    alone will not close this row.
    **Decomposed 2026-08-03** into `crm-workflow-runtime-capability-gaps-2026-08-03.md` §2 (write path,
    publish/deprecate transitions, API surface, validation parity, live row-count verification,
    seeding, mock retirement). Do the work there; this row is the parent.
    **Type-coverage caveat, stated precisely:** `check-types` exit 0 covers `AutomationsSolidPage.tsx`
    only. `SolidWorkflowBuilder.solid.tsx` and `SolidWorkflowBuilderBridge.tsx` both carry pre-existing
    `@ts-nocheck` (the file is parked behind `isSolidAutomationStudioEnabled()`), so the new prop and
    JSX in them are **not** type-checked. That was true before this change and is unchanged by it, but
    exit 0 must not be read as covering them. The empty state was never rendered — no dev server in
    that lane — so its visual/interaction correctness is inferred from source, not observed.

- [ ] Workflow analytics are based on real runs.
  - `contactsEntered`, `contactsCompleted`, throughput, completion rate, failure rate, and branch drop-off should derive from persisted execution data.
  - Analytics should not rely on static seed values or manually carried counters.
  - **Partially implemented 2026-08-03 — and this row is NOT a duplicate of
    `crm-builders-workflows-checklist-2026-07-10.md:24`, contrary to an earlier triage.** That sibling
    row (now closed) covered the **per-step** surface: `getStepAnalytics()` is gone and per-step
    entered/completed/failed/rate/branch-split now derive from persisted `crm_automation_runs` detail.
    **This row is broader and its own literal fields are still fabricated.** `contactsEntered` and
    `contactsCompleted` at the **automation** level remain hardcoded seed values —
    `apps/crm-app/src/features/growth/data/mock-automations.ts:89` (`contactsEntered: 4521,
    contactsCompleted: 3892`, and siblings), conductor-verified. They are consumed by
    `AutomationsPage.tsx:190-205`, `pages/automations/components.tsx:259-265,603,658-705`, and
    `logic/automationWorkspace.ts:105-171`, where the completion-rate and throughput-per-day maths are
    built directly on those literals. So the row's second sub-bullet ("should not rely on static seed
    values") is still false at the automation level.
    Remaining work to close: replace the automation-level counters with run-derived aggregates, or
    split that surface into its own row. Do not close this by pointing at the per-step work.
    **Split done 2026-08-03** — the automation-level surface is now decomposed into
    `crm-workflow-runtime-capability-gaps-2026-08-03.md` §4 (derive from `crm_automation_runs`, decide
    the fate of `analytics_json`, repoint the three consuming call sites, honest zero-run state, remove
    the seed literals). Do the work there; this row is the parent.
    **§4 executed later the same day — 13 of its 14 rows are now green, but this parent row stays
    OPEN on purpose.** What landed: run-derived counters via correlated subqueries over
    `crm_automation_runs` on all four backend read paths; `analytics_json` retired (no longer read or
    written, model deleted, column left pending a drop migration); a `runsSampled` sample-size field
    plus `measured`/`"unmeasured"` so a never-run automation stops reporting "Only 0% completion";
    the `createAutomationTrendData` seeded-RNG sparkline fabricator and the hardcoded "+12.4%"-style
    trend labels removed; the `4521/3892` seed literals zeroed; 11 new regressions (127 pass total).
    **Why this row is NOT flipped:** the backend compiles clean (`BUILD SUCCESSFUL`, `GRADLE_EXIT=0`,
    zero errors, after three environmental failures — stale KSP artifact, daemon lock, then
    `OutOfMemoryError` against the 2 GB `-Xmx` pin; the passing run needed
    `-Dorg.gradle.jvmargs="-Xmx10g"`), but **no database was available, so the new SQL has never
    executed against Postgres** — and a Kotlin compile does not validate a query string. Frontend is
    type-checked with 127 passing tests. Close this row only after the run-derived counters are seen
    working against a real tenant; see that checklist's "Proof limits".

- [ ] App Shell builder route is reconciled.
  - `/tools/workflow-builder` should either be documented as platform-only or become a first-class CRM editor target.
  - Its graph catalog currently covers a small set of nodes and must map to CRM `STEP_TYPES` before it is considered equivalent.
  - Its save/publish/version/run helpers should be covered by runtime browser proof against `/backend/crm/automations`.

## P2 Finish Criteria

- [ ] Add workflow import/export.
- [ ] Add reusable subflows.
- [ ] Add workflow simulation over a batch of sample CRM records.
- [ ] Add AI-assisted workflow generation from plain-language goals.
- [ ] Add workflow lint rules for overmessaging, missing exits, missing suppression checks, and costly AI use.
- [ ] Add workflow marketplace/gallery for common CRM motions.

## Required Proof

- [x] Unit tests pass for CRM workflow logic.
  - `bun run --cwd apps/crm-tool/src/app test`
  - Targeted coverage: `automationWorkspace.test.ts`, `config.test.ts`, `schema-step-validation.test.ts`, `automations-solid-route.test.ts`.
  - 2026-08-01 evidence: focused workflow UI logic tests passed 45/45.

- [ ] Backend repository/controller tests cover persistence.
  - Create/update/delete.
  - Publish/version snapshot.
  - Restore.
  - Run list/detail.
  - Status validation.
  - Workspace/org scoping.

- [ ] Runtime endpoint proof exists.
  - Authenticated `GET /backend/crm`.
  - Authenticated create/update automation.
  - Authenticated publish automation.
  - Authenticated list versions.
  - Authenticated restore version.
  - Authenticated trigger/dry-run/execute workflow.
  - Authenticated run list/detail after real execution.

- [ ] Database proof exists.
  - Non-zero `crm_automations`.
  - Version row created in `crm_automation_versions`.
  - Execution row created in `crm_automation_runs`.
  - Per-step execution details persisted if added as a new table or JSON field.
  - Rows are scoped to the active organization/workspace.

- [ ] Browser proof exists.
  - Open `/crm/automations`.
  - Create a workflow.
  - Edit in `/crm/automations/solid`.
  - Add at least one branch.
  - Save draft.
  - Reload and confirm persisted draft.
  - Publish.
  - Confirm version appears.
  - Trigger or dry-run workflow.
  - Confirm run detail appears.
  - Restore previous version.

- [x] Full CRM readiness gate remains green after workflow-builder changes.
  - `bun run quality:crm-e2e`
  - 2026-08-01 evidence: `bun run --cwd apps/crm-app test:readiness` passed 100/100 tests (3,874 assertions).

## Evidence Reviewed

- `apps/crm-tool/src/features/growth/pages/AutomationsPage.tsx`
- `apps/crm-tool/src/features/growth/pages/AutomationsSolidPage.tsx`
- `apps/crm-tool/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx`
- `apps/crm-tool/src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx`
- `apps/crm-tool/src/features/growth/components/WorkflowBuilder/config.ts`
- `apps/crm-tool/src/features/growth/logic/automationWorkspace.ts`
- `apps/crm-tool/src/features/crm-core/automations-api.ts`
- `apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendController.kt`
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmAutomationRepository.kt`
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmAutomationRuntime.kt`
- `services/chat/chat-gateway/src/main/resources/db/migration/V92__add_crm_automation_versions_and_runs.sql`
- `services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmAutomationRepositoryTest.kt`

## Suggested Implementation Order

1. Declare Solid builder as the production CRM editor and hide legacy builder modes from production.
2. Add backend validation for definitions, publish readiness, and status transitions.
3. Sync CRM app schema docs with automation versions and runs.
4. Add dry-run/test-run endpoint and UI.
5. Add real workflow execution runner for manual and event-triggered runs.
6. Add core step executors.
7. Add per-step run detail persistence and UI.
8. Connect analytics to execution rows.
9. Add AI/model gateway nodes.
10. Add browser and endpoint proof to `quality:crm-e2e` or a dedicated CRM workflow-builder gate.
