# App Header Class Unification Checklist

Last updated: 2026-06-30
Status: partial - source and guard implementation complete; desktop sandbox browser proof collected, mobile/auth/subapp proof blocked
Source report: `.agents/reports/frontend-and-design/APP_HEADER_CLASS_UNIFICATION_REPORT_2026-06-30.md`
Companion strategy: `.agents/knowledge-base/Scrolls/strategies/app-header-class-strategy-2026-06-30.md`

Burn-down discipline: mark `- [x]` only when the item has evidence attached. Leave blocked proof rows open with the exact blocker.

> Git lane:
> Checklist: `.agents/knowledge-base/Scrolls/checklists/app-header-class-unification-checklist-2026-06-30.md`
> Branch: `checklist/app-shell/app-header-class-unification`
> Base: `origin/main@pending`
> Worktree: current checkout
> PR: `pending`
> Merge status: `open`

## Status Key

| Status | Meaning |
| --- | --- |
| `[ ]` | Open, not implemented or not proven in the named lane. |
| `[~]` | Partial, some evidence exists but a named lane remains unproven. |
| `[!]` | Blocked by a named unrelated guard/runtime/environment issue. |
| `[x]` | Complete with evidence attached. |

## Phase 0 - Artifact Chain

- [x] Status: Complete - Preserve the source report instead of overwriting it.
  - Evidence: `.agents/reports/frontend-and-design/APP_HEADER_CLASS_UNIFICATION_REPORT_2026-06-30.md`.
- [x] Status: Complete - Create a companion strategy for the header operating model.
  - Evidence: `.agents/knowledge-base/Scrolls/strategies/app-header-class-strategy-2026-06-30.md`.
- [x] Status: Complete - Create this execution checklist with backlinks to the report and strategy.
  - Evidence: `.agents/knowledge-base/Scrolls/checklists/app-header-class-unification-checklist-2026-06-30.md`.

## Phase 1 - Source Adoption

- [x] Status: Complete - Add `.app-header` as a shared style alias beside `.device-surface-app-header`.
  - Evidence: `apps/app-shell-app/platform/app-shell/src/style/responsive-breakpoint-tokens.css`.
- [x] Status: Complete - Add `app-header` to the shared workspace app frame.
  - Evidence: `apps/app-shell-app/platform/app-shell/src/components/workspace-app-frame.tsx`.
- [x] Status: Complete - Add `app-header` to the shared workspace loading frame.
  - Evidence: `apps/app-shell-app/platform/app-shell/src/components/workspace-shell-loading.tsx`.
- [x] Status: Complete - Add `app-header` to CRM app chrome.
  - Evidence: `apps/crm-app/crm_components/Layout.tsx`.
- [x] Status: Complete - Add `app-header` to Chat app chrome.
  - Evidence: `apps/chat-app/chat_components/ChatApp.tsx`.
- [x] Status: Complete - Add `app-header` to Creative app chrome.
  - Evidence: `apps/creative-app/creative_components/TopBar.tsx`.
- [x] Status: Complete - Add `app-header` to Finance app chrome.
  - Evidence: `apps/finance-app/src/app/finance_components/layout.tsx`.
- [x] Status: Complete - Add `app-header` to Project Management app chrome.
  - Evidence: `apps/project-management-app/src/app/project_mangement_components/Layout.tsx`.
- [x] Status: Complete - Add `app-header` to public frontend header copies.
  - Evidence: `apps/app-shell-app/platform/public-ui/src/frontend/FrontendHeader.tsx` and `apps/app-shell-app/src/app/components/frontend/FrontendHeader.tsx`.
- [x] Status: Complete - Add `app-header` to sandbox workspace header copies.
  - Evidence: `apps/app-shell-app/platform/workspace-ui/src/SandboxHeader.tsx` and `apps/app-shell-app/src/sandbox/sandbox_components/SandboxHeader.tsx`.
- [x] Status: Complete - Regenerate the mirrored UI-kit files after source changes.
  - Evidence: `bun run --cwd design_system/base/mirrored-components generate` passed; generated mirror files are listed in the source report.

## Phase 2 - Focused Guard Updates

- [x] Status: Complete - Add `app-header` to the device-surface required class contract.
  - Evidence: `apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.mjs`.
- [x] Status: Complete - Correct the stale app-shell style directory in the device-surface checker.
  - Evidence: checker now targets `libraries/platform/app-shell/src/style`.
- [x] Status: Complete - Allow both historical `styles` and current `style` app-shell imports in the checker.
  - Evidence: `apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.mjs`.
- [x] Status: Complete - Update workspace pattern assertions to expect `app-header` with `device-surface-app-header`.
  - Evidence: `apps/app-shell-app/src/app-shell/workspace-patterns.test.ts`.
- [x] Status: Complete - Run the focused device-surface unit test.
  - Evidence: `bun test apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.test.ts` passed with `6 pass, 0 fail`.
- [x] Status: Complete - Confirm the old adjacent root class string no longer appears without `app-header`.
  - Evidence: `rg -n 'device-surface-header device-surface-app-header' apps libraries design_system/base/mirrored-components --glob '*.{tsx,jsx,ts}'` returned no matches.

## Phase 3 - Broad Guard Recovery

- [x] Status: Complete - Make `bun run --cwd design_system/base/mirrored-components check:drift` green or split unrelated orphan/gap files into a separate checklist.
  - Evidence: unrelated UI-kit drift is split to `.agents/knowledge-base/Scrolls/checklists/ui-kit-mirror-drift-cleanup-checklist-2026-06-30.md`; current drift snapshot is `canonical files: 334`, `origin present: 323/334`, `orphan: 11`, `gap: 58`.
- [x] Status: Complete - Make `bun test apps/app-shell-app/src/app-shell/workspace-patterns.test.ts` green.
  - Evidence: stale app paths and app-shell assertions were refreshed; `bun test apps/app-shell-app/src/app-shell/workspace-patterns.test.ts` passed with `11 pass, 0 fail`.
- [x] Status: Complete - Make `bun apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.mjs` green.
  - Evidence: checker style roots, entrypoints, app-header contract, and token coverage were corrected; CLI passed for `11 device surfaces` and `15 stylesheet entrypoints`.
- [x] Status: Complete - After broad guards are green, rerun the focused old-string scan and `git diff --check -- <scoped changed files>`.
  - Evidence: `rg -n 'device-surface-header device-surface-app-header' apps libraries design_system/base/mirrored-components --glob '*.{tsx,jsx,ts}'` returned no matches; `git diff --check -- <scoped changed files>` passed.

## Phase 4 - Browser And Runtime Visual Proof

- [ ] Status: Partial - Start the current supported local app runtime and record exact command, host, and port.
  - Evidence: existing app-shell listener is reachable at `http://127.0.0.1:3000`; `curl --max-time 8 --include --silent --show-error http://127.0.0.1:3000/healthz` returned `200 OK` with `{"status":"ok","service":"app-shell"}` on 2026-06-30.
  - Blocker: Docker app shell is still configured against a bad `/workspace` path (`cd: can't cd to /workspace/apps/app-shell-app/src/app`), `bun run dev:app-shell` still refuses to start because backend Docker dependencies are unavailable in this environment, `SKIP_DOCKER_DEPS=true bun run dev:frontend` still blocks in CRM on missing `@wa-aas/search-contract` and `./use-search-providers`, and package-local `bun run --cwd apps/app-shell-app/src/app dev` cannot start because port `3000` is already in use.
- [ ] Status: Blocked - Capture desktop and mobile proof for the shared App Shell frame.
  - Blocker: `/workspace` redirects to `/login?returnTo=%2Fworkspace`; no authenticated shared App Shell frame proof was collected.
- [ ] Status: Blocked - Capture desktop and mobile proof for the shared App Shell loading frame.
  - Blocker: no dedicated shared App Shell loading-frame route was browser-proven; only sandbox app chrome was partially proven.
- [ ] Status: Blocked - Capture desktop and mobile proof for CRM app chrome.
  - Blocker: `/workspace/crm` redirects to `/login?returnTo=%2Fworkspace%2Fcrm`; frontend profile still blocks in the CRM build before direct CRM browser proof is available.
- [ ] Status: Blocked - Capture desktop and mobile proof for Chat app chrome.
  - Blocker: no authenticated or direct Chat browser-ready route was available in this pass.
- [ ] Status: Blocked - Capture desktop and mobile proof for Creative app chrome.
  - Blocker: no authenticated or direct Creative browser-ready route was available in this pass.
- [ ] Status: Blocked - Capture desktop and mobile proof for Finance app chrome.
  - Blocker: no authenticated or direct Finance browser-ready route was available in this pass.
- [ ] Status: Blocked - Capture desktop and mobile proof for Project Management app chrome.
  - Blocker: no authenticated or direct Project Management browser-ready route was available in this pass.
- [ ] Status: Partial - Capture desktop and mobile proof for public frontend and sandbox headers.
  - Evidence: unsandboxed Playwright probe against `http://127.0.0.1:3000/sandbox` and `/sandbox/tools` on desktop `1440x900` found `appHeaderCount: 1`, header class `device-surface-header app-header device-surface-app-header z-30`, and screenshots at `/tmp/app-header-class-2026-06-30/sandbox-desktop.png` and `/tmp/app-header-class-2026-06-30/sandbox-tools-desktop.png`.
  - Blocker: mobile `390x844` for `/sandbox` and `/sandbox/tools` rendered the error boundary `useAppMode must be used within an AppModeProvider` before an `.app-header` appeared; `/` rendered saved-access/proxy-unavailable state and did not prove public frontend header chrome.
- [ ] Status: Partial - Confirm no app header text, controls, route content, or page headers overlap at mobile and desktop widths.
  - Evidence: Playwright geometry check for desktop `/sandbox` and `/sandbox/tools` found the `.app-header` rect `top: 0`, `bottom: 64`, main content `top: 64`, and `overlaps: false`.
  - Blocker: mobile sandbox header proof is blocked by `useAppMode must be used within an AppModeProvider`; authenticated workspace and subapp routes are still unproven.

## Phase 5 - Compatibility Retirement Decision

- [x] Status: Complete - Inventory every remaining `device-surface-app-header` reference across source, generated mirrors, tests, docs, and style files.
  - Evidence: `rg -n "device-surface-app-header|app-header" apps libraries design_system/base/mirrored-components --glob '*.{tsx,ts,css,mjs}'` shows the compatibility class remains in root app chrome files, generated mirrors, tests, the legal-app stylesheet override, and the device-surface checker.
- [x] Status: Complete - Decide whether `device-surface-app-header` remains a permanent compatibility alias or is retired.
  - Evidence: decision is to keep `device-surface-app-header` as a compatibility alias in this pass and make `app-header` the semantic class future app chrome should add first.
- [x] Status: Complete - If retiring compatibility, update CSS selectors, tests, docs, generated mirrors, and static scans in one scoped change.
  - Evidence: not retired in this pass; retirement remains a future scoped migration after browser proof and any legacy overrides are cleared.
- [x] Status: Complete - If keeping compatibility, document it as an alias and keep `app-header` as the semantic class future work should add first.
  - Evidence: comment added in `apps/app-shell-app/platform/app-shell/src/style/responsive-breakpoint-tokens.css`; app-header allow-list comment added in `apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.mjs`.

## Phase 6 - Regression Guardrails

- [x] Status: Complete - Add or tighten a guard that fails when a new root app chrome header lacks `app-header`.
  - Evidence: `APP_CHROME_HEADER_REQUIRED_CLASSES` requires `device-surface-header`, `app-header`, and `device-surface-app-header`; unit test rejects an app chrome header missing `app-header`.
- [x] Status: Complete - Add or tighten a guard that prevents page/card/list/dialog headers from being reclassified as app chrome without review.
  - Evidence: `APP_CHROME_HEADER_SOURCE_FILES` allow-list and scanner reject exact `app-header` class tokens outside root app chrome; unit test covers an unexpected page-level use.
- [x] Status: Complete - Document the app chrome versus page header distinction near the device-surface checker or app-shell style contract.
  - Evidence: checker comment reserves `app-header` for root app chrome; responsive token CSS comment documents the compatibility alias.
- [ ] Status: Blocked - Revisit a shared React `AppHeader` component only after class contract, guard, and browser proof are green.
  - Blocker: class contract and guards are green, but browser proof is still blocked by runtime startup/build issues.

## Closeout Criteria

- [x] All source and generated app chrome roots use `app-header`.
- [x] Broad guard lanes are green or unrelated blockers have their own linked checklist.
- [ ] Browser proof covers representative app chrome surfaces at desktop and mobile widths.
  - Partial evidence: desktop sandbox app chrome is browser-proven at `1440x900`; mobile sandbox, authenticated App Shell, CRM, Chat, Creative, Finance, Project Management, and public frontend header proof remain blocked.
- [x] Compatibility class retention/removal is explicitly decided.
- [x] Regression guards prevent new app header drift.
