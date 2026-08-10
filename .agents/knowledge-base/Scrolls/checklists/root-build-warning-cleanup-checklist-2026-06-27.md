# Root Build Warning Cleanup Checklist

Last updated: 2026-06-27
Scope: warning inventory from the repo-root `bun run build` path in `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/030b4058661a168e5de36cd4b36e76dd3b5cca0144f482a9239d6350b8137e1f`.
Closeout status: closed. The exact root `bun run build` completed end to end, fixed warning classes were removed, and retained warnings are documented below.

## Source Evidence

- Initial app/root warning capture: `bun run build > /tmp/wa-aas-bun-run-build-latest.log 2>&1`.
- Initial app/root capture result: passed in the sandbox as `OK Build complete for all in 8m 24s`, with `chat-gateway` and `model-management` skipped by sandbox network/socket restrictions.
- Initial full service warning source: `apps/app-shell-app/.turbo/runtime/logs/build-workspace-build-all-chat-gateway-1782523585513.json`.
- Final exact root command: `bun run build`.
- Final root result: `OK Build complete for all in 15m 46s`.
- Final durable warning summary: `.agents/knowledge-base/Scrolls/indexes/root-build-warning-summary-2026-06-27.md`.
- Final full-build Turbo logs:
  - `apps/app-shell-app/.turbo/runtime/logs/build-workspace-build-all-app-shell-app-1782528681271.json`
  - `apps/app-shell-app/.turbo/runtime/logs/build-workspace-build-all-remaining-apps-1782528834111.json`
  - `apps/app-shell-app/.turbo/runtime/logs/build-workspace-build-all-1-non-app-1782529118729.json`
  - `apps/app-shell-app/.turbo/runtime/logs/build-workspace-build-all-chat-gateway-1782529128160.json`
- Focused proof logs:
  - Creative build: `apps/app-shell-app/.turbo/runtime/logs/build-workspace-build-units-creative-creative-app-1782526627317.json`
  - App Shell build: `apps/app-shell-app/.turbo/runtime/logs/build-workspace-build-units-shell-app-shell-app-1782526862558.json`
  - Model-management web build: `apps/app-shell-app/.turbo/runtime/logs/build-workspace-build-units-model-management-1-non-app-1782527153073.json`
  - Backend build: `apps/app-shell-app/.turbo/runtime/logs/build-workspace-build-units-backend-chat-gateway-1782528087815.json`
- Creative runtime smoke: `bun run --cwd apps/creative-app/src/app start` reached `Ready in 9.6s`; `curl` returned `200 text/html` for `/creative/`, `/creative/recreate`, and `/creative/2026-05-27T20-39-29-857Z_advanced_dupe`.

## Accepted Remaining Warnings

- Next `Experiments (use with caution)` banners are accepted build output for the existing Next config flags. Owner: app/frontend platform. Revisit trigger: remove or change the experimental flags, or re-check after a Next upgrade changes the banner behavior.
- Turbo dirty-hash warning remains accepted for this dirty/restricted checkout state: `failed to get git status for dirty hash: Git error:`. Owner: developer tooling. Revisit trigger: if clean-worktree root builds still emit it, or if Turbo cache/hash policy starts relying on the dirty hash for release gating.

## Phase 0 - Preserve And Reproduce The Inventory

- [x] Capture the current app/root warning classes from a fresh `bun run build` log.
- [x] Extract the latest full `chat-gateway` Gradle/Kotlin warning classes from Turbo structured logs.
- [x] Record that the sandboxed root rerun skipped `chat-gateway` and `model-management`.
- [x] Run the exact root `bun run build` in an environment that does not skip Gradle targets and attach a durable warning summary.
- [x] Capture or prove the current `model-management` warning surface.
- [x] Add a reusable warning-extraction command or script so future closeout does not depend on chat history or ephemeral `/tmp` logs.

## Phase 1 - Root, Turbo, And Next Build Warnings

- [x] Resolve or document the non-standard `NODE_ENV` warning in `app-shell-app`.
  - Current warning: Next reports a non-standard `NODE_ENV` value during `app-shell-app:build`.
  - Evidence required: root build no longer emits the warning, or a repo-owned note explains why the wrapper intentionally sets this value.
- [x] Resolve or document the non-standard `NODE_ENV` warning in `webApp`.
  - Current warning: Next reports a non-standard `NODE_ENV` value during `webApp:build`.
  - Evidence required: root build no longer emits the warning, or a repo-owned note explains why the wrapper intentionally sets this value.
- [x] Classify the Next `Experiments (use with caution)` banners for all app builds.
  - Current apps: `app-shell-app`, `game-app`, `legal-app`, `product-app`, `chat-app`, `creative-app`, `crm-app`, `project-management-app`, `finance-app`, `tech-app`.
  - Evidence required: either the experiment settings are treated as accepted Next output, or the relevant configs are adjusted and the root build output is updated.
- [x] Resolve or document the Turbo dirty-hash warning.
  - Current warning: `WARNING failed to get git status for dirty hash: Git error:`
  - Evidence required: root build no longer emits the warning in a dirty worktree, or docs mark it as expected when Git status is restricted or unusually dirty.

## Phase 2 - Creative React Router Compatibility Warnings

- [x] Identify the dependency mismatch behind Creative webpack warnings.
  - Current source: `react-router-dom@6.30.3` reexports/imports symbols missing from the resolved `react-router` package.
  - Evidence required: dependency graph or lockfile inspection explains which package pair is mismatched.
- [x] Fix or intentionally pin the Creative React Router dependency pair.
  - Current missing exports: `UNSAFE_useRouteId`, `json`, `UNSAFE_useRoutesImpl`, and `UNSAFE_logV6DeprecationWarnings`.
  - Current import traces pass through `ListTemplatesPage.tsx` and `ContentTemplatesPage.tsx`, then `creative_components/routes.tsx`, `creative_components/App.tsx`, and `src/next/ClientRoot.tsx`.
  - Evidence required: `creative-app` builds without these webpack warnings, or the package pin is documented as an accepted temporary compatibility state.
- [x] Verify Creative templates routes after the dependency fix.
  - Evidence required: focused Creative build plus route/runtime smoke proof for the affected template pages.

## Phase 3 - Gradle And JVM Native Access Warnings

- [x] Decide whether to configure Gradle JVM native access.
  - Current warnings:
    - `A restricted method in java.lang.System has been called`
    - `java.lang.System::load has been called by net.rubygrapefruit.platform.internal.NativeLibraryLoader`
    - `Use --enable-native-access=ALL-UNNAMED to avoid a warning for callers in this module`
    - `Restricted methods will be blocked in a future release unless native access is enabled`
  - Evidence required: Gradle build no longer emits these warnings under the current JDK, or the warning is documented as a Gradle/JDK compatibility notice with an owner and revisit trigger.

## Phase 4 - App Shell Kotlin Warning Cleanup

- [x] Remove or justify redundant `@param` annotation targets in App Shell Kotlin code.
  - Current files:
    - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/artifacts/ArtifactBlobStorage.kt:38`
    - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/assets/AssetObjectStorage.kt:128`
    - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/registration/SignupUserRolePolicy.kt:9`
    - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/registration/SignupUserRolePolicy.kt:11`
    - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/registration/SignupUserRolePolicy.kt:13`
    - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionAuthCache.kt:53`
    - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/csrf/CsrfProtectionConfiguration.kt:14`
    - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/memory/MemoryHotStore.kt:38`
  - Evidence required: `chat-gateway` Gradle build no longer emits redundant annotation target warnings for these files.
- [x] Replace unchecked map/list casts in App Shell Kotlin code with typed parsing helpers or guarded casts.
  - Current files:
    - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunDirectSendService.kt:85`
    - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/organizationadmin/OrganizationSecurityEventRepository.kt:94`
    - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunHandlers.kt:76`
    - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunHandlers.kt:152`
    - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunHandlers.kt:206`
    - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunHandlers.kt:277`
    - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunHandlers.kt:455`
  - Evidence required: `chat-gateway` Gradle build no longer emits unchecked cast warnings for these files.

## Phase 5 - Chat Gateway And Service Kotlin Warning Cleanup

- [x] Replace unchecked CRM enrichment casts with typed parsing helpers or guarded casts.
  - Current files:
    - `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/enrichment/CrmCompanyEnrichmentService.kt:376`
    - `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/enrichment/CrmContactEnrichmentService.kt:935`
    - `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/enrichment/CrmPropertyEnrichmentService.kt:389`
    - `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/enrichment/CrmPropertyEnrichmentService.kt:394`
    - `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/enrichment/CrmPropertyEnrichmentService.kt:395`
  - Evidence required: `chat-gateway` Gradle build no longer emits unchecked cast warnings for these files.
- [x] Replace the unchecked Pipedrive CRM sync cast.
  - Current file: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/pipedrive/PipedriveCrmSyncService.kt:177`
  - Evidence required: `chat-gateway` Gradle build no longer emits this warning.
- [x] Fix Kotlin annotation-default-target warnings in Mailgun models.
  - Current files:
    - `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunModels.kt:33`
    - `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunModels.kt:53`
    - `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunModels.kt:55`
    - `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunModels.kt:73`
  - Evidence required: warning is removed by explicit annotation targets or compiler configuration, with behavior preserved.
- [x] Remove or justify the redundant annotation target in Creative service Kotlin code.
  - Current file: `services/creative/creative-service/creative/CreativeProjectsDirectoryService.kt:35`
  - Evidence required: Gradle build no longer emits the warning, or the annotation target is documented as intentional.
- [x] Resolve or document the multiple Kotlin daemon sessions warning.
  - Current warning: `Detected multiple Kotlin daemon sessions at`
  - Evidence required: clean Gradle build no longer emits this warning, or docs explain how to clear daemon state and when this warning is harmless.

## Phase 6 - Build Closeout

- [x] Run focused proof for each fixed warning group before the full root build.
  - Suggested gates: focused Creative build, focused `chat-gateway` Gradle build, and exact root `bun run build`.
- [x] Run exact root `bun run build` end to end after all warning fixes.
  - Evidence required: final wrapper result is passing and the warning inventory is updated with the remaining count.
- [x] Mark any intentionally retained warnings as accepted with owner, rationale, and revisit trigger.
- [x] Update this checklist with final command output summaries and durable proof paths.
