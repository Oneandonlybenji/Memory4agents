# UI Kit Mirror Drift Cleanup Checklist

Last updated: 2026-06-30
Status: open - split from app header checklist broad guard recovery
Source checklist: `.agents/knowledge-base/Scrolls/checklists/app-header-class-unification-checklist-2026-06-30.md`

This checklist captures mirror drift that blocks `bun run --cwd design_system/base/mirrored-components check:drift` but is not specific to the `app-header` class rollout.

## Current Failure Snapshot

Command:

```bash
bun run --cwd design_system/base/mirrored-components check:drift
```

Observed on 2026-06-30:

- `canonical files`: 334
- `origin present`: 323/334
- `orphan`: 11
- `gap`: 58

## Orphan Files To Remove Or Repoint

- [ ] `apps/app-shell-app/platform/app-shell/src/preferences/backend-api-path.ts`
- [ ] `apps/crm-tool/src/features/crm-core/components/CrmMessageComposer.tsx`
- [ ] `apps/crm-tool/src/features/crm-core/components/CrmNotesPanel.tsx`
- [ ] `apps/crm-tool/src/features/growth/components/WorkflowBuilder/SchemaStepConfigFields.tsx`
- [ ] `apps/crm-tool/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilderBridge.tsx`
- [ ] `apps/crm-tool/src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx`
- [ ] `apps/crm-tool/src/features/growth/components/WorkflowBuilder/WorkflowLifecyclePanel.tsx`
- [ ] `apps/crm-tool/src/features/growth/components/WorkflowBuilder/config.ts`
- [ ] `apps/crm-tool/src/features/growth/components/WorkflowBuilder/schema-step-validation.ts`
- [ ] `apps/crm-tool/src/features/growth/components/WorkflowBuilder/solid-workflow-builder-logic.ts`
- [ ] `apps/crm-tool/src/features/growth/components/calendar/CalendarShared.tsx`

## Gap File Families To Reconcile

- [ ] App Shell platform/app-shell source gaps, including `backendOrigin.ts`, device-surface exports, hooks, offline route state, route contracts, and app-shell index exports.
- [ ] App Shell app API/component gaps, including chat integrations, Google Calendar, onboarding analytics, session context, Twilio, and Tool Workbench files.
- [ ] Chat app source gaps, including app root, runtime config, loading/error files, offline continuity, query client, route contract, and CRM feature panels.

## Completion Criteria

- [ ] Repoint active canonical files to current source owners or remove stale mirrored canonical files.
- [ ] Regenerate mirrored components with `bun run --cwd design_system/base/mirrored-components generate`.
- [ ] Rerun `bun run --cwd design_system/base/mirrored-components check:drift` and record a passing result here.
