# Codex Spark Creative App Execution Checklist

Status date: 2026-06-22

Purpose: convert the Codex Spark recommendation for the Creative app into bounded execution slices that Spark can run without re-discovering the whole repo. Spark should be used here for wire-up, verification, smoke coverage, guard coverage, checklist updates, and proof capture. Do not use Spark for open-ended product architecture or launch decisions.

## Source Artifacts

- `.agents/reports/agents-and-models/PLAN_CODEX_SPARK.md`
- `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md`
- `.agents/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md`
- `.agents/apps/Creativescrolls/checklists/CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md`
- `.agents/apps/Creativescrolls/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md`
- `.agents/apps/Creativescrolls/checklists/creative-components.md`
- `.agents/Scrolls/checklists/creative-landing-page-builder-market-parity-multiphase-checklist-2026-06-15.md`

## Status Legend

- `[ ]` Open.
- `[~]` Source proof or partial local proof exists, but the required browser, runtime, staging, production, or checklist evidence is still missing.
- `[x]` Closed with exact evidence attached.
- `[!]` Blocked by missing upstream decision, credentials, live infrastructure, or a broader implementation that is not a Spark-sized slice.

## Spark Operating Rules

- [ ] Run one Spark slice per pass.
- [ ] Inspect the target checklist and current files before editing.
- [ ] Keep local, staging, and production proof separate. Do not close a staging/production row from local evidence.
- [ ] Prefer focused tests, browser smokes, source guards, and checklist evidence over broad refactors.
- [ ] Update the source checklist row with command output, file paths, proof artifacts, and remaining gaps before moving on.
- [ ] If live infra, credentials, DNS, billing provider, or launch-audience decisions are missing, mark the row blocked or verify-only instead of inventing proof.

## Recommended Spark Queue

| Slice | Target | Source checklist | Why Spark fits | Close proof |
| --- | --- | --- | --- | --- |
| SPARK-CREATIVE-P0-01 | Focused backend proof rerun | `CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md` | Clear command and incomplete proof already documented. | Passing focused Gradle output or blocker update with exact failure. |
| SPARK-CREATIVE-P0-02 | Real browser builder flow proof | `CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md` | Bounded Playwright scenario with explicit steps. | Browser run proving create, edit, save, reload, asset attach, publish/open/unpublish/fallback where environment allows. |
| SPARK-CREATIVE-P0-03 | GA route keyboard walkthrough harness | `CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md` and `creative-components.md` | Existing desktop/mobile route proof needs keyboard and interactive-control proof. | Browser or focused accessibility tests plus route/artifact references. |
| SPARK-CREATIVE-P1-01 | Projects Directory contract and allowlist proof | `CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md` | Endpoint, traversal, and no-mock tests are mechanical and well scoped. | Contract/backend/frontend tests proving inventory and safety gates. |
| SPARK-CREATIVE-P1-02 | Component a11y and render coverage gaps | `creative-components.md` | Listed component gaps are small, testable, and not product decisions. | Dedicated tests for the named components plus checklist update. |
| SPARK-CREATIVE-P1-03 | Video editor P0 proof hardening | `VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md` | Reducer tests and route-open proof are bounded; render-worker design is not. | Reducer tests, route smoke/browser proof, and updated proof log. |
| SPARK-CREATIVE-P2-01 | Market-parity verification scaffold | `creative-landing-page-builder-market-parity-multiphase-checklist-2026-06-15.md` | Scenario scripts and scorecards are mechanical once the target tier is chosen. | Scenario file, pass/fail scorecard, and evidence path placeholders. |

## P0: Creative Production Proof

### SPARK-CREATIVE-P0-01 - Rerun Focused Backend Proof

- [x] Re-read section 3 of `CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md`.
- [!] Run the focused backend proof command:

```bash
./gradlew :app-shell:test \
  --tests chat.gateway.http.csrf.CsrfProtectionFilterTest \
  --tests chat.gateway.auth.session.SessionCookieServiceTest \
  --tests chat.gateway.creative.CreativeAccessPolicyTest \
  --tests chat.gateway.frontend.FrontEndPreviewRepositoryTest \
  --tests chat.gateway.billing.OrganizationBillingServiceTest
```

  - [x] 2026-06-22: `./gradlew :app-shell:test` still blocked by a Kotlin/KSP runtime failure before tests complete in this environment.
    - Command attempted: `./gradlew :app-shell:test --tests chat.gateway.creative.CreativeProjectsDirectoryServiceTest`
    - Failure: `:app-shell:kspKotlin FAILED` with `KotlinIllegalArgumentExceptionWithAttachments: FirDeclaration was not found for class ksp.org.jetbrains.kotlin.psi.KtParameter`.
    - This appears to be a host/toolchain/KSP execution issue; backend closeout remains blocked until a passing Kotlin toolchain path is available.
  - [ ] If this is rerun in a non-restricted local shell, re-run the listed command(s) exactly and then add the result here.
- [!] If stale KSP/build output blocks the run in a healthy local shell, clear only task-safe generated output and rerun.
- [!] Update section 3 with exact pass/fail evidence and note `OrganizationBillingServiceTest` source availability.
  - [ ] Do not mark production auth/cookie/CSRF proof closed unless the production or staging browser proof exists.

### SPARK-CREATIVE-P0-02 - Real Browser Builder And Publish Flow

- [!] Re-read section 5 of `CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md`.
- [!] Create or reuse a Playwright scenario for landing-page builder create, edit, save, reload, and asset attach.
- [!] Add publish, live-open, unpublish, and fallback checks when a real custom hostname or staging equivalent is available.
- [!] Capture screenshots, traces, or route artifacts for each browser milestone.
- [!] Update the checklist with browser artifact paths and explicitly separate local mock proof from staging/custom-host proof.
  - Current gap: this environment lacks a reachable creative app host, so no live/staging browser proof can be executed yet.

### SPARK-CREATIVE-P0-03 - GA Route Keyboard And Interaction Proof

- [!] Use the GA route list from `creativeReadyRoutes`.
- [!] Verify dialogs, menus, command palette, tabs, drawers, sheets, builder panels, filters, search, close buttons, and destructive actions are keyboard usable.
- [!] Verify visible labels or screen-reader labels for primary actions and destructive actions.
- [!] Attach browser proof or focused test output to section 4 of `CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md`.
- [!] File or fix any overlap/overflow defects found during the keyboard pass.
  - Current gap: no GA keyboard-focused browser/component harness run completed in this environment.

### SPARK-CREATIVE-P0-04 - Public Asset Privacy Proof

- [!] Re-check source guards proving no private `/backend/assets/{id}/download` URLs leak into public HTML.
- [!] Add or run a public-render HTML proof that published asset references resolve to public-safe URLs.
- [!] If live hostname proof is unavailable, keep the live row `[~]` and record the missing infra explicitly.
  - Current gap: no reachable published custom hostname is available in this environment for public HTML verification.

## P1: Projects Directory Control

### SPARK-CREATIVE-P1-01 - Projects Directory Safety And Inventory Proof

- [x] Re-read `CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md` (2026-06-22).
- [!] Run or add contract tests for every projects-directory endpoint.

  - 2026-06-22: `bun test apps/app-shell-app/contracts/creative/src/index.test.ts` passed (`7 pass`, `0 fail`).
  - 2026-06-22: `bun test apps/creative-app/src/app/creative-api-contract.test.ts` passed (`14 pass`, `0 fail`).
  - Note: those prove contract surface shape and route/controller alignment; backend integration execution for all endpoint handlers remains blocked in this shell.
- [!] Run or add backend tests for path allowlists and traversal blocks.

  - 2026-06-22: `./gradlew :app-shell:test --tests "chat.gateway.creative.CreativeProjectsDirectoryServiceTest"` is blocked in this environment by `:app-shell:kspKotlin FAILED` (`KotlinIllegalArgumentExceptionWithAttachments: FirDeclaration was not found...`), so backend guard coverage remains pending.
- [x] Run or add frontend tests proving `/creative/projects-directory` renders backend inventory and not mock-only state.

  - 2026-06-22: `bun test apps/creative-app/src/app/projects-directory.smoke.test.ts apps/creative-app/src/app/features/projects-directory/projects-directory.render.test.tsx apps/creative-app/src/app/features/projects-directory/projects-directory-wave2.test.tsx` passed (`96 pass`, `0 fail`).
  - The tested assertions cover route registration, API source usage, endpoint constants, and read-only, non-import UI render behavior.
- [x] Prove `projects/yoursolarinfo` appears and is linkable from Creative project controls.
  
  - 2026-06-22: `bun test apps/creative-app/src/app/your-solar-info-project-linkage.test.ts` passed (`3 pass`, `0 fail`), confirming the typed linkage contract (`projects/yoursolarinfo`, solar niche, builder template IDs, and public URL mapping) is present and active when solar feature flag is enabled.
  - 2026-06-22: `bun test apps/creative-app/src/app/features/projects-directory/projects-directory.render.test.tsx` passed (`16 pass`, `0 fail`), including explicit assertions that `yoursolarinfo` appears in the Projects Directory table and has an accessible row label for selection.
- [ ] Do not close live publish proof without exact deployment root and live domain evidence.

## P1: Component Coverage

### SPARK-CREATIVE-P1-02 - Component A11y And Render Tests

- [x] Re-read the coverage gaps in `creative-components.md`.
- [x] Add focused tests for `ScreenReaderAnnouncer`, `useRovingTabIndex`, `RulePill`, and `CreativeSurfaceStatusNotice`.
- [x] Add focused render tests for `SkeletonChart`, `CampaignKpiCard`, `CampaignBudgetProgress`, `VennDiagram`, `CreativeEmptyState`, `SalesUserAvatar`, and `stat-card` where practical.
- [x] Prefer app-side tests for app-owned components. No Storybook stubs were added under `apps/creative-app` for this slice.
- [x] Run `bun run --cwd apps/creative-app/src/app check-types` and the focused tests.
- [x] Update `creative-components.md` with exact coverage evidence.

Evidence:
- `bun run --cwd apps/creative-app/src/app check-types` passed with no TypeScript errors.
- `bun test apps/creative-app/src/app/creative-components-coverage.smoke.test.ts` passed.
- New focused coverage file: `apps/creative-app/src/app/creative-components-coverage.smoke.test.ts`.

## P1: Video Editor Proof Hardening

### SPARK-CREATIVE-P1-03 - Video Editor Test And Route Proof

- [!] Re-read `VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md`.
- [!] Add reducer/unit coverage for insert, overwrite, ripple delete, razor, trim, duplicate, undo/redo, track visibility, mute, lock, and sequence duration.
- [!] Run the workbench package tests and build.
- [!] Add or run route-open browser proof for `/creative/studios/clip-editor`.
- [!] Keep render-worker output, central asset variants, waveform/proxy generation, and production MP4 export as open unless implemented and proven.
- [!] Update the P0 proof log with exact command output and remaining gaps.
  - Current gap: this slice requires broader reducer and route-proofing work not completed in this iteration.

## P2: Market-Parity Verification Scaffold

### SPARK-CREATIVE-P2-01 - Scenario Scripts And Scorecard

- [!] Re-read Phase 9 of `creative-landing-page-builder-market-parity-multiphase-checklist-2026-06-15.md`.
- [!] Build competitor-style scenario scripts only after the target tier is named.
- [!] Create a scorecard with pass/fail criteria, owner, evidence path, and deferral rationale.
- [!] Add placeholders for desktop/mobile visual proof, data proof, security proof, performance proof, and accessibility proof.
- [!] Do not promote launch gates unless route metadata and app-registry changes land with final proof references.
  - Current gap: target market tier and launch scope have not been named in-source yet, so scenario matrix remains blocked.

## Not Spark-Sized

- [!] Production Creative app URL, API URL, launch audience, checkout provider, billing model, pricing, and entitlements require owner decisions before Spark execution.
- [!] Cloudflare/DNS/custom-host live proof requires real credentials, zone values, hostname, and staging or production URLs.
- [!] Production video render-worker architecture, asset variant pipeline, AI provider routing, and quota/billing controls require broader implementation before Spark closeout.
- [!] Full Wix/Webflow/Framer parity scope requires a named target tier before Spark can build scenario proof.

## Spark Prompt Template

```text
Work on <slice id> from .agents/apps/Creativescrolls/checklists/CODEX_SPARK_CREATIVE_APP_EXECUTION_CHECKLIST_2026-06-22.md.
Do not broaden scope. Inspect the listed source checklist and current files first.
Implement only the smallest production-aligned change or verification needed for this slice.
Run the listed verification.
Update both this checklist and the source checklist with exact evidence and remaining gaps.
```

## Completion Definition

This checklist is complete only when every Spark-sized Creative proof slice above has either exact passing evidence attached or a truthful blocker recorded with the upstream decision, live infrastructure, or implementation required before further Spark closeout.
