---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md
source-basename: SANDBOX_COMPONENT_CLASSIFICATION.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/SANDBOX_COMPONENT_CLASSIFICATION_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# SANDBOX_COMPONENT_CLASSIFICATION — execution checklist

Source report: `SANDBOX_COMPONENT_CLASSIFICATION.md` (`.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Sandbox Component Classification — sections: Summary; Component Table; P3 Deleted Files; P7 Deleted Files; Remaining Follow-Up Candidates.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Summary

- [ ] Assess & close: The live CRM tab set and responsive/dashboard helpers remain sandbox-only UI.
- [ ] Assess & close: The full-SPA chrome remains isolated under `SandboxSpaLayout.tsx`.
- [ ] Assess & close: `MobileHeader.tsx` and `UserAvatar.tsx` remain workspace-ui compatibility
- [ ] Assess & close: P4 added `FilterBar.tsx`, `GrowthMetrics.tsx`, and
- [ ] Assess & close: Seven files had no live importer and were deleted in P3.
- [ ] Assess & close: Four additional mobile/status files had no App Shell route/import evidence and
- [ ] Assess & close: Primitive duplicate migrations in P2: none. The live sandbox components

### Phase 3 — P3 Deleted Files

- [ ] Assess & close: `DeviceInfoModal.tsx`
- [ ] Assess & close: `EnhancedModal.tsx`
- [ ] Assess & close: `KeyboardShortcuts.tsx`
- [ ] Assess & close: `MiscModal.tsx`
- [ ] Assess & close: `PartnerAgentChat.tsx`
- [ ] Assess & close: `PixelTrackingExample.tsx`
- [ ] Assess & close: `chat/ChatPreferenceControls.tsx`

### Phase 4 — P7 Deleted Files

- [ ] Assess & close: `MobileChatDemo.tsx`
- [ ] Assess & close: `MobileChatInput.tsx`
- [ ] Assess & close: `SystemStatusBar.tsx`
- [ ] Assess & close: `TokenUsageCard.tsx`

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
