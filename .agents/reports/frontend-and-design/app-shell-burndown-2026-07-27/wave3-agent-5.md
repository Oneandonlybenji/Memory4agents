# Wave 3 / Agent 5 — onboarding

## Files changed

| Path | What |
| --- | --- |
| `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingWorkspace.kt` | Added `SUCCESS`/`PRODUCT`/`LEGAL`/`TECH`/`GAME`; all 11 shell app IDs registered in `validValues`. |
| `apps/app-shell-app/src/app-shell/onboarding/essentials.ts` | `ONBOARDING_WORKSPACE_IDS`, `ONBOARDING_PROGRESS_ENDPOINT`, `EssentialsOnboardingSnapshot`, `OnboardingProgressRequestBody`, `canPersistOnboardingProgress`, `buildOnboardingProgressRequest`, `getRemainingOnboardingStepKeys`. |
| `apps/app-shell-app/src/app-shell/onboarding/essentials.test.ts` | +5 tests: Kotlin/TS workspace parity guard, monotonic progress body, defer-skip keys, completed-profile guard, wizard call-site guard. 13 pass / 0 fail. |
| `apps/app-shell-app/src/app/components/OnboardingPage.tsx` | `persistOnboardingProgress` + snapshot/dedupe refs; POSTs on forward step advance and (awaited) on defer; `OnboardingProfileData` gains 4 optional snapshot fields. |
| `apps/app-shell-app/src/app/onboarding/page.tsx` | **Outside my declared scope** — 4-line `initialProfile` pass-through of `onboardingStatus`/`onboardingCompletedAt`/`onboardingCompletedSteps`/`onboardingSkippedSteps`. File already had uncommitted changes from a prior wave; conductor should check for a conflicting claim. |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/OnboardingPage.tsx` | **Outside my declared scope, generated artifact** — hand-patched to generator-equivalent output (see Incident). Required: `onboarding/page.tsx:5` imports the mirror, not the source. |
| `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/onboarding-completeness-checklist-2026-06-03.md` | Evidence for rows 55/74/77/118/120/122/207. No box flipped. |
| `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md` | Evidence for row 77 only. No box flipped. |

## Dead endpoint decision

**WIRE IT.** `/backend/profile/onboarding/progress` is not superseded; onboarding step
persistence is genuinely missing.

Evidence chain:

1. The onboarding snapshot columns are **read** by the frontend:
   `apps/app-shell-app/src/lib/auth/micronautSession.ts:72-74` + `:355-361` parse
   `onboardingCompletedSteps` / `onboardingSkippedSteps` / `onboardingCurrentStep`, and
   `apps/app-shell-app/src/app/launchpad/checklist-state.ts:135` consumes
   `profile.onboardingCompletedSteps` for launchpad first-task completion.
2. They are **written** by exactly two callers of
   `ProfileRepository.updateOnboardingSnapshot`:
   - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/ProfileService.kt:285-294`
     (`completeOnboarding`, a fixed `completedProfileSteps()` list at final submit), and
   - `ProfileService.kt:211-224` (`updateOnboardingProgress` — the "dead" endpoint).
3. Nothing else writes them. `/onboarding/draft` (`ProfileService.kt:98-193`) writes profile
   fields via `updateProfile` only — no snapshot. `/onboarding/defer`
   (`ProfileService.kt:351-379`) and `/onboarding/activate` (`:381-440`) call
   `updateOnboardingState` / `activateOnboarding`, which touch `onboarded`/`status`/`workspace`
   only (`ProfileRepository.kt:247-263`).
4. Therefore mid-flow step position and skipped steps never reach the server: cross-device
   resume falls back to `resolveInitialOnboardingStep` from profile fields, and the client-only
   `sessionStorage` draft (`wa-aas.onboarding.local-draft.v1`).

No newer mechanism replaced it. Row `onboarding:74` is phrased as a gap-to-close, not a
surface-to-remove. Wired.

### Wiring shape (and the backend footgun designed around)

`ProfileService.updateOnboardingProgress` writes every field it receives, unconditionally
(`ProfileRepository.kt:229-237`):

- `:218-219` `request.onboardingCompletedSteps.orEmpty()` — a **full list replacement**; a
  shrinking POST erases persisted steps.
- `:221` / `ProfileRepository.kt:236` — `onboardingCompletedAt` is set to the parsed request
  value, so an omitted field **nulls the completion timestamp**.
- `:202-205` — `onboardingStatus` falls back to the existing value when absent.

The client is built to be safe against all three (I could not change `ProfileService.kt`;
out of scope):

- `buildOnboardingProgressRequest` (`essentials.ts:377-416`) **unions** the already-persisted
  snapshot with the newly reached steps, so `handleBack` can never shrink the stored set.
- `canPersistOnboardingProgress` (`essentials.ts:339-353`) returns `false` when the profile
  carries `onboardingCompletedAt` or a `profile_completed`/`activated` status, so a
  resume-after-completion visit never wipes the timestamp.
- The body type `OnboardingProgressRequestBody` (`essentials.ts:323-328`) deliberately has
  **no** `onboardingStatus` field, so the backend keeps the existing status (a `deferred` user
  is not silently downgraded).

A fourth hazard, caught on review: `updateOnboardingProgress` is the **only** onboarding write
path without `@Transactional` (contrast `saveOnboardingDraft` at `ProfileService.kt:97`,
`completeOnboarding` at `:256`), and it read-modify-writes status (`:202-205` reads
`existingProfile.onboardingStatus`, `:217` writes it back). An unawaited progress POST racing
`/onboarding/defer` could overwrite `deferred` with the previously-read status, silently
undoing the defer and breaking `showOnboardingResume={profile.onboardingStatus === "deferred"}`.
`persistOnboardingProgress` therefore returns its promise and the defer path **awaits** it.

Call sites in `OnboardingPage.tsx`:
- `:743` forward step advance — `persistOnboardingProgress({ currentStep: currentStep + 1 })`,
  intentionally not awaited (nothing else writes concurrently).
- `:818-825` defer — `await persistOnboardingProgress({ ... skippedStepKeys:
  getRemainingOnboardingStepKeys(...) })` **before** `/backend/profile/onboarding/defer`.
- `:695-700` dedupe ref: identical serialized bodies are not re-sent.

## Workspace parity

Changed:

- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingWorkspace.kt` —
  added `SUCCESS`, `PRODUCT`, `LEGAL`, `TECH`, `GAME` (kept `CHAT`, `CRM`, `PROJECTS`,
  `FINANCE`, `CREATIVE`, `SANDBOX`); all eleven registered in `validValues`. Doc comment
  points at the guard.
- `apps/app-shell-app/src/app-shell/onboarding/essentials.ts:93-100` — new
  `ONBOARDING_WORKSPACE_IDS`, derived from `SHELL_APPS` plus `INTERNAL_ONLY_SHELL_APP_IDS`
  (`sandbox` is a real `ShellAppId` and an already-persisted value, but is not in the
  workspace manifest).
- `apps/app-shell-app/src/app-shell/onboarding/essentials.test.ts:124-140` — new parity guard.
  It reads `OnboardingWorkspace.kt` via `readFileSync(new URL(..., import.meta.url))` (same
  idiom as `LaunchpadPage.onboarding.test.ts:1-26`), extracts every `const val X = "..."`,
  asserts set equality with `ONBOARDING_WORKSPACE_IDS`, and asserts each declared constant is
  inside `private val validValues = setOf(`. Adding a twelfth `ShellAppId` without a Kotlin
  update fails.

Frontend `getRecommendedOnboardingAppId` was deliberately **not** expanded — row 55 is about
the *allowed* set, not the recommendation heuristic.

Note: `essentials.ts` already had `success`/`legal`/`product`/`tech`/`game` entries in
`fallbackOnboardingTasks` (`:146-158`) and `onboardingAppRecommendationCopy` (`:111-144`); the
missing half was entirely Kotlin-side.

## Evidence pass

All five rows left **unchecked**. Evidence written, verifier flips.

`onboarding-completeness-checklist-2026-06-03.md`:

- **:77** "Launchpad checklist completion is backed by real progress/activity state" →
  `checklist-state.ts:41-51` (`LaunchpadChecklistCompletionState` + named `sources`),
  `:105-119` (`hasBackendIntegrationSetup`), `:121-159` (`hasBackendFirstTaskCompletion`),
  `:161-196` (`resolveLaunchpadChecklistCompletionState` fetching
  `/backend/chat/settings/integrations` and `/backend/profile/onboarding/activity?limit=20`).
  Consumer: `launchpad/page.tsx:291-295`, `:339` `|| checklistCompletionState.firstTaskComplete`,
  `:353` `complete: checklistCompletionState.integrationComplete`.
- **:118** team invites → `checklist-state.ts:91-103` `hasBackendTeamSetup`, `/backend/team/overview`
  (fetched `:171`), `overview.members?.some((member) => member.isCurrentUser !== true)` /
  live-invite check. Consumer `launchpad/page.tsx:346` `complete: checklistCompletionState.teamComplete`.
- **:120** integrations → `checklist-state.ts:105-119`, `integration.connected === true` /
  `status === "connected"`/`"configured"` / `field.hasValue === true`. Consumer
  `launchpad/page.tsx:353`.
- **:122** first workspace entry → `checklist-state.ts:121-159`,
  `completedSteps.has("first-action-completed")`, `onboardingStatus === "activated"`,
  `normalizeToken(record.eventType) === "activation"` from the activity endpoint (`:173`).
  Consumer `launchpad/page.tsx:339`; `:190-194` `unavailableSources`.
- **V0_1:77** (`APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md`) → same three helpers with line
  ranges plus the three `launchpad/page.tsx` consumer lines. Only that row touched.

Also replaced now-false `Gap:` sub-lines with `Evidence:` (boxes still unchecked) on
`onboarding:55`, `onboarding:74`, `onboarding:207`.

## Checks run

```
bun test src/app-shell/onboarding/essentials.test.ts      (cwd apps/app-shell-app)
  -> 13 pass, 0 fail, 57 expect() calls  (final run, after the await fix)
bun run quality:shell-boundaries
  -> App shell boundary guard passed. ... Known baseline: 10 violation(s).
tsc -p <narrow tsconfig: essentials.ts, essentials.test.ts, OnboardingPage.tsx, onboarding/page.tsx>
  -> no errors in my files. Remaining: TS2307 bun:test / next/headers / lucide-react /
     @wa-aas/checkout-core (module resolution under the narrow project), and pre-existing
     TS2339 title/description/maturity at onboarding/page.tsx:272-275 inside the
     already-uncommitted registryWorkspaceOptions block I did not author.
bun test src/app-shell/onboarding/ src/app/components/LaunchpadPage.onboarding.test.ts \
         src/app/onboarding/ src/app-shell/routes.test.ts
  -> 49 pass, 6 fail. All 6 failures are src/app-shell/routes.test.ts sandbox-manifest
     assertions (routes.test.ts does not import essentials; I touched no manifest/routes file).
     Pre-existing.
```

Blocked by host memory exhaustion (49-57 GB/64 GB used, swap 16382/16384 full):

```
bun run quality:shell-cross-app        -> OOM (SIGABRT) at default heap, 2 GB, and 8 GB
bun run check-types (root, full turbo) -> 46m38s, 14 packages failed repo-wide (airtable,
   forms-react, notification-service, chat-gateway, project-management-app, ui-kit, ...)
   i.e. branch baseline is already red; not attributable.
node design_system/base/mirrored-components/tooling/generate-kit.mjs -> ENOMEM
```

## Deferred

- **Kotlin compile not run.** `:app-shell` builds into chat-gateway (~16 min cold) — deferred
  per instruction. `OnboardingWorkspace.kt` change is 5 added `const val` lines plus 5 set
  entries, same shape as the existing 6; no new imports, no signature change.
- **`bun run quality:shell-cross-app`** — must be re-run by qa-verifier on a machine with
  memory. Structurally it should pass: the guard only inspects lines matching
  `/\b(?:import|from|export|require\.context|path\.resolve|declare module)\b|@import/`
  (`check-cross-app-dependencies.mjs:53-54`), and the `services/**` path in my test is on its
  own string line with no such token.
- **Full `bun run check-types`** — re-run when the box is healthy.

## Incident (disclose to conductor)

`design_system/base/mirrored-components/.../OnboardingPage.tsx` is a **generated mirror**, and
`apps/app-shell-app/src/app/onboarding/page.tsx:5` imports `OnboardingPage` from
`@wa-aas/ui-kit/...`, i.e. the mirror — so source edits are inert until the mirror regenerates.
Running `generate-kit.mjs` hit ENOMEM partway, after rewriting 8 mirror files. I snapshotted the
whole mirror tree beforehand (`scratchpad/mirror-snapshot/`), and restored the 7 files that are
not mine (`chart.tsx`, `utils.ts`, `LaunchpadPage.tsx`, `ToolsPage.tsx`,
`AuthPage.accessibility.test.ts`, `CompanySettingsPanel.tsx`, `ProfilePage.tsx`) byte-for-byte —
verified with `cmp` (all OK). During the restore one `cp` failed with ENOMEM and left
`ProfilePage.tsx` (agent 4's mirror) at 0 bytes; it was immediately re-written with `dd` and
`cmp`-verified identical to the snapshot. `git status --porcelain design_system/base/mirrored-components`
is back to its original 57 entries. Only the `OnboardingPage.tsx` mirror carries new content.

Integrity verified afterwards: `wc -l` matches source (1462 = 1462), the file's tail is the real
component close, and `find design_system/base/mirrored-components -type f -size 0` returns
nothing.

Because the generator cannot run on this host, the final mirror was **hand-patched to
generator-equivalent output**, not generated: I copied the source file and applied the only two
transforms the generator makes to it (`from "@wa-aas/ui-kit/apps/app-shell-app/src/app/components/DeferredLaunchpadShader"`
→ `from "./DeferredLaunchpadShader"`, same for `ThemeModeToggle`), then wrote it with `dd`.
`diff source mirror` now shows exactly those two lines and nothing else. qa-verifier should
re-run `bun run --cwd design_system/base/mirrored-components generate` plus
`bun run check:ui-drift` on a machine with memory to confirm byte-equality.
