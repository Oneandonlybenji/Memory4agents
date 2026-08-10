# App Shell Onboarding Completeness Checklist

Last audited: 2026-06-03. Re-audited 2026-08-03 (P0-09/P0-10 onboarding lane).

Use this checklist for WA-AAS App Shell onboarding from paid checkout through first workspace activation. It supersedes treating onboarding as only a profile form. A checked item means the repo has concrete implementation evidence. An open item means the capability is missing, partial, or not wired to trustworthy completion state yet.

## Research Baseline

External onboarding guidance checked:

- [Intercom checklist guidance](https://www.intercom.com/blog/intercom-checklists-onboard-engage-customers/): in-product checklists should be contextual, personalized, automatically updated from user behavior, and measurable.
- [Intercom onboarding series guidance](https://www.intercom.com/help/en/articles/421-create-an-effective-onboarding-series): onboarding should expose value at the right time and place, not as a one-time static tour.
- [UserOnboard empty-state guidance](https://www.useronboard.com/onboarding-ux-patterns/empty-states/): first-run empty states should educate, nudge, and provide a direct next action instead of ending in "no data" dead ends.
- [IBM progressive-disclosure guidance](https://www.ibm.com/docs/en/technical-content?topic=practices-progressive-disclosure): advanced or optional setup should move behind secondary steps so the first run stays learnable and low-friction.

Repo sources checked:

- `.agents/knowledge-base/Scrolls/app/analysis/onboarding-activation-spec.md`
- `apps/app-shell-app/src/app/onboarding/page.tsx`
- `apps/app-shell-app/src/app/components/OnboardingPage.tsx`
- `apps/app-shell-app/src/app-shell/onboarding/essentials.ts`
- `apps/app-shell-app/src/app/launchpad/page.tsx`
- `apps/app-shell-app/src/app/components/LaunchpadPage.tsx`
- `apps/app-shell-app/src/app/components/LaunchpadOnboardingSurvey.tsx`
- `apps/app-shell-app/src/app/observability/platform-events.ts`
- `apps/app-shell-app/src/app-shell/onboarding/activateOnboarding.ts`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/ProfileController.kt`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/ProfileService.kt`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingStatus.kt`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingWorkspace.kt`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/team/TeamService.kt`

Added 2026-08-03 (paths corrected: the `apps/app-shell-next/**` entries above were stale — the owning app is `apps/app-shell-app`):

- `apps/app-shell-app/src/app/launchpad/checklist-state.ts`
- `apps/app-shell-app/src/app/launchpad/checklist-blockers.ts`
- `apps/app-shell-app/src/app-shell/onboarding/inviteQueue.ts`
- `apps/app-shell-app/src/lib/auth/onboardingAccess.ts`
- `apps/app-shell-app/src/app/components/backend/TeamPage.tsx`
- `apps/app-shell-app/src/app/components/backend/TeamSecurityPanel.tsx`
- `apps/app-shell-app/platform/app-shell/src/onboarding/activateOnboarding.ts`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingActivityRepository.kt`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingAnalyticsRepository.kt`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/organizationadmin/OrganizationAdminRepository.kt`

## P0: Must Have Before Calling Onboarding Complete

- [x] Paid-plan or order gate exists before onboarding opens.
  Evidence: `/onboarding` validates checkout order, plan, billing cycle, and active paid plan before rendering the onboarding page.
- [x] Authenticated session is required before onboarding.
  Evidence: `/onboarding` redirects unauthenticated users through the login return-to flow.
- [x] Onboarding redirects users who already completed setup unless they request a valid resume step.
  Evidence: `hasCompletedOnboarding(profile)` and `resolveEssentialsOnboardingStepFromResumeTarget`.
- [x] First-run flow asks for role instead of a long profile payload.
  Evidence: Step 1 in `OnboardingPage.tsx`.
- [x] First-run flow asks for top goals.
  Evidence: Step 2 limits goal selection to three goals and treats the first as primary.
- [x] First-run flow asks for a starting workspace.
  Evidence: Step 3 recommends a workspace from role and goals.
- [x] Optional company fields are no longer blocking first value.
  Evidence: company name is optional and industry/size are moved to Launchpad setup.
- [x] Security setup is part of onboarding.
  Evidence: Step 4 prompts email verification, authenticator setup, and recovery codes.
- [x] Skip no longer marks the user as fully onboarded.
  Evidence: `/backend/profile/onboarding/defer` sets `onboardingStatus = deferred` and leaves `onboarded = false`.
- [x] Completion no longer means activated.
  Evidence: form completion stores `onboardingStatus = profile_completed`; `/backend/profile/onboarding/activate` separately sets `activated`.
- [ ] Frontend and backend allowed workspace IDs match.
  Evidence: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingWorkspace.kt:15-42` now declares all eleven `ShellAppId` values (`const val SUCCESS = "success"`, `PRODUCT`, `LEGAL`, `TECH`, `GAME` added alongside `CHAT`/`CRM`/`PROJECTS`/`FINANCE`/`CREATIVE`/`SANDBOX`) and lists each in `private val validValues = setOf(`, the set `normalize` filters on (`ProfileService.kt:127`, `:222`, `:293`, `:383`, `:443`; `ProfileRepository.kt:232`, `:254`, `:423`). Frontend counterpart: `apps/app-shell-app/src/app-shell/onboarding/essentials.ts:83-97` exports `ONBOARDING_WORKSPACE_IDS` derived from `SHELL_APPS` plus `INTERNAL_ONLY_SHELL_APP_IDS`.
  Verify: from `apps/app-shell-app`, `bun test src/app-shell/onboarding/essentials.test.ts` (`keeps backend OnboardingWorkspace in parity with shell app IDs`).
  Wave-4 verifier-5 (2026-07-27): left OPEN. `git diff --stat -- services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/` shows `OnboardingWorkspace.kt` (+22/-0) and `ProfileService.kt` (+18/-11, unrelated edit) both uncompiled in this working tree — Gradle/kotlinc forbidden under the resource emergency, so backend runtime acceptance of `success`/`product`/`legal`/`tech`/`game` cannot be proven here. The Kotlin syntax reads correctly (same `const val`/`setOf` shape as the 6 pre-existing entries, no new imports) and the frontend-side parity test passes (13/13, see the QA Checklist row), but H5 in `APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md` defines this row as "workspace IDs the backend honors 1:1" — a runtime claim. Do not flip until this file compiles.
- [ ] The selected starting workspace is opened directly after onboarding when appropriate.
  Gap re-confirmed 2026-08-03 at `apps/app-shell-app/src/app/components/OnboardingPage.tsx:796`, which does a `router.push` to a `/launchpad?onboarding=1&workspace=<selected>` template literal — completion always lands on Launchpad; the workspace is a highlight hint, never a destination. Launchpad honors it (`preferredWorkspaceId` reorder + `recommendedWorkspaceId`) but is still the next stop. Whether "when appropriate" should ever bypass Launchpad is a product decision, not a code defect — needs a human call on the intended behaviour before implementing.

## P0: Trustworthy Progress And Resume

- [x] Onboarding has explicit persisted status values.
  Evidence: `new`, `deferred`, `profile_completed`, and `activated`.
- [x] Draft saving exists on the client.
  Evidence: browser session storage key `wa-aas.onboarding.local-draft.v1`.
- [x] Draft saving exists on the backend.
  Evidence: `/backend/profile/onboarding/draft`.
- [x] Resume targeting exists by step key.
  Evidence: `role`, `goals`, `workspace`, and `security` resume targets map to onboarding steps.
- [x] Launchpad can show a resume card for deferred onboarding.
  Evidence: `showOnboardingResume={profile.onboardingStatus === "deferred"}`.
- [x] Backend can store onboarding completed/skipped/current step snapshots.
  Evidence: `/backend/profile/onboarding/progress` and `OnboardingProgressRequest`.
- [x] The current UI posts step progress to `/backend/profile/onboarding/progress`.
  Evidence: `apps/app-shell-app/src/app/components/OnboardingPage.tsx:680-713` defines `persistOnboardingProgress` which posts to `fetchBackendApi(ONBOARDING_PROGRESS_ENDPOINT` (`/backend/profile/onboarding/progress`); called on every forward step transition at `:743` (`persistOnboardingProgress({ currentStep: currentStep + 1 })`) and on defer at `:819-822` (`skippedStepKeys: getRemainingOnboardingStepKeys(...)`). Payload builder is `buildOnboardingProgressRequest` in `apps/app-shell-app/src/app-shell/onboarding/essentials.ts:377-416`; it unions the persisted snapshot so the wholesale list replacement at `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/ProfileService.kt:218-219` cannot shrink stored steps, and `canPersistOnboardingProgress` (`essentials.ts:339-353`) returns `false` for a profile with `onboardingCompletedAt` so the unconditional write at `ProfileRepository.kt:236` cannot erase a completion timestamp. Snapshot is passed in from `apps/app-shell-app/src/app/onboarding/page.tsx` `initialProfile` (`onboardingStatus`, `onboardingCompletedAt`, `onboardingCompletedSteps`, `onboardingSkippedSteps`).
  Verify: from `apps/app-shell-app`, `bun test src/app-shell/onboarding/essentials.test.ts` (`posts step progress from the onboarding wizard`, `builds a monotonic step-progress body for the backend progress endpoint`, `never posts progress for a profile that already finished onboarding`).
- [x] Launchpad checklist completion is backed by real progress/activity state for first task and integrations.
  Evidence: `apps/app-shell-app/src/app/launchpad/checklist-state.ts:41-51` declares `LaunchpadChecklistCompletionState` with named `sources`; `:105-119` `hasBackendIntegrationSetup` derives integration completion from `settings.integrations`/`credentials`; `:121-159` `hasBackendFirstTaskCompletion` derives first-task completion from `profile.onboardingCompletedSteps`, `onboardingStatus === "activated"`, and onboarding activity records; `:161-196` `resolveLaunchpadChecklistCompletionState` fetches `/backend/chat/settings/integrations` and `/backend/profile/onboarding/activity?limit=20`. Consumed by `apps/app-shell-app/src/app/launchpad/page.tsx:291-295` (`await resolveLaunchpadChecklistCompletionState({`) and applied at `:339` (`|| checklistCompletionState.firstTaskComplete`) and `:353` (`complete: checklistCompletionState.integrationComplete`) — no hardcoded `complete: false` remains for those rows.

## P0: First Meaningful Action

- [x] Backend activation endpoint exists.
  Evidence: `/backend/profile/onboarding/activate` updates onboarding status to `activated` and records activation activity.
- [x] Shared frontend helper exists for idempotent activation calls.
  Evidence: `activateOnboarding(workspace, action, userId)` stores local completion keys and posts to the backend.
- [x] Chat has a first-action activation hook.
  Evidence: `apps/chat-app/src/app/hooks/useChatMessageActions.ts` calls `activateOnboarding("chat", "message_sent", ...)`.
- [x] CRM has a first-action activation hook.
  Evidence: `apps/crm-tool/src/features/people/pages/list/ContactsPage.tsx` calls `activateOnboarding("crm", "contact_opened", ...)`.
- [x] Projects has a first-action activation hook.
  Evidence: `apps/project-management/src/app/store/ProjectContext.tsx` calls `activateOnboarding("projects", "project_created", ...)`.
- [x] Creative has a first-action activation hook.
  Evidence: `apps/creative-app/creative_components/CampaignWizard.tsx` calls `activateOnboarding("creative", "campaign_launched", ...)`.
- [x] Finance has a first-action activation hook.
  Evidence (2026-07-27): `apps/finance-app/src/app/pages/bank-accounts.tsx:108` calls `void activateOnboarding("finance", "bank_account_opened", profile.userId)` from the `openAccountDetail` callback; wired to the row/view-button `onClick`. Live route: `apps/finance-app/src/app/routes.ts:17` (`./pages/bank-accounts`).
- [x] Customer Success has a first-action activation hook.
  Evidence (2026-07-27): `apps/customer-success-app/src/app/pages/AccountDetailPage.tsx:61` calls `void activateOnboarding("success", "account_opened")` in a `useEffect` keyed on the loaded account (userId arg omitted — no client identity provider exists in this app; falls back to the "anonymous" local bucket, harmless/fire-and-forget). Live route: `apps/customer-success-app/src/app/customer_succes_components/routes.tsx:41` (`accounts/:accountId`).
- [x] Legal has a first-action activation hook.
  Evidence (2026-07-27): `apps/legal-app/src/features/legal/pages/contract-preview.tsx:237` calls `void activateOnboarding('legal', 'contract_reviewed', legalCurrentUserId)` in a `useEffect`. Live route: `apps/legal-app/src/app/routes.tsx:66` (`contract-preview` under the legal base path).
- [x] Product has a first-action activation hook.
  Evidence (2026-07-27): `apps/product-app/src/app/pages/ProductRecordDetailPage.tsx:31` calls `void activateOnboarding("product", "product_record_opened")` in a `useEffect` keyed on the resolved record (userId arg omitted — no client identity provider exists in this app). Live route: registered for `catalog`/`sku`/`shipment`/`retail-location`/`warehouse`/`factory` kinds in `apps/product-app/src/app/routes.tsx:29-413`.
- [x] First-action events and backend activation state are reconciled in one dashboard/checklist source.
  Verified 2026-08-03 (static + runtime). The single authoritative source is the `profile_onboarding_activity_log` table.
  **One write path.** Every client emitter calls the shared `activateOnboarding()` helper, which POSTs `/backend/profile/onboarding/activate` — `apps/app-shell-app/src/app-shell/onboarding/activateOnboarding.ts:72` (shell copy) and `apps/app-shell-app/platform/app-shell/src/onboarding/activateOnboarding.ts:73` (the `@wa-aas/app-shell` copy the sub-apps import). `diff` of the two copies shows they differ only in the import path and `resolveBackendApiPath()` wrapping — same `ACTIVATED_STORAGE_KEY_PREFIX = "wa-aas:onboarding:activated"`, so they share one idempotency bucket. Backend: `ProfileController.kt:128` `@Post("/onboarding/activate")` -> `ProfileService.kt:381-440` `activateOnboarding`, which writes `onboardingActivityRepository.insertActivity(eventType = "activation", ...)` (`:392`, `:412`) into `profile_onboarding_activity_log` (`OnboardingActivityRepository.kt:45`) *and* updates the profile projection (`ProfileRepository.activateOnboarding`, `:404`).
  **Three readers, one source.** (1) Launchpad checklist: `apps/app-shell-app/src/app/launchpad/checklist-state.ts:161` fetches `/backend/profile/onboarding/activity` -> `ProfileController.kt:190` -> `OnboardingActivityRepository.kt:17` `FROM profile_onboarding_activity_log`. (2) Admin/support lookup: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/organizationadmin/OrganizationAdminRepository.kt:129-135` `LEFT JOIN LATERAL (SELECT event_type, action, created_at FROM profile_onboarding_activity_log ...)`, surfaced in the Team -> Security support panel at `apps/app-shell-app/src/app/components/backend/TeamSecurityPanel.tsx:371-379`. (3) Activation analytics/funnel: `OnboardingAnalyticsRepository.kt:187`, `:205`, `:224`, `:242`, `:260` all `FROM profile_onboarding_activity_log`.
  **Runtime proof (2026-08-03, live backend `127.0.0.1:8080`, seeded dev login `test@test.com`).** `GET /backend/profile/onboarding/activity?limit=5` returns 3 rows, newest `{"eventType":"activation","workspace":"crm","action":"contact_opened","createdAt":"2026-06-25T20:50:16.350190Z"}`. `GET /backend/organization-admin/support-lookup?q=test@test.com` returns the same fact for the same user: `"lastActivationAction":"contact_opened","lastActivationAt":"2026-06-25 20:50:16.35019+00","onboardingStatus":"activated","onboardingWorkspace":"crm"`. `GET /backend/profile/onboarding/summary?limit=3` returns `"activation":{"totalEvents":3,...,"latestEventAt":"2026-06-25T20:50:16.350190Z"}` — event count and latest timestamp match the activity list exactly. Three readers, one row set, no divergence.
  **Non-conflict note.** `OrganizationTelemetryService.kt:53`/`:115-119` counts the platform event `shell.onboarding.completed` for an "onboarding-completion" rate tile. That is completion *telemetry* on a different axis, not first-action/activation *state*, so it is out of this row's scope. Likewise `reportShellFirstActionCompleted` in `OnboardingMilestoneLink.tsx:76` is telemetry fired alongside `activateOnboarding(appId, task ?? milestone)` at `:82` — the state write and the analytics event happen in the same handler.
  Verify: from `apps/app-shell-app`, `bun test src/app-shell/onboarding/first-action-source.test.ts` (4 pass / 0 fail, 20 expect() calls) — regression guard asserting all three readers name `profile_onboarding_activity_log`, both emitters share the endpoint and storage-key prefix, and neither reader references an alternative store.
  Scope note: this is a *static + observed-runtime* claim (these queries name this table; these endpoints return the same row), not an uncompiled-Kotlin claim, so it does not repeat the workspace-ID-parity row's problem below.

## P0: Launchpad Follow-Up

- [x] Launchpad receives onboarding return context.
  Evidence: `/launchpad?onboarding=1` drives the post-onboarding survey and tooltip behavior.
- [x] Launchpad prioritizes the preferred onboarding workspace.
  Evidence: `preferredWorkspaceId` reorders workspace cards.
- [x] Launchpad has a visible setup checklist.
  Evidence: profile, company, goals, first task, team, and integration checklist items.
- [x] Launchpad carries onboarding context into the first task URL.
  Evidence: `withOnboardingContext()` appends onboarding, goal, and task query params.
- [x] Launchpad has contextual onboarding tooltips.
  Evidence: `OnboardingTooltip` wraps the recommended app card and checklist items.
- [x] Launchpad has a non-blocking post-onboarding survey.
  Evidence: `LaunchpadOnboardingSurvey` can be submitted or dismissed without blocking app launch.
- [x] Launchpad checklist shows real completion for team invites.
  Evidence: `apps/app-shell-app/src/app/launchpad/checklist-state.ts:91-103` `hasBackendTeamSetup` reads `/backend/team/overview` (fetched at `:171`) and returns true only for `overview.members?.some((member) => member.isCurrentUser !== true)` or a live invite (`status !== "revoked" && status !== "expired"`), not `profile.inviteEmails`. Consumed at `apps/app-shell-app/src/app/launchpad/page.tsx:346` (`complete: checklistCompletionState.teamComplete`).
- [x] Launchpad checklist shows real completion for integrations.
  Evidence: `apps/app-shell-app/src/app/launchpad/checklist-state.ts:105-119` `hasBackendIntegrationSetup` returns true only when `/backend/chat/settings/integrations` (fetched at `:172`) reports `integration.connected === true`/`status === "connected"`/`"configured"` or a credential with `field.hasValue === true`. Consumed at `apps/app-shell-app/src/app/launchpad/page.tsx:353` (`complete: checklistCompletionState.integrationComplete`).
- [x] Launchpad checklist shows real completion for first workspace entry.
  Evidence: `apps/app-shell-app/src/app/launchpad/checklist-state.ts:121-159` `hasBackendFirstTaskCompletion` derives entry from persisted state and activity records — `completedSteps.has("first-action-completed")`, `profile.onboardingStatus === "activated"` with a matching `onboardingWorkspace`, or an activity record where `normalizeToken(record.eventType) === "activation"` from `/backend/profile/onboarding/activity?limit=20` (`:173`). Consumed at `apps/app-shell-app/src/app/launchpad/page.tsx:339` (`|| checklistCompletionState.firstTaskComplete`). Unavailable sources are reported rather than silently treated as complete (`:190-194` `unavailableSources`).

## P0: Team, Invites, And Organization Setup

- [x] Real team invitation backend exists outside onboarding.
  Evidence: `/backend/team/invitations`, `TeamService.createInvite`, pending invite storage, token resolution, and invite email rendering.
- [x] Team page has an invites tab.
  Evidence: `TeamPage.tsx` includes invite form, duplicate-pending-invite guard, role selection, and pending invite list.
- [x] Onboarding does not attempt to send real invites directly.
  Evidence: onboarding only persists `inviteEmails`; Launchpad links to `/team?tab=invites&onboarding=1`.
- [x] Convert onboarding-saved `inviteEmails` into a prefilled Team invite workflow.
  Implemented 2026-08-03. New pure helper `apps/app-shell-app/src/app-shell/onboarding/inviteQueue.ts` — `parseOnboardingInviteEmails` (splits the persisted comma/semicolon/whitespace list, lowercases, dedupes, drops malformed addresses), `resolvePendingOnboardingInviteEmails` (subtracts current members and live invites; a `revoked`/`expired`/`declined` invite re-queues the email), `resolveNextOnboardingInviteEmail`.
  Wiring: `apps/app-shell-app/src/app/team/page.tsx:85` now passes `onboardingInviteEmails={profile?.inviteEmails ?? null}` (previously the route dropped the field entirely — `profile.inviteEmails` was read only by `/onboarding` and `/profile`). `apps/app-shell-app/src/app/components/backend/TeamPage.tsx` accepts the new `onboardingInviteEmails` prop, prefills `inviteEmail` once `teamOverview` loads (guarded by a `hasPrefilledOnboardingInvite` ref so it never clobbers typing), renders the remaining queue as click-to-fill chips (`data-testid="team-onboarding-invite-queue"`), and advances to the next queued email after a successful `createTeamInvite` instead of clearing the field.
  Prefill source is the profile, not the URL — Launchpad's `/team?tab=invites&onboarding=1` link carries no email params, so a URL-param design would have required changing the link and leaking addresses into history.
  Verify: from `apps/app-shell-app`, `bun test src/app-shell/onboarding/inviteQueue.test.ts` (5 pass / 0 fail, 20 expect() calls). Live `GET /backend/team/overview` (seeded dev session) returns `invites: []` with 5 existing members, so the dedupe path is exercised against a real payload shape.
- [x] Seat/permission blockers are surfaced in onboarding follow-up.
  Implemented 2026-08-03. New `apps/app-shell-app/src/app/launchpad/checklist-blockers.ts` — `resolveLaunchpadChecklistBlockers()` maps session entitlements onto the checklist row each one stops: no active workspace or `canInviteSeats !== true` or no `membership:manage`/`workspace:members`/`organization:members` permission -> `team` row; `canConnectChannels !== true` -> `integration` row; `billingReady !== true` (else a non-entitled `accessStatus`) -> `first-task` row. `indexLaunchpadChecklistBlockers()` collapses them per row.
  Wiring: `apps/app-shell-app/src/app/launchpad/page.tsx` calls it with `session.workspaceEntitlements`, `session.organizationPermissions`, `session.workspacePermissions`, and `Boolean(session.workspaceId)`, and attaches `blocker:` to the `first-task`, `team`, and `integration` checklist rows. `apps/app-shell-app/src/app/components/LaunchpadPage.tsx` renders it inline under the row helper text (`data-testid="launchpad-checklist-blocker-<id>"`, class `launchpadChecklistBlocker` added to `LaunchpadPage.module.css` using the `--color-warning-400` token) and only when the row is incomplete.
  Kept `micronautSession`-free (the entitlement parameter is a structural type, not `MicronautWorkspaceEntitlements`) so the resolver is loadable by `bun test`; `micronautSession.ts` pulls in server-only `next/headers`, which no test in this environment can resolve.
  Verify: from `apps/app-shell-app`, `bun test src/app/launchpad/checklist-blockers.test.ts` (8 pass / 0 fail, 21 expect() calls), covering entitled-admin (no blockers), seat, permission, workspace-precedence, integration+billing, access-status fallback, and the null-entitlements case.

## P1: Empty States And Contextual Guidance

- [x] Shared empty-state styling exists for several workspace surfaces.
  Evidence: `workspace-empty-state` components/classes appear in CRM, Creative, Finance, Projects, and reports.
- [x] Several app surfaces already use first-item empty-state copy.
  Evidence: CRM, Projects, Creative, and Chat contain "create/add/send first..." copy in first-run states.
- [ ] Every recommended first-task destination consumes `onboarding`, `goal`, and `task` query params.
  Gap: Launchpad appends the context, but individual app pages are inconsistent about reading and tailoring from it.
- [ ] Every first-run empty state has one primary next action tied to the activation event.
  Gap: many empty states still say "No ... yet" without a direct action or activation hook.
- [ ] Empty-state behavior is covered by browser smoke tests for the onboarding return path.
  Gap: current tests are source assertions and component/unit tests, not full browser proof.

## P1: Measurement And Analytics

- [x] Client-side shell onboarding telemetry exists.
  Evidence: step viewed, step advanced, draft saved, workspace selected, completed, deferred, survey viewed/dismissed, tooltip viewed/dismissed.
- [x] Backend onboarding events exist.
  Evidence: draft saved, completed, deferred, failed, survey submitted, and activation events.
- [x] App onboarding event catalog includes entered, first action, and setup completed events.
  Evidence: platform event catalog entries for shell apps.
- [x] Onboarding activity endpoint exists.
  Evidence: `/backend/profile/onboarding/activity`.
- [x] Onboarding summary endpoint exists.
  Evidence: `/backend/profile/onboarding/summary`.
- [ ] D1/D7 retention signals are implemented.
  Gap: the original spec calls for `d1_returned` and `d7_returned`, but no concrete onboarding retention event was found.
- [ ] Activation funnel metrics are visible in a product/admin surface.
  Re-audited 2026-08-03 — still OPEN, and the gap is now precisely located. The backend is complete and live: `GET /backend/profile/onboarding/summary?limit=3` (seeded dev session) returns `{"funnel":{"totalMembers":8,"newUsers":6,"deferredUsers":0,"profileCompletedUsers":0,"activatedUsers":2},"activation":{"totalEvents":3,...},"activationTrend":[...],"activationTrendByWorkspace":[...]}`. The frontend *fetches and computes* it — `apps/app-shell-app/src/app/api/onboarding-analytics.ts:67`, consumed at `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx:1622` (`onboardingAnalytics` state) and `:1979-2011` (`onboardingTrendData` memo). But nothing renders it: `rg "onboardingTrendData"` on `ProfilePage.tsx` returns only the `useMemo` that defines it, and the derived values are all dead — `_onboardingTrendHasActivity` (`:2012`), `_onboardingTrendHeadline` (`:2015`), `_onboardingTrendScopeLabel` (`:2021`), `_onboardingAnalyticsState` (`:1624`), `_onboardingAnalyticsError` (`:1627`) are underscore-prefixed unused bindings. Remaining work is UI-only: render the funnel/trend from the already-loaded `onboardingAnalytics` object.
- [ ] Client and backend event names are normalized.
  Gap: client events use `shell.onboarding.*`; backend profile catalog also includes non-shell names such as `onboarding.activated`, so reporting should confirm catalog consistency.

## P1: Lifecycle Messaging

- [x] Transactional email infrastructure exists for team invites.
  Evidence: `TransactionalEmailService` renders and sends team invitation emails.
- [ ] Welcome email or in-app welcome message is tied to onboarding state.
  Gap: no onboarding-specific welcome email sequence was found beyond invite email behavior.
- [ ] Drop-off reminders are tied to deferred or draft-saved onboarding.
  Gap: no scheduled lifecycle sequence was found for users stuck in `deferred` or draft states.
- [ ] Post-activation education is sequenced by selected workspace and first action.
  Gap: no workspace-specific lifecycle message series was found.

## P1: Billing, Entitlements, And Access Clarity

- [x] Onboarding can be blocked until checkout/payment is valid.
  Evidence: pending, failed, mismatch, and non-onboarding-product states render blocking messages.
- [x] Checkout can carry onboarding workspace context.
  Evidence: order metadata and checkout provider params include `onboardingWorkspace`.
- [x] Workspace entitlement fields include invite and billing readiness.
  Evidence: `canInviteSeats`, `billingReady`, `planTier`, and `accessStatus`.
- [ ] Onboarding and Launchpad explain entitlement blockers for the selected workspace.
  Half done 2026-08-03. The **Launchpad** half is implemented and tested — see "Seat/permission blockers are surfaced in onboarding follow-up" above (`apps/app-shell-app/src/app/launchpad/checklist-blockers.ts`, wired at `apps/app-shell-app/src/app/launchpad/page.tsx`, rendered at `apps/app-shell-app/src/app/components/LaunchpadPage.tsx`, `bun test src/app/launchpad/checklist-blockers.test.ts` 8 pass). Left OPEN because the row also covers the **onboarding wizard**: `apps/app-shell-app/src/app/components/OnboardingPage.tsx` step 3 recommends a starting workspace with no entitlement check at all — `rg "canInviteSeats|billingReady|workspaceEntitlements" apps/app-shell-app/src/app/components/OnboardingPage.tsx` returns nothing — so a user can still select a workspace their plan does not entitle and only learn about it on Launchpad.

## P2: Admin, Support, And Recovery

- [x] Security events are auditable.
  Evidence: onboarding security prompted/skipped/completed/email-verification-required events go through auth audit.
- [x] Onboarding failures are recorded as backend events.
  Evidence: `recordOnboardingFailure`.
- [x] Data export exists for account trust/compliance.
  Evidence: `/backend/profile/data-export`.
- [ ] Support/admin can inspect a user's onboarding step state without querying raw tables.
  Re-audited 2026-08-03 — the support surface DOES exist and was verified end-to-end, but it stops short of *step* state, which is what this row asks for.
  What works: `GET /backend/organization-admin/support-lookup?q=<email|name>` (`OrganizationAdminController.kt:48`, repository `OrganizationAdminRepository.kt:70-140`) returns, for the seeded dev user, `{"kind":"member","label":"Local Admin","planTier":"enterprise","accessStatus":"active","entitlementState":"entitled","onboardingStatus":"activated","onboardingWorkspace":"crm","lastActivationEventType":"activation","lastActivationAction":"contact_opened","lastActivationAt":"2026-06-25 20:50:16.35019+00"}`. It is rendered in the Team -> Security panel at `apps/app-shell-app/src/app/components/backend/TeamSecurityPanel.tsx:362-380`.
  What is still missing: the per-step snapshot. `onboardingCompletedSteps`, `onboardingSkippedSteps`, and `onboardingCurrentStep` are stored (`ProfileController.kt:139-143` returns them for the *self* profile) but are not selected by the support-lookup SQL and not shown in the panel, so support still cannot answer "which onboarding step is this user stuck on". Closing it needs new columns in the `support-lookup` query — a Kotlin change that cannot be compiled in this lane (Gradle/kotlinc banned), so it is left open deliberately rather than half-implemented.
- [ ] Admin can manually reset or resume onboarding for a user.
  Re-confirmed 2026-08-03: still absent. `OrganizationAdminController.kt` exposes only `@Get` routes (`/`, `/security-events`, `/support-lookup`, `/telemetry`) — there is no admin mutation endpoint for onboarding state at all, and `ProfileService` mutations (`deferOnboarding`, `activateOnboarding`, `updateOnboardingProgress`) are all keyed to `session.userId`, so nothing can act on another user. Needs a new admin-scoped endpoint plus a permission gate; blocked in this lane by the Kotlin build ban.

## QA Checklist

- [x] Unit tests cover allowed workspace parity between frontend shell app IDs and backend `OnboardingWorkspace`.
  Evidence: `apps/app-shell-app/src/app-shell/onboarding/essentials.test.ts:124-140` (`keeps backend OnboardingWorkspace in parity with shell app IDs`) reads `OnboardingWorkspace.kt` via `readFileSync(new URL("../../../../../services/App-Shell/.../OnboardingWorkspace.kt", import.meta.url)`, extracts every `const val [A-Z_]+ = "..."`, asserts the set equals `ONBOARDING_WORKSPACE_IDS`, and asserts each declared constant appears inside `private val validValues = setOf(` so a declared-but-unregistered ID still fails. Adding a twelfth `ShellAppId` without a Kotlin update fails this test.
  Verify: from `apps/app-shell-app`, `bun test src/app-shell/onboarding/essentials.test.ts` (13 pass / 0 fail, 57 expect() calls, re-verified 2026-07-27 by wave-4 verifier-5; corrected from a stale '14 pass' evidence claim).
- [x] Unit tests cover `profile_completed` versus `activated` routing behavior.
  Added 2026-08-03: `apps/app-shell-app/src/app-shell/onboarding/status-routing.test.ts` (`describe("profile_completed versus activated routing")`) — asserts `hasCompletedOnboarding` is true for both `profile_completed` and `activated` and false for `new`; `canAccessOnboardingGatedSurface` admits `deferred` but not `new`; `getAuthenticatedHomeHref` returns `/launchpad` for both completed states; and that completion and activation stay separate backend transitions (only `ProfileService.activateOnboarding` writes `OnboardingStatus.ACTIVATED`).
  These three predicates were extracted verbatim into `apps/app-shell-app/src/lib/auth/onboardingAccess.ts` and re-exported from `micronautSession.ts:548-554` (all import sites unchanged) because `micronautSession.ts` imports server-only `next/headers` and therefore cannot be loaded by `bun test` in this environment. Scope note: this consolidates the three exported helpers only — `micronautSession.ts:169-171` still derives `onboarded` inline from a *session* (`session.onboardingStatus === "profile_completed" || === "activated"`) when building the fallback profile shim. Same rule, different input shape; left alone deliberately.
  Verify: from `apps/app-shell-app`, `bun test src/app-shell/onboarding/status-routing.test.ts` (8 pass / 0 fail, 25 expect() calls).
- [x] Unit tests cover defer/resume behavior and ensure defer does not set `onboarded = true`.
  Added 2026-08-03: same file, `describe("defer and resume behaviour")`. Backend guard asserts the `override fun deferOnboarding` block in `ProfileService.kt:351-379` contains `onboarded = false` and `OnboardingStatus.DEFERRED` and does **not** contain `onboarded = true`. Frontend guard asserts `OnboardingPage.tsx` posts to `/backend/profile/onboarding/defer`. Resume behaviour is tested behaviourally against the real helpers: `resolveEssentialsOnboardingResumeStep` clamps a `security` (step 4) resume request back to the first incomplete step (2) for a partial snapshot, honors an earlier target (`role` -> 1), falls back to the first gap for an unknown/null target, and resumes a fully-answered snapshot at step 4.
  Note (per brief): the Kotlin assertions are source-text assertions, not a Kotlin test run — Gradle/kotlinc is banned under the resource emergency, so no backend test was executed.
  Verify: from `apps/app-shell-app`, `bun test src/app-shell/onboarding/status-routing.test.ts`.
- [x] Unit tests cover team invite prefill or conversion once implemented.
  Added 2026-08-03: `apps/app-shell-app/src/app-shell/onboarding/inviteQueue.test.ts` — parsing/dedupe/validation, member+live-invite subtraction, revoked/expired re-queue, next-email resolution, plus a wiring assertion that `/team/page.tsx` forwards `profile.inviteEmails` and `TeamPage.tsx` consumes the helper and renders the queue callout. 5 pass / 0 fail, 20 expect() calls.
- [ ] Browser smoke test covers checkout/order context into onboarding. — BLOCKED P3 (needs a seeded *pre-onboarding* user). A working local login exists (`test@test.com` / `test` against `127.0.0.1:8080/backend/auth/login` -> `200` + `wa_aas_session` cookie; the same default pair is hardcoded at `apps/app-shell-app/platform-ops/scripts/quality/check-creative-routing-runtime.mjs:7-8`), and `chat-smoke.spec.ts:97` already shows the Playwright interception idiom for `/backend/profile/onboarding/activate`. What is missing is a fixture user in a pre-onboarding state with a matching paid checkout order: the only seeded account is already `onboardingStatus: "activated"` (`GET /backend/profile` -> `{"onboarded":true,"onboardingStatus":"activated","onboardingWorkspace":"crm"}`), so `/onboarding` redirects it away and the checkout gate cannot be exercised without mutating the shared dev account.
- [ ] Browser smoke test covers onboarding completion into Launchpad with recommended workspace highlighted. — same blocker: needs a resettable pre-onboarding fixture user (see row above). Unauthenticated probe 2026-08-03: `GET http://127.0.0.1:3000/launchpad?onboarding=1&workspace=crm` -> `307` to `/login?returnTo=%2Flaunchpad%3Fonboarding%3D1%26workspace%3Dcrm&proxyAlert=no_session`, so the return-context query string survives the auth bounce.
- [ ] Browser smoke test covers first-task click and backend activation. — same blocker. The backend half is proven at runtime instead (see the reconciled-source row in "P0: First Meaningful Action"): activation rows are readable from all three surfaces for the seeded user. What is unproven is the *click* producing a new row, which would require writing to the shared dev account.
- [ ] Browser smoke test covers a deferred user returning to onboarding from Launchpad. — same blocker: no fixture user in `onboardingStatus: "deferred"`. Unauthenticated probe: `GET http://127.0.0.1:3000/onboarding` -> `307` to `/login?returnTo=%2Fonboarding&proxyAlert=no_session`. Defer/resume logic itself is now unit-covered (see the defer/resume QA row above).
- [ ] Browser smoke test covers mobile layout for onboarding, Launchpad setup checklist, and post-onboarding survey. — BLOCKED P3 (needs the fixture user above **and** a browser/screenshot lane). All three surfaces are behind the authenticated redirect, so no viewport capture is reachable from this lane.

## Recommended Next Implementation Order

Resequenced 2026-08-03 — items 2, 3, and 4 of the original list are now done (see the flipped rows above), as are the first-action single-source reconciliation, the invite prefill, and the seat/permission blockers.

1. **Seed a resettable onboarding fixture user.** This is the single biggest unblocker left: five browser-smoke rows and every authenticated-path proof are stuck on it. Needs an account (or a reset endpoint) that can be put back into `onboardingStatus: "new"`/`"deferred"` with a matching paid checkout order, without mutating the shared `test@test.com` dev account.
2. Compile the backend so onboarding workspace parity for `success`/`product`/`legal`/`tech`/`game` can be proven at runtime (Gradle/kotlinc currently banned).
3. Render the onboarding funnel in `ProfilePage.tsx` — the data is already fetched and memoized, only the JSX is missing.
4. Add the per-step snapshot (`onboardingCompletedSteps`/`onboardingSkippedSteps`/`onboardingCurrentStep`) to `support-lookup` so support can see which step a user is stuck on, plus an admin reset/resume mutation.
5. Extend the entitlement blockers into the onboarding wizard's workspace step (Launchpad half is done).
6. Make first-task destinations read `onboarding`, `goal`, and `task` query params and show a single contextual next action.
7. Add a deferred/draft lifecycle reminder path and the D1/D7 retention events.
8. Add browser smoke coverage for paid onboarding, Launchpad follow-up, and first-action activation (depends on item 1).
