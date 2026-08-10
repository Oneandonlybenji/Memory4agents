# App Header Class Unification Report - 2026-06-30

Status: Partial

Source implementation is complete for the app chrome header class. Static guard recovery is now complete or split to a linked checklist. Browser proof is partial: desktop sandbox app chrome is proven, while mobile sandbox, authenticated workspace, public frontend, and subapp chrome remain blocked by runtime/auth/build issues.

Follow-on artifacts:

- Strategy: [App Header Class Strategy](../../knowledge-base/Scrolls/strategies/app-header-class-strategy-2026-06-30.md)
- Checklist: [App Header Class Unification Checklist](../../knowledge-base/Scrolls/checklists/app-header-class-unification-checklist-2026-06-30.md)

## 2026-06-30 Retry Update

- `bun test apps/app-shell-app/src/app-shell/workspace-patterns.test.ts` now passes with `11 pass, 0 fail`.
- `bun test apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.test.ts` now passes with `6 pass, 0 fail`.
- `bun apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.mjs` now passes for `11 device surfaces` and `15 stylesheet entrypoints`.
- `bun run --cwd design_system/base/mirrored-components check:drift` remains split to `.agents/knowledge-base/Scrolls/checklists/ui-kit-mirror-drift-cleanup-checklist-2026-06-30.md` because the remaining orphan/gap files are unrelated to the `app-header` rollout.
- Runtime retry found `http://127.0.0.1:3000/healthz` returning `200 OK` for `app-shell`, but `bun run dev:app-shell` still fails the Docker readiness gate and `SKIP_DOCKER_DEPS=true bun run dev:frontend` still fails the CRM build on missing `@wa-aas/search-contract` and `./use-search-providers`.
- Unsandboxed Playwright proof against `http://127.0.0.1:3000/sandbox` and `/sandbox/tools` at `1440x900` found one `.app-header` with class `device-surface-header app-header device-surface-app-header z-30` and no header/main overlap. Screenshots and JSON results are in `/tmp/app-header-class-2026-06-30`.
- Mobile `390x844` sandbox proof is blocked by `useAppMode must be used within an AppModeProvider`; `/workspace` and `/workspace/crm` redirect to login; `/` renders saved-access/proxy-unavailable state.

## Scope

Goal: introduce a reusable `app-header` class for app chrome headers and apply it across the WA-AAS app surfaces without removing the existing `device-surface-app-header` compatibility class.

In scope:

- Shared app shell frame and loading chrome.
- Inline app chrome headers for CRM, Chat, Creative, Finance, and Project Management.
- Public frontend header copies.
- Sandbox workspace header copies.
- Generated UI-kit mirror copies for the app-shell/public header files.
- Static guard updates that make `app-header` part of the device-surface class contract.

Out of scope:

- Page-level report/list/card headers such as `crm-page-header`, `creative-page-header`, `finance-page-header`, and `workspace-page-header`.
- Full browser/runtime visual verification.
- Unrelated current diffs already present in CRM, Finance, and Project Management layout files.

## Implementation Summary

`app-header` was added as a semantic class alias beside the existing app header class in:

- `apps/app-shell-app/platform/app-shell/src/style/responsive-breakpoint-tokens.css`

The shared selector now applies the same sticky layout, height, border, background, blur, and responsive gap behavior to:

- `.app-header`
- `.device-surface-app-header`

The existing `device-surface-app-header` class was intentionally kept on every header root so older app-shell, loader, and CSS references continue to work.

## Applied Header Roots

`app-header` was added to the root app chrome header in these source files:

| Surface | File | Status |
| --- | --- | --- |
| Shared app frame | `apps/app-shell-app/platform/app-shell/src/components/workspace-app-frame.tsx` | Complete |
| Shell loading frame | `apps/app-shell-app/platform/app-shell/src/components/workspace-shell-loading.tsx` | Complete |
| CRM | `apps/crm-app/crm_components/Layout.tsx` | Complete |
| Chat | `apps/chat-app/chat_components/ChatApp.tsx` | Complete |
| Creative | `apps/creative-app/creative_components/TopBar.tsx` | Complete |
| Finance | `apps/finance-app/src/app/finance_components/layout.tsx` | Complete |
| Project Management | `apps/project-management-app/src/app/project_mangement_components/Layout.tsx` | Complete |
| Public frontend | `apps/app-shell-app/platform/public-ui/src/frontend/FrontendHeader.tsx` | Complete |
| App Shell frontend component | `apps/app-shell-app/src/app/components/frontend/FrontendHeader.tsx` | Complete |
| Workspace UI sandbox header | `apps/app-shell-app/platform/workspace-ui/src/SandboxHeader.tsx` | Complete |
| App Shell sandbox header | `apps/app-shell-app/src/sandbox/sandbox_components/SandboxHeader.tsx` | Complete |

The UI-kit mirror was regenerated with:

```bash
bun run --cwd design_system/base/mirrored-components generate
```

Generated files updated:

- `design_system/base/mirrored-components/apps/app-shell-app/platform/app-shell/src/components/workspace-app-frame.tsx`
- `design_system/base/mirrored-components/apps/app-shell-app/platform/app-shell/src/components/workspace-shell-loading.tsx`
- `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/frontend/FrontendHeader.tsx`

## Guard Updates

`app-header` was added to `DEVICE_SURFACE_REQUIRED_CLASSES` in:

- `apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.mjs`

That checker was also corrected to use the actual app-shell style directory:

- from `libraries/platform/app-shell/src/styles`
- to `libraries/platform/app-shell/src/style`

The app-shell style import matcher now accepts both historical `styles` and current `style` import paths.

Workspace pattern assertions were updated to require `app-header` alongside `device-surface-app-header` in:

- `apps/app-shell-app/src/app-shell/workspace-patterns.test.ts`

## Proof Collected

### Passing

```bash
bun run --cwd design_system/base/mirrored-components generate
```

Result: passed. The UI-kit mirror regenerated successfully.

```bash
bun test apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.test.ts
```

Result: passed. `4 pass, 0 fail`.

```bash
rg -n 'device-surface-header device-surface-app-header' apps libraries design_system/base/mirrored-components --glob '*.{tsx,jsx,ts}'
```

Result: no matches. There are no remaining root app chrome headers using the old adjacent class string without `app-header`.

```bash
git diff --check -- <scoped changed files>
```

Result: passed. No whitespace errors in the scoped diff.

### Blocked Or Inconclusive

```bash
bun run --cwd design_system/base/mirrored-components check:drift
```

Result: failed on pre-existing UI-kit drift. The output reported existing orphan and gap files, including app-shell and CRM tool paths. This is not specific to the `app-header` change.

```bash
bun test apps/app-shell-app/src/app-shell/workspace-patterns.test.ts
```

Result: failed on pre-existing stale path and expectation drift. Examples include missing paths such as `apps/customer-success/...`, `apps/crm-tool/...`, and `apps/project-management/...`, plus unrelated existing expectations around chat route loading and app-shell export style.

```bash
bun apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.mjs
```

Result: failed after getting past the stale `src/styles` path. Remaining failures are broader pre-existing token and missing-entrypoint gaps, including missing `--surface-*-base/elevated/overlay/border` tokens in `libraries/platform/ui/tokens.css` and missing `apps/sandbox/src/index.css` / `apps/tech-app/src/index.css` entrypoints.

## Current Proof Status

| Lane | Status | Notes |
| --- | --- | --- |
| Source implementation | Complete | All app chrome header roots inspected in this pass use `app-header` with the compatibility class. |
| Generated UI-kit mirror | Complete | Regenerated with `design_system/base/mirrored-components generate`. |
| Static old-string scan | Complete | No source or mirror matches for the old adjacent class string. |
| Focused device-surface unit test | Complete | Validator unit test passes. |
| Full device-surface CLI | Blocked | Broader pre-existing token and entrypoint gaps remain. |
| Workspace pattern test file | Blocked | Pre-existing stale path and expectation drift remains. |
| Browser/runtime visual proof | Open | No dev server/browser pass was run for this report. |

## Notes For Continuation

- Treat `app-header` as the new semantic class for app chrome. Keep `device-surface-app-header` until consumers and guards no longer depend on it.
- Do not apply `app-header` to page-section headers by default. Those still have app-specific page header systems.
- If converting this report into a checklist, split it into two tracks:
  - header-class adoption cleanup, including retiring old compatibility references when safe;
  - broader guard recovery, including UI-kit drift, stale workspace-pattern paths, and device-surface token coverage.
- The `.agents/reports/` lane is ignored by Git through `**/reports/`; verify this report and index entry by direct file read instead of `git status`.
