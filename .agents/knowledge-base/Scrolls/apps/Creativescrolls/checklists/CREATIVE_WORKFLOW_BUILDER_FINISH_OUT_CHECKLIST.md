# Creative Workflow Builder Finish-Out Checklist

Status date: 2026-06-06

Owner scope: Creative landing-page builder, App Shell workflow builder, CRM automation runtime.

Purpose: provide the canonical goal-mode checklist for finishing the production Creative builder surface, the App Shell automation canvas, and the CRM workflow runtime without turning App Shell into a second landing-page builder.

## Scope Boundaries

- Creative remains the production landing-page builder and publishing surface.
- App Shell workflow builder orchestrates automation records, including Creative records, but does not own landing-page builder payloads.
- CRM automations remain the executable workflow runtime, with compiled `steps` as the runtime payload.
- Real DNS, Cloudflare, certificate, and production-domain proof remains blocked until credentials and a test domain are available.

## Status Key

- [x] Completed and backed by source or focused verification evidence.
- [ ] Required before this finish-out can be called complete.
- [ ] [verify] Source exists or partial implementation exists, but browser/runtime/staging proof is still required.
- [ ] [blocked] Needs external infrastructure, credentials, DNS, deployment access, or provider setup.

## Current Verdict

- [ ] Creative builder save/reopen/duplicate/publish/unpublish/live-view is browser-proven.
- [ ] Workflow canvas save/publish/restore/run-detail is browser-proven.
- [ ] Creative workflow nodes reference Creative records without duplicating builder payloads.
- [ ] Tenant, permission, asset, domain, and telemetry safety are proven.

## Gate 1: Creative Builder Production Flow

- [ ] Save and reopen a backend-backed landing-page project.
- [ ] Duplicate/edit/view routes deep-link to real project records.
- [ ] Draft, preview, and published asset URLs resolve correctly.
- [ ] Publish, republish, unpublish, domain add/remove/verify show source-backed state.
- [ ] Public renderer matches builder output for launch-critical sections.
- [ ] Tenant A cannot read/mutate Tenant B projects, assets, publish records, or domains.
- [ ] [blocked] Real DNS, certificate, Cloudflare, and production custom-domain proof is complete.

## Gate 2: Workflow Canvas Production Flow

- [ ] Replace first-pass DOM/SVG graph with React Flow/ELK canvas.
- [x] Add Zod validation for `WorkflowEditorGraph`.
- [x] Persist optional `editorGraph` JSON on CRM automations and version snapshots.
- [x] Keep compiled `steps` as executable runtime payload.
- [ ] [verify] Restore versions with correct nodes, edges, viewport, inspector config, and compiled steps.
- [x] Run detail highlights matching canvas nodes.

## Gate 3: Creative Workflow Nodes

- [x] Add Creative triggers for submit, approve, landing-page create, publish, domain verify, and asset upload.
- [x] Add Creative actions for create/update project, attach asset, publish/republish/unpublish, review, and approve.
- [x] Add Creative conditions for publish status, domain status, approval status, and asset availability.
- [x] Node configs store stable IDs only, not tenant content or raw payloads.
- [x] Backend validation rejects unsupported node types and cross-tenant Creative refs.

## Gate 4: UX And Controls

- [x] Palette drag/drop, connect, disconnect, delete, duplicate, rename.
- [x] Inspector editing with WA-AAS UI controls.
- [x] Auto-layout, fit-view, zoom controls, minimap.
- [x] Undo/redo and save shortcut.
- [x] Diagnostics JSON tab kept for one release cycle.
- [x] Readiness panel shows graph, publish, permission, and Creative-ref blockers.

## Gate 5: Verification

- [x] Creative app type-check passes.
- [x] Creative focused builder tests pass.
- [x] Public UI renderer tests pass.
- [x] App Shell type-check passes.
- [x] Workflow-builder unit tests pass.
- [x] Backend CRM automation graph tests pass.
- [x] Backend Creative access/tenant tests pass.
- [ ] Playwright proves Creative builder end to end.
- [ ] Playwright proves workflow canvas end to end.

## Progress Evidence

### 2026-06-06

- [x] Added exported Zod schemas for `WorkflowEditorGraph`, graph nodes, and graph edges in `apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`.
- [x] Wired schema validation into `validateWorkflowGraph`, so malformed graph shape is reported in the publish readiness path before save or publish.
- [x] Added focused unit coverage for the schema contract in `apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts`.
- [x] `bun test apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` exited 0 with 11 passing tests.
- [x] Superseded: an earlier `bun run --cwd apps/app-shell-next/src/app check-types` run failed on App Shell type issues, but the later run recorded below exits 0.
- [x] Added Creative trigger/action/condition node contracts to the App Shell workflow builder palette and backend CRM automation runtime allowlist. The covered trigger types are `creative_submitted`, `creative_approved`, `creative_landing_page_created`, `creative_landing_page_published`, `creative_domain_verified`, and `creative_asset_uploaded`.
- [x] Creative action and condition configs use stable IDs/status fields such as `projectId`, `assetId`, `domainId`, `approvalId`, `reviewerId`, `operator`, and `value`; the focused App Shell unit test asserts no raw `payload` or `html` config is introduced for the publish node.
- [x] `bun test apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` exited 0 with 12 passing tests after adding Creative node contract coverage.
- [x] `./gradlew test --tests chat.gateway.integrations.airtable.frontend.PostgresCrmAutomationRepositoryTest -x :app-shell:test` exited 0 from `services/chat/chat-gateway`, proving the backend accepts supported Creative workflow trigger/action/condition nodes and rejects an unsupported raw-payload Creative step type.
- [x] Added tenant-scoped Creative reference validation in `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmAutomationRepository.kt`: save/publish/activate/run now check Creative landing-page projects, project domains, asset UUIDs, and approval UUIDs against the session organization/workspace before writing, activating, or executing CRM automations.
- [x] Added focused repository coverage in `services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmAutomationRepositoryTest.kt` for valid tenant-owned Creative refs and rejected cross-tenant/missing project, domain, asset, and approval refs before `crm_automations` writes.
- [x] Superseded: sandboxed Gradle runs failed before compilation because Gradle could not determine a usable wildcard IP in this WSL/Docker bind-mount environment; the escalated focused backend run below exits 0.
- [x] Added optional `editorGraph` persistence to `FrontendAutomation` and `FrontendAutomationDefinitionJson`; CRM automation writes now store the graph in `definition_json`, read paths hydrate it back, and publish snapshots inherit it through the `FrontendAutomation` snapshot object.
- [x] App Shell workflow builder save/publish payloads now include the current `editorGraph` while keeping compiled `steps` as the executable runtime payload. Existing automations without `editorGraph` still open by deriving a graph from `steps`.
- [x] Compiled `steps` remain authoritative for CRM runtime execution: App Shell still serializes `workflowGraphToSteps(editorGraph)` into `steps`, and backend run/publish tests execute and summarize automation steps from `FrontendAutomation.steps`.
- [x] `bun test apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` exited 0 with 13 passing tests after adding persisted-graph hydration coverage.
- [x] Added run-detail step status mapping in `apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`; selected run details now key `steps[].stepId` back to matching canvas node ids and display completed/failed/skipped badges plus branch and issue summaries on those nodes.
- [x] `bun test apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` exited 0 with 14 passing tests and 50 assertions after adding `buildRunStepStatusMap` coverage for canvas-node highlighting.
- [x] Added explicit workflow-canvas connect/disconnect helpers and inspector controls in `apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`; palette drag/drop, node movement, delete, duplicate, label rename, and handle-specific next/true/false connection editing are now source-backed.
- [x] `bun test apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` exited 0 with 15 passing tests and 54 assertions after adding connect/disconnect coverage.
- [x] Added deterministic canvas auto-layout, fit-view viewport calculation, zoom controls, and a minimap to `apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`. The canvas now persists viewport zoom/framing through `editorGraph.viewport` instead of leaving the viewport field unused.
- [x] `bun test apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` exited 0 with 16 passing tests and 63 assertions after adding auto-layout, fit-view, zoom, and graph-bounds coverage.
- [x] Added workflow graph undo/redo history with toolbar controls plus `Ctrl/Cmd+Z`, `Ctrl/Cmd+Shift+Z`, and `Ctrl/Cmd+S` handling in `apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`.
- [x] `bun test apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` exited 0 with 17 passing tests and 68 assertions after adding undo/redo history coverage.
- [x] Added a retained Diagnostics tab for compiled steps JSON in `apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`; the builder tab remains the default surface while diagnostics stays available for the release-cycle fallback.
- [x] Added categorized readiness sections for publish, graph, permission/backend availability, and Creative reference blockers. Creative nodes now surface missing `projectId`, `domainId`, `assetId`, and `approvalId` refs before publish, and backend Creative-ref validation errors are grouped into the Creative readiness section.
- [x] `bun test apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` exited 0 with 18 passing tests and 74 assertions after adding diagnostics/readiness helper coverage.
- [x] Replaced the workflow inspector's native label/type/config fields, connection target selector, and inspector icon buttons with `@wa-aas/ui` `Label`, `Input`, `Textarea`, `Select`, and `Button` primitives in `apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`.
- [x] `bun test apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` exited 0 with 18 passing tests and 74 assertions after the WA-AAS UI inspector control migration.
- [x] `bun run --cwd apps/app-shell-next/src/app check-types` exited 0 after the workflow-builder updates and test matcher type fix.
- [x] `services/chat/chat-gateway/gradlew -p services/chat/chat-gateway test --tests chat.gateway.integrations.airtable.frontend.PostgresCrmAutomationRepositoryTest -x :app-shell:test` exited 0 outside the sandbox, proving the backend CRM automation graph and Creative tenant-reference validation tests pass.
- [x] `./gradlew test --tests chat.gateway.integrations.airtable.frontend.PostgresCrmAutomationRepositoryTest -x :app-shell:test` exited 0 from `services/chat/chat-gateway` after adding backend assertions that `definition_json` and version snapshot JSON include `editorGraph`.
- [x] `bun run --cwd apps/creative-app/src/app check-types` exited 0.
- [x] Focused Creative builder/public renderer suite exited 0: `bun test apps/creative-app/src/app/builder-*.test.ts apps/creative-app/src/app/*builder*.smoke.test.ts apps/creative-app/src/app/landing-page-*.test.ts apps/creative-app/src/app/landing-page-*.smoke.test.ts apps/creative-app/src/app/publish-dropdown.smoke.test.ts apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/*.test.ts apps/creative-app/src/app/features/landing-page-builder/components/builder/templates.test.ts` passed 79 tests with 427 assertions.
- [ ] [verify] Browser/live restore proof remains open: unit and repository tests prove graph persistence and snapshot storage, but no Playwright run has proven restored versions reopen with the correct canvas layout in the browser.
- [ ] [verify] Extended `apps/app-shell-next/platform-ops/scripts/e2e/creative-publish.spec.ts` toward the missing Creative browser proof. The spec now attempts save/reopen/duplicate/edit/preview coverage, live-popup public content parity, and domain remove state.
- [ ] [blocked] `node_modules/.bin/playwright test -c apps/app-shell-next/platform-ops/scripts/testing/playwright.creative-publish.config.ts` could not be closed as proof in this turn. The first sandboxed run hit a Playwright worker Node heap OOM; direct dev-server startup then proved sandbox local binding is blocked with `listen EPERM: operation not permitted 127.0.0.1:3005`, so later runs required escalation.
- [ ] [verify] Escalated Creative Playwright reruns reached the browser, but the new save/reopen test currently fails before save because the toolbar `Page Name` textbox remains `E2E Publish Landing Page` after `fill("E2E Saved Builder Page")`. Do not mark Gate 1 or Creative Playwright proof complete until that browser interaction is fixed and the full Creative publish config exits 0.
