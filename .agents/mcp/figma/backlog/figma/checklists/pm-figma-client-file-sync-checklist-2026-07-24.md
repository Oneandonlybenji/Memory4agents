# PM app ⇄ Figma client-file sync — checklist (2026-07-24)

**Goal:** let the project-management app sync Figma files *per client* — attach,
enumerate, and keep in sync a client's Figma files through the existing
backend-mediated collaboration integration (contract → Kotlin backend → thin app
route → UI). Token stays behind `secret_ref`, never app-reachable.

**Chosen path:** Option A from the assessment — add `client` as a 5th anchor on
`project_collaboration_external_object_links`, and implement the
contract-declared-but-missing `files/search` / `files/attach` / sync handlers.
(Option B — client-scoped `integration_accounts` — is the fallback if each
client brings their own Figma team; revisit at Phase 3 if so.)

**Source assessment:** `.agents/mcp/figma/backlog/figma/from-reports/FIGMA_SYNC_PM_CLIENTS_AND_CREATIVE_LIBRARY_ASSESSMENT_2026-07-24.md`
**Continues:** `.agents/mcp/figma/backlog/figma/checklists/projects-figma-comments-integration-checklist-2026-07-12.md` (Phases 1–5 ✅ there; its "Follow-ups" section is absorbed into Phases 4–5 here — do not duplicate work in that file).
**Sibling:** `.agents/mcp/figma/backlog/figma/checklists/creative-figma-library-sync-checklist-2026-07-24.md`

## Ground truth (verified 2026-07-24)
- App: `apps/project-management-app` (status `transitional`, `profile:projects`; route files are `route.next.ts`).
- Contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts` — Figma provider already declares `figma-file`/`figma-frame`/`figma-version` object types, file/frame-search + attach + sync policies and builders. **No Kotlin handler exists** for `files/search`, `files/attach`, `proofing-snapshots`, `sync`, `webhooks` — policy tests assert constants, not handlers.
- Backend: `services/project-management/project-mangement-service/projects/` (compiles into chat-gateway via `srcDirs`; keep the `project-mangement-service` typo — ADR'd). `ProjectsCollaborationController.kt` has Figma OAuth start/callback/revoke + comments only. Generic feature CRUD at L898–955 can create `external-object-link` rows today.
- Storage: `project_collaboration_external_object_links` (V168) — anchors project/task/doc/approval; **no client anchor exists anywhere in PM**. `external_object_type` has no CHECK constraint (new types need no migration). Unique index `(org, workspace, provider, external_object_type, external_object_id)` = one file link per workspace.
- Clients today: loose `crm_company_refs_json` on projects/tasks (no FK); real entities are CRM `crm_companies` (`crm/V33`) and the agency→sub-account hierarchy (`platform/V173`).
- Credential rule (3-layer enforced): `secret_ref` only — DB CHECK, `rejectCredentialJsonKeys`, UI test. Runbook: `.agents/apps/PMscrolls/runbooks/PROJECT_MANAGEMENT_INTEGRATION_CREDENTIAL_STORAGE.md`.
- **Reality:** all PM Figma features are mocked ("no live Figma API call is claimed"); live = ops-gated `secret_ref` provisioning.

## Phase 0 — Decisions (before any code)
- [ ] Decide the client identity: `crm_company_id` (CRM company) vs sub-account `organization_id` (agency hierarchy). Default: `crm_company_id uuid`, matching how PM already points at CRM.
- [ ] Decide fan-out: is one client file ever also linked to multiple projects? If yes, plan the unique-index relaxation / fan-out table in Phase 1 rather than discovering the collision later.
- [ ] Confirm Option A vs Option B (per-client Figma teams ⇒ B: anchor on `integration_accounts` instead).

## Phase 1 — Schema (db-change skill first)
- [ ] New Flyway migration in `services/chat/chat-gateway/src/main/resources/db/migration/project-management/` adding `crm_company_id uuid` (nullable) to `project_collaboration_external_object_links` + partial index on it.
- [ ] Handle the unique-index decision from Phase 0 in the same migration.
- [ ] Regenerate the mirror in `apps/project-management-app/db/postgres-schema/`.

## Phase 2 — Contract layer (TS, session-completable)
- [ ] Add `"client"` to the Figma search-surface union + `clientId` field and `"missing-client-id"` blockedReason in `buildProjectsCollaborationFigmaFileFrameSearchRequest` / `...AttachRequest`.
- [ ] Add a `figma-file-list` sync-job builder (client-scoped enumeration request) mirroring the existing sync-policy shape.
- [ ] Extend `projects-figma-integration-policy.test.ts` with client-anchor cases; `bun test` in app + contracts package.

## Phase 3 — Backend Kotlin (scaffold now, live call gated)
- [ ] Add `"client"` to `ownership("external-object-link", …)` anchor list in `ProjectsCollaborationModels.kt` (~L63).
- [ ] Implement `@Post("/integrations/figma/files/search")` and `/files/attach` in `ProjectsCollaborationController.kt`, mirroring the comments-endpoint pattern; resolve credential via `secret_ref` (reuse `FigmaCommentsClient` token resolution — consider extracting a shared `FigmaClient`).
- [ ] Implement a `figma/sync` job worker: enumerate the client's linked files (`GET /v1/files/:key/meta` + project/team file listing), upsert `external_object_links` rows, record progress in `integration_sync_jobs` (`cursor_json`) + `integration_sync_events`.
- [ ] Repository plumbing: client-scoped link queries (`crm_company_id` filter).
- [ ] **GATED:** actual outbound `api.figma.com` calls behind provisioned `secret_ref`. Until then keep the honest `live=false`/`mode=gated` 200 shape.
- [ ] KSP compile (~16 min) or confirm in CI — was never run for the comments slice either.

## Phase 4 — Thin app routes (hold NO token)
- [ ] `src/app/api/collaboration/figma/files/route.next.ts` — GET (client's synced file list) + POST (attach), forwarding to the backend (mirror the comments pass-through: auth/cookie/csrf headers, `runtime="nodejs"`, `dynamic="force-dynamic"`).
- [ ] Wire `handleLinkFile` in the UI to the real attach route (absorbs the 07-12 checklist's follow-up TODO).

## Phase 5 — UI
- [ ] Client-files panel: list a client's synced Figma files (name, thumbnail, last-synced, sync_status) with attach/detach; mount under the Figma Proofing card on `/projects/integrations` and/or the project detail view filtered by the project's `crm_company_refs_json`.
- [ ] Generalize `FigmaCommentsPanel.tsx` to accept a client anchor + real `workspaceId`/`fileKey` (absorbs the 07-12 follow-up; drops the hardcoded demo `projectId`).
- [ ] Align gated empty-state with the backend `live=false` response ("not live yet", not an empty list).
- [ ] DS tokens only, dark-mode + a11y.

## Phase 6 — Ops gate (human)
- [ ] Provision Figma PAT/OAuth token into the platform secret store; create `integration_accounts` row(s) with `secret_ref`.
- [ ] Webhook registration (`file-updated`, `version-created`) per `PROJECTS_COLLABORATION_WEBHOOK_VERIFICATION_POLICIES` (verification-token mode, `x-figma-token` header, dead-letter on failure).

## Verify
- [ ] `bun run lint` + `check-types` (app + contracts), `bun test` for policy tests, `security:secrets` clean.
- [ ] Migration guard: never edit an applied migration; new V-file only.
- [ ] Runtime proof once live: attach a real client file, run a sync job, screenshot the panel.

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: apps/, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
