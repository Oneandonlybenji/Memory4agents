# Chat App Class-Attachment Scan (2026-04-29)

Scope:
- Repo: `/home/benjamin/workspace/WA-AAS`
- Searched for inline `style={...}` usage in `apps/*/src`
- Focused on chat-app class attachment and repo-wide style debt ranking

## Scan Method

- Counted `style={...}` usage with `rg`.
- Grouped counts by app and top file.
- Separated static presentation debt from runtime layout values.
- Refactored the riskiest chat-app accent styles into shared chat theme classes.

## App-Level Inline-Style Totals

- `crm-tool`: **4206**
- `creative-app`: **878**
- `sandbox`: **558**
- `project-management`: **290**
- `app-shell-next`: **133**
- `finance-app`: **38**
- `chat-app`: **12** (down from 66 in the prior report)

Total in `apps/`: **6115**

## Top Files By Inline-Style Count

1. `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-editor.tsx` - 222
2. `apps/crm-app/src/features/admin/pages/brand-themes.tsx` - 200
3. `apps/crm-app/src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx` - 197
4. `apps/crm-app/src/features/documents/pages/documents.tsx` - 158
5. `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-detail.tsx` - 154
6. `apps/crm-app/src/features/documents/pages/document-editor.tsx` - 149
7. `apps/crm-app/src/features/lead-magnets/pages/lead-magnets.tsx` - 141
8. `apps/crm-app/src/features/documents/pages/document-detail.tsx` - 135
9. `apps/crm-app/src/features/decks/pages/decks-list.tsx` - 128
10. `apps/sandbox/src/pages/tech/CICDPage.tsx` - 128

## Chat-App Remaining Inline Styles

Current `chat-app` inline style files:

- `apps/chat-app/chat_components/ChatArea.tsx` - 2
- `apps/chat-app/chat_components/InboxView.tsx` - 2
- `apps/chat-app/chat_components/ProjectInboxQueue.tsx` - 2
- `apps/chat-app/chat_components/ProjectPanel.tsx` - 2
- `apps/chat-app/chat_components/VirtualizedFilterList.tsx` - 2
- `apps/chat-app/chat_components/VideoImagePanel.tsx` - 1
- `apps/chat-app/chat_components/VoiceMessagePanel.tsx` - 1

The remaining target-file styles are behavior-driven:

- `ChatArea.tsx`: virtualizer total height and row `translateY(...)`
- `VideoImagePanel.tsx`: camera range progress CSS variable
- `VoiceMessagePanel.tsx`: live waveform bar height

## Updates Completed

Theme and settings:

- Added `--chat-accent` publishing in `SettingsContext`.
- Added shared chat theme classes for accent surfaces, soft accent surfaces, primary actions, command chips, file drop active state, watch quick replies, message bubble variants, read receipts, emoji category selection, and camera/video states.

Target chat files:

- `VideoImagePanel.tsx`: moved simulated feed, feedback icon, feature badge, selected platform buttons, format chips, feature toggles, capture icons, captured-photo icon, and send button styling to classes.
- `FileAttachmentModal.tsx`: moved drag active border, upload icon surface, upload icon color, and browse button styling to classes.
- `VoiceMessagePanel.tsx`: moved mic badge, waveform color/paused opacity, and insert button state styling to classes.
- `ChatArea.tsx`: moved command suggestion chip and composer send button styling to classes.
- `WatchChatView.tsx`: moved quick reply toggle and send button styling to classes.
- `AgentHomeView.tsx`: moved autopilot color, command suggestion chip, and composer send button styling to classes.
- `MessageBubble.tsx`: moved current-user bubble, read receipt icon, and current-user avatar styling to classes.
- `EmojiPicker.tsx`: moved overlay/panel styling and selected category styling to classes.

## Remaining Repo Risk

The highest style debt is no longer in `chat-app`. The next largest class-attachment work is concentrated in:

- `crm-tool` lead magnet, document, deck, growth, and research screens.
- `creative-app` visual/editor surfaces.
- `sandbox` technical demo pages.

## Validation

- Targeted style scan confirms the 8 updated chat files now retain only runtime layout styles.
- Full app scan confirms `chat-app` is down to 12 inline style lines total.

Date: 2026-04-29
