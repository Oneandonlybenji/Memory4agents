# App Header Class Strategy

Last updated: 2026-06-30
Status: operating strategy; source implementation and static guard recovery complete, browser proof is partial
Owner lane: app-shell platform + per-app frontend owners
Source report: `.agents/reports/frontend-and-design/APP_HEADER_CLASS_UNIFICATION_REPORT_2026-06-30.md`
Companion checklist: `.agents/knowledge-base/Scrolls/checklists/app-header-class-unification-checklist-2026-06-30.md`

## Goal

Make `app-header` the semantic class for WA-AAS app chrome headers, keep existing `device-surface-app-header` compatibility until consumers are safely migrated, and give future app work a clear rule for which headers are app chrome versus page or card headers.

This strategy is based on the 2026-06-30 source pass recorded in the source report. That pass added `app-header` to current app chrome roots and kept the compatibility class in place.

## Current State

Confirmed source implementation:

- `.app-header` is now styled beside `.device-surface-app-header` in `apps/app-shell-app/platform/app-shell/src/style/responsive-breakpoint-tokens.css`.
- Shared shell chrome has `app-header` in `workspace-app-frame.tsx` and `workspace-shell-loading.tsx`.
- Current app chrome roots have `app-header` in CRM, Chat, Creative, Finance, and Project Management.
- Public frontend header copies and sandbox workspace headers also have `app-header`.
- UI-kit mirror files were regenerated after the source changes.
- `apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.mjs` treats `app-header` as part of the required device-surface contract.

Known proof gaps and current blockers:

- Full `check-device-surfaces.mjs` now passes after token, style-root, stylesheet-entrypoint, and app-header contract recovery.
- `workspace-patterns.test.ts` now passes after stale app paths and app-shell expectations were refreshed.
- UI-kit drift is split to `.agents/knowledge-base/Scrolls/checklists/ui-kit-mirror-drift-cleanup-checklist-2026-06-30.md`; that drift is unrelated to the `app-header` rollout.
- Browser/runtime visual proof is partial: desktop sandbox app chrome was proven on `http://127.0.0.1:3000/sandbox`, but mobile sandbox fails before header render, authenticated workspace routes redirect to login, and subapp chrome remains unproven.

## Definition

`app-header` applies only to root app chrome: the persistent top toolbar/header that belongs to a running app surface or the shell frame around it.

Examples that should use `app-header`:

- App Shell workspace frame header.
- App Shell loading frame header.
- Root app toolbar/header in CRM, Chat, Creative, Finance, Project Management, public frontend, and sandbox surfaces.

Examples that should not use `app-header` by default:

- Page titles and page toolbars, such as `crm-page-header`, `creative-page-header`, `finance-page-header`, or `workspace-page-header`.
- Card headers, table headers, dialog headers, list section headers, marketing site headers, and report headers.
- Feature-specific local components that are below the app chrome layer.

## Target Model

Use a class contract first:

- Every root app chrome header includes `app-header`.
- Every current root app chrome header keeps `device-surface-app-header` until compatibility references are audited and removed.
- Layout, sticky behavior, spacing, border, background, and responsive treatment stay centralized in the app-shell style contract.
- App-specific header internals can keep local classes for layout details, but the root chrome hook should be common.

Do not create a shared React `AppHeader` component yet. The current surfaces have different child structures, app actions, loading states, and routing contexts. A class-level standard gives immediate consistency without forcing app-specific behavior through a premature abstraction. Revisit a component only after the guard and browser proof lanes are green and the duplicated structure is measured.

## Rollout Phases

### Phase 0 - Preserve Compatibility

Keep both classes on app chrome roots:

```text
app-header device-surface-app-header
```

This avoids breaking older style imports, tests, loaders, and device-surface checks while `app-header` becomes the new semantic hook.

### Phase 1 - Close Guard Drift

Recover the broader guard lanes before removing compatibility. Current status: complete for the `app-header` pass, with unrelated mirror drift split into its own checklist.

- Fix or split the pre-existing UI-kit mirror drift surfaced by `bun run --cwd design_system/base/mirrored-components check:drift`.
- Fix stale path and unrelated expectation drift in `apps/app-shell-app/src/app-shell/workspace-patterns.test.ts`.
- Fix the broader device-surface CLI gaps in `libraries/platform/ui/tokens.css`, `apps/sandbox/src/index.css`, and `apps/tech-app/src/index.css`, or move those gaps into a separate blocker checklist if they are intentionally out of scope.

### Phase 2 - Prove The Visual Contract

Collect browser proof for representative desktop and mobile widths:

- Shared App Shell frame and loading frame.
- CRM, Chat, Creative, Finance, and Project Management app chrome.
- Public frontend header.
- Sandbox workspace header.

Proof should confirm:

- Header height remains stable.
- Sticky behavior and top offsets work.
- Header text and action controls do not overlap.
- Mobile breakpoints preserve scanability and control access.
- Page-level headers still render independently below app chrome.

### Phase 3 - Decide Compatibility Retirement

Only after Phase 1 and Phase 2 are green:

- Inventory every `device-surface-app-header` reference.
- Decide whether the old class remains as a permanent alias or is removed.
- If removed, update CSS selectors, tests, docs, generated mirrors, and scans in one change.
- Keep a rollback path by making the removal small and source-verifiable.

### Phase 4 - Prevent Regression

Add or tighten guardrails so new app headers do not fork the pattern:

- Static scan: root app chrome headers must include `app-header`.
- Static scan: new adjacent `device-surface-header device-surface-app-header` strings without `app-header` fail.
- Documentation: app chrome versus page header definition lives near the device-surface checker or app-shell style contract.
- Optional later abstraction: create an `AppHeader` component only if multiple apps still duplicate enough structure after the class contract is stable.

## Architecture Guardrails

- Keep `app-header` owned by app-shell platform styles, not by individual apps.
- Do not move page-header systems into app chrome without design review.
- Do not remove `device-surface-app-header` while any guard, generated mirror, runtime loader, or external consumer still relies on it.
- Keep generated mirror files in sync after source changes.
- Keep proof lanes separate: source implementation, generated mirror, static scan, guard tests, browser proof, and runtime proof are different claims.

## Verification Gates

Focused source and mirror proof:

```bash
bun run --cwd design_system/base/mirrored-components generate
rg -n 'device-surface-header device-surface-app-header' apps libraries design_system/base/mirrored-components --glob '*.{tsx,jsx,ts}'
git diff --check -- <scoped changed files>
```

Focused guard proof:

```bash
bun test apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.test.ts
```

Broad guard proof:

```bash
bun run --cwd design_system/base/mirrored-components check:drift
bun test apps/app-shell-app/src/app-shell/workspace-patterns.test.ts
bun apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.mjs
```

`check:drift` still reports unrelated mirror orphan/gap files and is tracked in the linked UI-kit mirror drift cleanup checklist. The workspace-pattern and device-surface commands pass for this rollout.

Browser proof should record exact host, routes, viewport sizes, and screenshots or equivalent visual evidence. Current partial proof is `/sandbox` and `/sandbox/tools` on `http://127.0.0.1:3000` at `1440x900`; mobile `390x844` is blocked by `useAppMode must be used within an AppModeProvider`.

## Success Criteria

- Every current root app chrome header uses `app-header`.
- Page-level headers are not accidentally reclassified as app chrome.
- The compatibility class is retained or retired by explicit decision, not incidental cleanup.
- Full device-surface and workspace-pattern guard lanes are green or their unrelated blockers are split into separate checklists.
- Browser proof covers representative desktop and mobile views for the shell and active app surfaces.
