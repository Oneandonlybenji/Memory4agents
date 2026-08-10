---
status: active
source-report: .agents/reports/frontend-and-design/APP_HEADER_CLASS_UNIFICATION_REPORT_2026-06-30.md
source-basename: APP_HEADER_CLASS_UNIFICATION_REPORT_2026-06-30.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/APP_HEADER_CLASS_UNIFICATION_REPORT_2026_06_30_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# APP_HEADER_CLASS_UNIFICATION_REPORT_2026_06_30 — execution checklist

Source report: `APP_HEADER_CLASS_UNIFICATION_REPORT_2026-06-30.md` (`.agents/reports/frontend-and-design/APP_HEADER_CLASS_UNIFICATION_REPORT_2026-06-30.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** App Header Class Unification Report - 2026-06-30 — sections: 2026-06-30 Retry Update; Scope; Implementation Summary; Applied Header Roots; Guard Updates; Proof Collected; Current Proof Status; Notes For Continuation.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/APP_HEADER_CLASS_UNIFICATION_REPORT_2026-06-30.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 2026-06-30 Retry Update

- [ ] Assess & close: `bun test apps/app-shell-app/src/app-shell/workspace-patterns.test.ts` now passes with `11 pass, 0 fail`.
- [ ] Assess & close: `bun test apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.test.ts` now passes with `6 pass, 0 fail`.
- [ ] Assess & close: `bun apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.mjs` now passes for `11 device surfaces` and `15 stylesheet entrypoints`.
- [ ] Assess & close: `bun run --cwd design_system/base/mirrored-components check:drift` remains split to `.agents/knowledge-base/Scrolls/checklists/ui-kit-mirror-drift-cleanup-checklist-2026-06-30.md` because the remaining orphan/gap files are unrelated to the `app-header` rollout.
- [ ] Assess & close: Runtime retry found `http://127.0.0.1:3000/healthz` returning `200 OK` for `app-shell`, but `bun run dev:app-shell` still fails the Docker readiness gate and `SKIP_DOCKER_DEPS=true bun run dev:frontend` still fails the CRM build on missing `@wa-aas/search-contract` and `./use-search-providers`.
- [ ] Assess & close: Unsandboxed Playwright proof against `http://127.0.0.1:3000/sandbox` and `/sandbox/tools` at `1440x900` found one `.app-header` with class `device-surface-header app-header device-surface-app-header z-30` and no header/main overlap. Screenshots and JSON results are in `/tmp/app-header-class-2026-06-30`.
- [ ] Assess & close: Mobile `390x844` sandbox proof is blocked by `useAppMode must be used within an AppModeProvider`; `/workspace` and `/workspace/crm` redirect to login; `/` renders saved-access/proxy-unavailable state.

### Phase 3 — Scope

- [ ] Assess & close: Shared app shell frame and loading chrome.
- [ ] Assess & close: Inline app chrome headers for CRM, Chat, Creative, Finance, and Project Management.
- [ ] Assess & close: Public frontend header copies.
- [ ] Assess & close: Sandbox workspace header copies.
- [ ] Assess & close: Generated UI-kit mirror copies for the app-shell/public header files.
- [ ] Assess & close: Static guard updates that make `app-header` part of the device-surface class contract.
- [ ] Assess & close: Page-level report/list/card headers such as `crm-page-header`, `creative-page-header`, `finance-page-header`, and `workspace-page-header`.
- [ ] Assess & close: Full browser/runtime visual verification.

### Phase 4 — Implementation Summary

- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/responsive-breakpoint-tokens.css`
- [ ] Assess & close: `.app-header`
- [ ] Assess & close: `.device-surface-app-header`

### Phase 5 — Applied Header Roots

- [ ] Assess & close: `design_system/base/mirrored-components/apps/app-shell-app/platform/app-shell/src/components/workspace-app-frame.tsx`
- [ ] Assess & close: `design_system/base/mirrored-components/apps/app-shell-app/platform/app-shell/src/components/workspace-shell-loading.tsx`
- [ ] Assess & close: `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/frontend/FrontendHeader.tsx`

### Phase 6 — Guard Updates

- [ ] Assess & close: `apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.mjs`
- [ ] Assess & close: from `libraries/platform/app-shell/src/styles`
- [ ] Assess & close: to `libraries/platform/app-shell/src/style`
- [ ] Assess & close: `apps/app-shell-app/src/app-shell/workspace-patterns.test.ts`

### Phase 7 — Notes For Continuation

- [ ] Assess & close: Treat `app-header` as the new semantic class for app chrome. Keep `device-surface-app-header` until consumers and guards no longer depend on it.
- [ ] Assess & close: Do not apply `app-header` to page-section headers by default. Those still have app-specific page header systems.
- [ ] Assess & close: If converting this report into a checklist, split it into two tracks:
- [ ] Assess & close: header-class adoption cleanup, including retiring old compatibility references when safe;
- [ ] Assess & close: broader guard recovery, including UI-kit drift, stale workspace-pattern paths, and device-surface token coverage.
- [ ] Assess & close: The `.agents/reports/` lane is ignored by Git through `**/reports/`; verify this report and index entry by direct file read instead of `git status`.

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/APP_HEADER_CLASS_UNIFICATION_REPORT_2026-06-30.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
