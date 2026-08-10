# Projects ⇄ Figma comments integration — checklist (2026-07-12)

**Goal:** let the project-management app read/write Figma comments for a linked
Figma file, extending the *existing backend-mediated* collaboration integration
(NOT an app-local raw-token proxy). Feed the classified/`@code` comment queue to
the design-change agent loop.

**Chosen path:** B — extend the backend integration (contract → Kotlin backend →
thin app route → UI panel → tests). Token stays behind `secret_ref`, never a raw
token in app-reachable state.

## Status (2026-07-12) — buildable slice DONE, live call ops-gated
- ✅ **Phase 1** contract layer (policy + 3 builders + `classifyFigmaComment` + `selectActionableFigmaComments`), typechecks clean.
- ✅ **Phase 2** policy tests — 17 pass / 0 fail (independently re-run); no contract discrepancies.
- ✅ **Phase 3** app pass-through routes (list/post/react/actionable), hold no token; basePath fetch gotcha handled.
- ✅ **Phase 4** `FigmaCommentsPanel` UI mounted under the Figma Proofing card; DS tokens only, a11y/dark-mode via reused shared classes.
- ✅ **Phase 5** Kotlin endpoints + `resolveFigmaFileLink` + `FigmaCommentsClient` with `secret_ref` gating; `security:secrets` clean; **KSP compile NOT run (~16min) — confirm in CI**.
- ⛔ **Phases 6/live** ops-gated: secret-store bean + Figma token provisioning + link/account rows (below).

### Follow-ups (non-gated, small)
- Wire `handleLinkFile` to a real `/api/collaboration/figma/files/attach` route (currently local-state TODO).
- Feed real `workspaceId`/`fileKey` into the panel once a session/workspace hook exists (mounted with demo `projectId` today).
- Align the panel's "gated" empty-state with the backend's `live=false`/`mode=gated` 200 response (show "not live yet" instead of an empty list).
- Reviewer to confirm: the 200+`live=false` gated signal shape, `resolveFigmaFileLink` data-shape assumptions, and a bespoke account-lookup helper (first in that repo class).

## Ground truth (verified 2026-07-12)
- App: `apps/project-management-app` (Next App Router; route files are `route.next.ts`).
- Contracts: `@wa-aas/projects-contracts` → `apps/app-shell-app/contracts/projects/src/collaboration.ts`.
- Backend controller: `services/project-management/project-mangement-service/projects/ProjectsCollaborationController.kt` (Micronaut; whiteboard comments at L475–529 are the CRUD pattern to mirror; Figma has only OAuth start/callback/revoke today).
- Repository: `…/projects/ProjectsCollaborationRepository.kt` (`secretRef`, `rejectCredentialJsonKeys`).
- Migration (storage): `services/chat/chat-gateway/src/main/resources/db/migration/project-management/V168__create_project_collaboration_tables.sql` — `project_collaboration_external_object_links` is the project→figma-file link table; `figma-comment` already a modelled `externalObjectType`; `comment-created` already a sync `eventType`.
- Policy test to mirror: `apps/project-management-app/src/app/projects-figma-integration-policy.test.ts`.
- **Reality:** every existing Figma feature is mocked ("no live Figma API call is claimed"); live needs `secret_ref` credential provisioning = ops/human-gated.

## Phase 1 — Contract layer (TS, session-completable, pure/testable)
- [x] Add `PROJECTS_COLLABORATION_FIGMA_COMMENT_POLICY` (routes `/backend/projects/collaboration/integrations/figma/comments` [list], `…/comments/post` [reply/new], `…/comments/react`) + `requiredPermission`, `externalLinkTable`, mirroring existing policy consts.
- [x] Add builders: `buildProjectsCollaborationFigmaCommentListRequest`, `…CommentPostRequest`, `…CommentReactRequest` (same status/blockedReasons shape as existing builders).
- [x] Add pure keyword-grammar util (`classifyFigmaComment`) — `@code` + actions/routing/control/receipts (see FIGMA-PIPELINE-KEYWORDS.md) — and an `actionable`/priority-sort selector.
- [x] Export all from `collaboration.ts` → `index.ts`.

## Phase 2 — Policy test (mirror existing)
- [x] Extend `projects-figma-integration-policy.test.ts` with comment list/post/react + classifier + actionable-queue cases.
- [x] Run `bun test` in the app + contracts package.

## Phase 3 — Thin app route (pass-through, holds NO token)
- [x] `apps/project-management-app/src/app/api/collaboration/figma/comments/route.next.ts` — GET (list, classified) + POST (reply/new/react), forwarding to `/backend/projects/collaboration/integrations/figma/comments…` (mirror the `backend-proxy` forward pattern; copy auth/cookie/csrf headers; `runtime="nodejs"`, `dynamic="force-dynamic"`).
- [x] `…/comments/actionable/route.next.ts` — GET the priority-ordered agent queue.

## Phase 4 — UI panel
- [x] `project_mangement_components/figma/FigmaCommentsPanel.tsx` — list a linked file's threads with directive chips (`@code :fix p0`), post a reply, set/attach the project's Figma file (via existing `files/attach` link builder).
- [x] Mount on the project/collaboration view; DS tokens only (`@wa-aas/design-system-base`), dark-mode + a11y.

## Phase 5 — Backend Kotlin (endpoint scaffold; live call gated)
- [x] Add `@Get("/integrations/figma/comments")` + `@Post` (+ react) to `ProjectsCollaborationController.kt`, mirroring whiteboard comment endpoints; resolve credential via `secret_ref`.
- [x] Repository plumbing to read the linked file key from `project_collaboration_external_object_links`.
- [ ] **GATED:** actual outbound call to `api.figma.com` behind provisioned `secret_ref` (Figma PAT/OAuth token in platform secret store). Until provisioned, keep mocked-consistent ("no live call claimed"). Requires ops/human step.

## Phase 6 — Env / secret  (REVISED: not an env-var path)
Backend resolves the credential via `secret_ref` → platform secret store inside
`FigmaCommentsClient.resolveFigmaToken(secret_ref)`, NOT via an env `FIGMA_TOKEN`.
So the `env/registry.mjs` move is NOT required and was intentionally not done
(no speculative edit to a shared config file). The real remaining work is the
secret-store wiring below, which is ops/human-gated.
- [x] Confirmed the credential path is `secret_ref` (no env-var edit needed).
- [ ] **GATED (ops):** wire a secret-store bean so `resolveFigmaToken` returns a token for a given `secret_ref` (currently always null → gated).
- [ ] **GATED (ops):** provision a Figma PAT/OAuth token in the platform secret store; store its `secret_ref` on a `project_collaboration_integration_accounts` row.
- [ ] **GATED (ops):** create a `project_collaboration_external_object_links` row (`provider='figma'`, `external_object_type='figma-file'`) linking a project to its Figma file.

## Verify
- [ ] `bun test` (app + contracts), `bun run check-types`, `bun run lint` (scoped).
- [ ] Kotlin build via chat-gateway (~16 min cold) — only after Phase 5 edits.
- [ ] `bun run security:secrets` (no committed token).

## Human/ops-gated (cannot complete in-session)
- Figma OAuth app registration / PAT issuance.
- `secret_ref` provisioning in the platform secret store.
- Turning any Figma feature "live" (all are mocked today) — product/security sign-off.

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Unknown for line 43: Run `bun test` in the app + contracts package. (no static path or code token evidence)
- [ ] Recheck verifier Missing for line 47: `…/comments/actionable/route.next.ts` — GET the priority-ordered agent queue. (missing path: …/comments/actionable/route.next.ts)
- [ ] Recheck verifier Missing for line 50: `project_mangement_components/figma/FigmaCommentsPanel.tsx` — list a linked file's threads with directive chips (`@code :fix p0`), post a reply, se... (missing path: project_mangement_components/figma/FigmaCommentsPanel.tsx, files/attach)
- [ ] Recheck verifier Missing for line 51: Mount on the project/collaboration view; DS tokens only (`@wa-aas/design-system-base`), dark-mode + a11y. (missing path: @wa-aas/design-system-base)
- [ ] Recheck verifier Missing for line 54: Add `@Get("/integrations/figma/comments")` + `@Post` (+ react) to `ProjectsCollaborationController.kt`, mirroring whiteboard comment endpoints; res... (missing path: @Get("/integrations/figma/comments, ProjectsCollaborationController.kt, integrations/figma/comments)
- [ ] Recheck verifier Unknown for line 55: Repository plumbing to read the linked file key from `project_collaboration_external_object_links`. (no static path or code token evidence)
- [ ] Recheck verifier Unknown for line 64: Confirmed the credential path is `secret_ref` (no env-var edit needed). (no static path or code token evidence)
- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: apps/, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
