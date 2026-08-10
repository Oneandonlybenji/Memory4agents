---
status: active
source-report: .agents/reports/app-chat/CHAT_APP_STYLING_REVIEW_AND_TOKEN_FIXES_2026-06-22.md
source-basename: CHAT_APP_STYLING_REVIEW_AND_TOKEN_FIXES_2026-06-22.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/CHAT_APP_STYLING_REVIEW_AND_TOKEN_FIXES_2026_06_22_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CHAT_APP_STYLING_REVIEW_AND_TOKEN_FIXES_2026_06_22 — execution checklist

Source report: `CHAT_APP_STYLING_REVIEW_AND_TOKEN_FIXES_2026-06-22.md` (`.agents/reports/app-chat/CHAT_APP_STYLING_REVIEW_AND_TOKEN_FIXES_2026-06-22.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Chat App Styling Review & Token Fixes — 2026-06-22 — sections: 1. Review findings; 2. Changes made; 3. Verification; 4. Drift observed (follow-up); Files changed.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/CHAT_APP_STYLING_REVIEW_AND_TOKEN_FIXES_2026-06-22.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 1. Review findings

- [ ] Assess & close: Layered token flow is correct: shell defines primitives → semantic in
- [ ] Assess & close: Figma-exported raw hex is quarantined in
- [ ] Assess & close: Dark mode is wired (`.dark` block in `chat/tokens.css`, `@custom-variant dark`).
- [ ] Assess & close: **Zero** raw Tailwind palette utilities (`bg-gray-500`, `text-white`, …) across
- [ ] Assess & close: **Zero** raw hex/rgba in component classNames — every color goes through
- [ ] Assess & close: All 14 inline `style={{…}}` uses are legitimate dynamic values (virtualizer
- [ ] Assess & close: Raw hex only survives in `chat_components/ai-voice-interaction/imports/*.tsx`
- [ ] Assess & close: Fixed panel widths in raw rem instead of `--dt-px-*` tokens (6 sites).

### Phase 3 — 2. Changes made

- [ ] Assess & close: `chat_components/ChatApp.tsx` — header control `max-w`, dropdown panel `sm:w` / `2xl:w`
- [ ] Assess & close: `chat_components/ChatArea.tsx` — channel-name `min-w`, message-bubble `max-w`
- [ ] Assess & close: `chat_components/CallStatusTray.tsx` — tray `sm:w`
- [ ] Assess & close: `chat_components/InboxOwnerWatchlist.tsx` — grid `xl:min-w`
- [ ] Assess & close: `z-[2]` and `z-[3]` collapsed to one `--z-raised` (value 2). They are local
- [ ] Assess & close: Component files: `chat_components/ChatArea.tsx` (×4), `chat_components/ChatApp.tsx`

### Phase 4 — 3. Verification

- [ ] Assess & close: **Chat app production build: PASS** (`bun run build` from `apps/chat-app/src/app`,
- [ ] Assess & close: Confirmed the new arbitrary utilities are emitted in the built CSS — important
- [ ] Assess & close: `width:var(--dt-px-360)` ×2, `width:var(--dt-px-420)` ×2,
- [ ] Assess & close: `z-index:var(--z-raised)`, `z-index:var(--z-skip-link)`, `z-index:var(--z-toast)`
- [ ] Assess & close: Greps confirm **no** leftover raw-rem widths or raw `z-[N]` outliers in `chat-app`.

### Phase 5 — Files changed

- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css` (+3 `--z-*` rungs)
- [ ] Assess & close: `apps/chat-app/chat_components/ChatApp.tsx`
- [ ] Assess & close: `apps/chat-app/chat_components/ChatArea.tsx`
- [ ] Assess & close: `apps/chat-app/chat_components/CallStatusTray.tsx`
- [ ] Assess & close: `apps/chat-app/chat_components/InboxOwnerWatchlist.tsx`
- [ ] Assess & close: `apps/chat-app/src/app/notifications/chat-toast.tsx`

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/CHAT_APP_STYLING_REVIEW_AND_TOKEN_FIXES_2026-06-22.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
