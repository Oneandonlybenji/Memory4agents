# Project-to-Chat Link Quick Checklist

Use this checklist to verify that project records in Project Management open the correct chat inbox context.

## Scope

- Confirms `/projects` entry points are passing `channel=assistant-project` plus `projectId` into chat.
- Confirms chat updates the active project selection when navigating between projects.

## Pre-checks

- [ ] `apps/project-management` and `apps/chat-app` are running in the same environment.
- [ ] User account has project and conversation data visible in both apps.
- [ ] Browser URL can include query params (no custom URL rewriting that strips them).

## Navigation Checks

- [ ] Open the `Projects` workspace and open any project link (Sidebar, Dashboard, Workload, or Matrix view).
- [ ] Confirm the opened URL resembles `/chat?channel=assistant-project&projectId=...`.
- [ ] Confirm `projectName` is present when available in the same URL query.
- [ ] In chat, verify the project panel title/header reflects the selected project.

## Project Switching Checks

- [ ] From chat, click back to a different project in Projects workspace.
- [ ] Confirm the chat route updates to a different `projectId`.
- [ ] Confirm the chat project inbox updates to the newly selected project without requiring a manual reload.
- [ ] Confirm the previously selected project is not still active after the switch.

## Manual URL Switch Check

- [ ] Copy one valid project URL with a `projectId` for Project A and open it in chat.
- [ ] Navigate in the same tab by editing the URL to a valid Project B URL and loading.
- [ ] Confirm the active project updates to Project B after the URL change.

## Negative/Regression Checks

- [ ] Open `/chat` without `channel=assistant-project` and verify it does not force the project inbox.
- [ ] Open `/chat?channel=assistant-project` without `projectId` and verify fallback behavior is stable (does not crash).
- [ ] Open `/chat?channel=assistant-project&projectId=<invalid>` and verify it stays resilient (no uncaught errors).

## Closeout

- [ ] Save results in the build/QA note with the exact project IDs and environment used.
- [ ] If any step fails, capture console errors and the full query string for root-cause debugging.

## Sandbox Tokens/Colors Review (Phase 1)

### Token-link checks

- [x] `apps/sandbox/src/lib/userPreferences.ts` default `accentColor` now uses `var(--sandbox-accent-blue)`.
- [x] `apps/sandbox/src/components/ui/chart.tsx` removed hex-based Recharts selectors and switched to token-based stroke/fill utility classes.
- [x] `apps/sandbox/src/components/DistributionTabEnhanced.tsx` replaced fixed white/black usage in treemap rendering with token vars.
- [x] `apps/sandbox/src/pages/TasksPage.tsx` replaced hardcoded milestone colors (`#a78bfa`, `#db2777`) with sandbox tokens.
- [x] `apps/sandbox/src/pages/TasksPage.tsx` tooltip background/text colors now tokenized (`var(--card)`, `var(--foreground)`).
- [x] `apps/sandbox/src/pages/marketing/ChartsPage.tsx` radial bar label fill now tokenized.

### Known intentional hardcoded cases

- [ ] `apps/sandbox/src/pages/ViewOptionsPage.tsx` and `apps/sandbox/src/index.html` emergency/legacy cache-bypass screens still use fixed static colors and emergency gradients. These are outside normal app token surfaces and are intentionally not linked yet.
- [ ] `apps/sandbox/src/pages/marketing/DesignSystemPage.tsx` contains full color-system example tables and palette definitions that are documentation fixtures by design and should stay literal sample values.
- [ ] `apps/sandbox/src/components/ColorPickerModal.tsx` intentionally keeps broad preset swatches as a static palette; only a few base values were normalized in prior token pass.
