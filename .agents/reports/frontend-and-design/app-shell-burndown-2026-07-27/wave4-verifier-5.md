# Wave 4 / Verifier 5 — Shell onboarding

## Already-satisfied verdicts
All 5 cited rows CONFIRMED — line ranges in `apps/app-shell-app/src/app/launchpad/checklist-state.ts` (41-51 `LaunchpadChecklistCompletionState`, 91-103 `hasBackendTeamSetup`, 105-119 `hasBackendIntegrationSetup`, 121-159 `hasBackendFirstTaskCompletion`, 161-196 `resolveLaunchpadChecklistCompletionState`) read verbatim as claimed. Consumers verified with `grep -n checklistCompletionState apps/app-shell-app/src/app/launchpad/page.tsx`: line 291 (call site), 339 (`firstTaskComplete`), 346 (`teamComplete`), 353 (`integrationComplete`) — exact match. FLIPPED.

## New-work verdicts
- Row "The current UI posts step progress..." (line 75) — flip. Purely a frontend claim; `OnboardingPage.tsx:707` posts to `ONBOARDING_PROGRESS_ENDPOINT`, `essentials.ts` builder verified, 13/13 tests pass incl. `posts step progress from the onboarding wizard`.
- Row "Frontend and backend allowed workspace IDs match" (line 55) — **REJECTED, left open**. `git diff --stat -- services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/` shows `OnboardingWorkspace.kt` (+22/-0) AND an unrelated `ProfileService.kt` (+18/-11) both uncompiled in the working tree. Kotlin syntax reads correctly (matches existing pattern, `ShellAppId` union in `subapps.ts:3` = exactly the 11 constants in `OnboardingWorkspace.kt`), but Gradle/kotlinc is forbidden here and H5 (`APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md`) defines this row as backend IDs the server "honors" at runtime — an uncompiled change cannot prove that. Ruling: **uncompiled backend changes never close a runtime-behavior row**; they may close a frontend-only or test-coverage row (see next).
- QA row "Unit tests cover allowed workspace parity" (line 209) — flip, but corrected stale evidence: file claimed "14 pass / 0 fail"; actual `bun test src/app-shell/onboarding/essentials.test.ts` = **13 pass, 0 fail, 57 expect() calls**. Fixed the number in the Verify line (a refresh verifier would have re-opened it on the wrong count).
- Boundary check: `OnboardingPage.tsx`/`essentials.ts` have zero `services/**` imports. `essentials.test.ts:24` does `readFileSync(new URL("../../../../../services/App-Shell/.../OnboardingWorkspace.kt", ...))` — confirmed this is NOT an import/require/export statement (the enforced `scripts/quality/check-boundaries-yml.mjs` `extractImportSpecifiers` regex only matches `import|export ... from`, `import(...)`, `require(...)` string literals — a `readFileSync(new URL(...))` call matches none of them). No boundary violation per the actual enforced check. Flagged as a soft precedent (existing `LaunchpadPage.onboarding.test.ts` reads only within `apps/**`; this is the first test to read into `services/**`) — not a violation, worth conductor awareness.

## Activation hook verdicts
All 4 CONFIRMED with `activateOnboarding(...)` calls + live routes:
- finance: `bank-accounts.tsx:108`, route `routes.ts:17`.
- customer-success: `AccountDetailPage.tsx:61`, route `routes.tsx:41` (`accounts/:accountId`).
- legal: `contract-preview.tsx:237`, route `routes.tsx:66`.
- product: `ProductRecordDetailPage.tsx:31`, route `routes.tsx:29-413` (6 kinds).
All 4 FLIPPED, stale "Gap:" sub-lines replaced with dated evidence.
V0_1:79 refusal CONFIRMED correct — `grep -rn activateOnboarding( apps/tech-app/src` = zero hits; tech-app is in H1's ten-app v0.1 set and still has no hook, so the "every v0.1 app" row cannot close. Not flipped (untouched, as instructed).

## INCIDENT AUDIT
**Risk verdict: LOW — hand-patch verified generator-equivalent and complete, restore verified clean.**
- `diff` between live `OnboardingPage.tsx` and its mirror shows exactly the 2 claimed import rewrites, nothing else (1462/1462 lines).
- Completeness (advisor-flagged gap, closed): `grep -c '@wa-aas/ui-kit/apps/app-shell-app/' <mirror>` = **0** — no missed specifier the generator would have rewritten differently.
- Verified against the actual generator source (`generate-kit.mjs:114-120`, `rewriteSameAppShellDeepImports`/`toRelativeImport`): same-directory deep imports reduce to `./Name`, exactly what was hand-patched.
- Caveats to flag: `tooling/generate-kit.mjs` itself is uncommitted-modified (328 changed lines in this working tree), so "generator-equivalent" is proven against the working-tree generator, not HEAD. `check:ui-drift` will fail regardless of this patch — the mirror tree already carries 57 dirty entries incl. real deletions (crm-tool WorkflowBuilder, creative landing-page-builder) from other unrelated agents' WIP; don't misattribute that red to this incident.
- 7 restored files: 5 (`chart.tsx`, `utils.ts`, `AuthPage.accessibility.test.ts`, `CompanySettingsPanel.tsx`, `backend/ProfilePage.tsx`) show **zero** git diff vs HEAD — clean restore. 2 (`LaunchpadPage.tsx`, `ToolsPage.tsx`) show as `M` with small (18/28-line) import-only diffs against their live sources, non-truncated, proper closing tails — consistent with legitimate pre-existing WIP, not corruption. No 0-byte files anywhere in the mirror tree.
- Note: mirror `backend/ProfilePage.tsx` is substantially stale vs its live source (missing an entire accessibility feature set — Toggle/Field aria wiring, password/TOTP validation) — this is agent-4's WIP never regenerated, pre-dates and is unrelated to this incident, restore did not change that staleness either way.

## Rows flipped
`onboarding-completeness-checklist-2026-06-03.md`: line 75 (UI posts progress), 78 (Launchpad checklist completion — real progress/activity), 95/97/99/101 (Finance/Success/Legal/Product activation hooks, with evidence rewritten), 120/122/124 (team invites/integrations/first-workspace-entry), 209 (QA parity unit tests, evidence number corrected 14→13).
`APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md`: line 77 only, as scoped.

## Rows rejected + why
`onboarding-completeness-checklist-2026-06-03.md` line 55 ("Frontend and backend allowed workspace IDs match") — left open, dated note added. Uncompiled Kotlin (`OnboardingWorkspace.kt` + unrelated-but-adjacent uncompiled `ProfileService.kt` edit in the same file/package) cannot prove the runtime-honors claim H5 requires; Gradle forbidden under the resource emergency.
`APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md` row 79 ("every v0.1 app" activation hooks) — not touched, confirmed correctly out of scope (tech-app still has zero hooks).
