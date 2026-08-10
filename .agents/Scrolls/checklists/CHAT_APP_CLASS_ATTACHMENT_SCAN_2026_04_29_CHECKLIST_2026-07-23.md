---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/chat-app-class-attachment-scan-2026-04-29.md
source-basename: chat-app-class-attachment-scan-2026-04-29.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9
queued-from: .agents/Scrolls/checklists-queue/CHAT_APP_CLASS_ATTACHMENT_SCAN_2026_04_29_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# CHAT_APP_CLASS_ATTACHMENT_SCAN_2026_04_29 — execution checklist

Source report: `chat-app-class-attachment-scan-2026-04-29.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/chat-app-class-attachment-scan-2026-04-29.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Chat App Class-Attachment Scan (2026-04-29) — sections: Scan Method; App-Level Inline-Style Totals; Top Files By Inline-Style Count; Chat-App Remaining Inline Styles; Updates Completed; Remaining Repo Risk; Validation.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/chat-app-class-attachment-scan-2026-04-29.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Scan Method

- [ ] Assess & close: Counted `style={...}` usage with `rg`.
- [ ] Assess & close: Grouped counts by app and top file.
- [ ] Assess & close: Separated static presentation debt from runtime layout values.
- [ ] Assess & close: Refactored the riskiest chat-app accent styles into shared chat theme classes.

### Phase 3 — App-Level Inline-Style Totals

- [ ] Assess & close: `crm-tool`: **4206**
- [ ] Assess & close: `creative-app`: **878**
- [ ] Assess & close: `sandbox`: **558**
- [ ] Assess & close: `project-management`: **290**
- [ ] Assess & close: `app-shell-next`: **133**
- [ ] Assess & close: `finance-app`: **38**
- [ ] Assess & close: `chat-app`: **12** (down from 66 in the prior report)

### Phase 4 — Top Files By Inline-Style Count

- [ ] Assess & close: `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-editor.tsx` - 222
- [ ] Assess & close: `apps/crm-app/src/features/admin/pages/brand-themes.tsx` - 200
- [ ] Assess & close: `apps/crm-app/src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx` - 197
- [ ] Assess & close: `apps/crm-app/src/features/documents/pages/documents.tsx` - 158
- [ ] Assess & close: `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-detail.tsx` - 154
- [ ] Assess & close: `apps/crm-app/src/features/documents/pages/document-editor.tsx` - 149
- [ ] Assess & close: `apps/crm-app/src/features/lead-magnets/pages/lead-magnets.tsx` - 141
- [ ] Assess & close: `apps/crm-app/src/features/documents/pages/document-detail.tsx` - 135

### Phase 5 — Chat-App Remaining Inline Styles

- [ ] Assess & close: `apps/chat-app/chat_components/ChatArea.tsx` - 2
- [ ] Assess & close: `apps/chat-app/chat_components/InboxView.tsx` - 2
- [ ] Assess & close: `apps/chat-app/chat_components/ProjectInboxQueue.tsx` - 2
- [ ] Assess & close: `apps/chat-app/chat_components/ProjectPanel.tsx` - 2
- [ ] Assess & close: `apps/chat-app/chat_components/VirtualizedFilterList.tsx` - 2
- [ ] Assess & close: `apps/chat-app/chat_components/VideoImagePanel.tsx` - 1
- [ ] Assess & close: `apps/chat-app/chat_components/VoiceMessagePanel.tsx` - 1
- [ ] Assess & close: `ChatArea.tsx`: virtualizer total height and row `translateY(...)`

### Phase 6 — Updates Completed

- [ ] Assess & close: Added `--chat-accent` publishing in `SettingsContext`.
- [ ] Assess & close: Added shared chat theme classes for accent surfaces, soft accent surfaces, primary actions, command chips, file drop active state, watch quick replies, message bubble variants, read receipts, emoji category selection, and camera/video states.
- [ ] Assess & close: `VideoImagePanel.tsx`: moved simulated feed, feedback icon, feature badge, selected platform buttons, format chips, feature toggles, capture icons, captured-photo icon, and send button styling to classes.
- [ ] Assess & close: `FileAttachmentModal.tsx`: moved drag active border, upload icon surface, upload icon color, and browse button styling to classes.
- [ ] Assess & close: `VoiceMessagePanel.tsx`: moved mic badge, waveform color/paused opacity, and insert button state styling to classes.
- [ ] Assess & close: `ChatArea.tsx`: moved command suggestion chip and composer send button styling to classes.
- [ ] Assess & close: `WatchChatView.tsx`: moved quick reply toggle and send button styling to classes.
- [ ] Assess & close: `AgentHomeView.tsx`: moved autopilot color, command suggestion chip, and composer send button styling to classes.

### Phase 7 — Remaining Repo Risk

- [ ] Assess & close: `crm-tool` lead magnet, document, deck, growth, and research screens.
- [ ] Assess & close: `creative-app` visual/editor surfaces.
- [ ] Assess & close: `sandbox` technical demo pages.

### Phase 8 — Validation

- [ ] Assess & close: Targeted style scan confirms the 8 updated chat files now retain only runtime layout styles.
- [ ] Assess & close: Full app scan confirms `chat-app` is down to 12 inline style lines total.

### Phase 9 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/chat-app-class-attachment-scan-2026-04-29.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
