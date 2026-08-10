---
status: active
source-report: .agents/reports/frontend-and-design/cross-app-keyboard-shortcut-audit-2026-07-05.md
source-basename: cross-app-keyboard-shortcut-audit-2026-07-05.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/CROSS_APP_KEYBOARD_SHORTCUT_AUDIT_2026_07_05_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# CROSS_APP_KEYBOARD_SHORTCUT_AUDIT_2026_07_05 — execution checklist

Source report: `cross-app-keyboard-shortcut-audit-2026-07-05.md` (`.agents/reports/frontend-and-design/cross-app-keyboard-shortcut-audit-2026-07-05.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Cross-App Keyboard Shortcut / Hotkey Audit — sections: Executive summary; 1. Cmd/Ctrl+K — the same key, five meanings; 2. Per-app inventory; 3. Convention drift matrix; 4. Systemic findings (ranked); 5. Recommendations; 6. Full-inventory provenance.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/cross-app-keyboard-shortcut-audit-2026-07-05.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Executive summary

- [ ] Assess & close: **There is no shared hotkey infrastructure anywhere in the repo.** No `react-hotkeys-hook`, `tinykeys`, `mousetrap`, or equivalent in any package.json; the only related dependency is `cmdk` (command-palette list primitive) in app-shell, tech-app, project-management-app, and `platform/ui`. Every one of the ~35 global shortcut bindings is a hand-rolled `window`/`document` keydown listener in a `useEffect`.
- [ ] Assess & close: **Cmd/Ctrl+K is bound independently at least 8 times with 5 different meanings**, including two *live within-app double-bindings* (creative landing-builder, chat) where one keystroke fires two uncoordinated handlers.
- [ ] Assess & close: **The shell provides no shortcut arbitration to sub-apps.** No registry/bus exists (`registerShortcut`/`shortcutBus` → zero hits). Conflict resolution between shell-level and sub-app listeners is "every mounted window listener fires".
- [ ] Assess & close: **Input-focus guarding is inconsistent and contenteditable is never guarded** — not one listener in the repo checks `isContentEditable` except chat's `ChatArea.tsx`. Several global mod-key shortcuts (shell ⌘B, shell WorkflowBuilder ⌘S/⌘Z, creative Toolbar ⌘S/⌘O/⌘K, PM ⌘K, finance ⌘K) fire while the user is typing.
- [ ] Assess & close: **Help UIs have drifted from reality.** Four shortcuts are documented in help dialogs but implemented nowhere (CRM `Ctrl+B`, creative `⌘D`, shell/tech `⌘N` and `⌘S`); creative ships two cheat-sheets that contradict each other; tech-app's entire shortcuts+help module is orphaned dead code.
- [ ] Assess & close: **The good news:** platform parity is near-uniformly correct (`metaKey || ctrlKey` everywhere, one exception in chat), and listener cleanup is uniformly correct (every listener has a matching `removeEventListener`; one dep-array smell).

### Phase 3 — 1. Cmd/Ctrl+K — the same key, five meanings

- [ ] Assess & close: **Creative landing builder:** `page.tsx:172` (QuickAdd) and `Toolbar.tsx:71` (CommandPalette) are both window listeners mounted simultaneously on the builder route — ⌘K opens **both** surfaces. The two in-app cheat-sheets even document ⌘K differently (QuickAdd vs command palette).
- [ ] Assess & close: **Chat:** `ChatApp.tsx:1464` (focus inbox search, unconditional `preventDefault`, no guard) and `ChatArea.tsx:1407` (focus composer, guarded) both fire on the same event; behavior depends on mount/registration order.
- [ ] Assess & close: **Latent shell↔sub-app collision:** the shell's Dashboard GlobalSearch ⌘K is live; any sub-app rendered under the shell that also binds ⌘K double-triggers. Nothing arbitrates.

### Phase 4 — 2. Per-app inventory

- [ ] Assess & close: `tech_components/KeyboardShortcuts.tsx` — `?` help dialog (the only one in this cluster), ⌘K stub, `g d/c/p/s` chords; help lists **⌘N and ⌘S which are implemented nowhere**.
- [ ] Assess & close: `tech_components/GlobalSearch.tsx` — ⌘K search overlay with ↑/↓/Enter/Esc.

### Phase 5 — 4. Systemic findings (ranked)

- [ ] Assess & close: **F1 — No shared hotkey abstraction; no shell↔sub-app arbitration.** ~35 independent window/document listeners; the shell exposes no registry, so co-mounted listeners all fire. Root cause of F2/F3.
- [ ] Assess & close: **F2 — Live double-bindings:** creative builder ⌘K (QuickAdd + palette), chat ⌘K (ChatApp vs ChatArea), finance bank-accounts double-Escape.
- [ ] Assess & close: **F3 — Missing input guards on global mod-key shortcuts:** app-shell ⌘B + WorkflowBuilder ⌘S/⌘Z, creative Toolbar ⌘S/⌘O/⌘K + CreativeCommandPalette ⌘K, chat ChatApp ⌘K/⌘⇧C/⌘⇧M, PM ⌘K, finance ⌘K. **contenteditable is guarded exactly once in the entire repo.**
- [ ] Assess & close: **F4 — Documented-but-nonexistent shortcuts:** CRM `Ctrl+B` (Layout.tsx:659), creative `⌘D` (KeyboardShortcutsDialog.tsx:15), shell+tech `⌘N`/`⌘S` (KeyboardShortcuts.tsx:96-97 ×2). Creative's two cheat-sheets contradict each other.
- [ ] Assess & close: **F5 — Dead/duplicated shortcut code:** tech-app `KeyboardShortcuts.tsx` + `GlobalSearch.tsx` orphaned; app-shell's `KeyboardShortcuts` mounted only with `enableKeyboardShortcuts={false}`; `GlobalSearch.tsx` exists in 3 copies; `useKeyPress`/`useChatComposer` duplicated across app-shell and tech-app.
- [ ] Assess & close: **F6 — Platform parity: one real bug.** `useMessageComposer.ts:293` (chat) is ctrl-only → Mac Cmd+Enter doesn't send. Everything else correctly checks `metaKey || ctrlKey`.
- [ ] Assess & close: **F7 — Lifecycle: uniformly clean except** `WorkflowBuilderRuntimePage.tsx:1466-1488` (no dep array → resubscribe every render) and the chord-listener 1s-timeout pattern (mild unmount-mid-chord leak risk, 2 sites).
- [ ] Assess & close: **F8 — A11y:** creative `ComponentPanel.tsx:532-547` hijacks global Tab/⇧Tab for category cycling.

### Phase 6 — 5. Recommendations

- [ ] Assess & close: **Build one shared `useHotkey`/registry in the platform layer** (e.g. `platform/workspace-ui` or the ui-kit): single window listener, declarative registration with scopes/priority, built-in guard (INPUT/TEXTAREA/SELECT **+ contenteditable + IME**), `metaKey||ctrlKey` normalization, auto-cleanup. Fold the existing open checklist item (standardize ⌘K in the shared search component) into this — `WorkspaceCommandPalette` already exists and binds no key; give it the canonical ⌘K via the registry.
- [ ] Assess & close: **Fix the three live conflicts** (creative builder ⌘K → pick one target; chat ⌘K → let ChatArea's guarded handler win explicitly; finance double-Escape → keep one).
- [ ] Assess & close: **Fix the Mac send bug** in `useMessageComposer.ts:293` (`ctrlKey` → `metaKey || ctrlKey`).
- [ ] Assess & close: **True-up the help UIs:** remove CRM `Ctrl+B` row (or wire it — the shell already owns ⌘B), remove/implement creative ⌘D, remove shell/tech ⌘N+⌘S rows, collapse creative's two dialogs into one.
- [ ] Assess & close: **Delete or mount the orphans** (tech-app pair; decide the fate of the disabled shell `KeyboardShortcuts`), and de-duplicate `GlobalSearch`/`useKeyPress`/`useChatComposer` copies.
- [ ] Assess & close: **Standardize the send convention** (suggest: Enter sends + ⇧Enter newline, ⌘/Ctrl+Enter always sends as universal fallback) across the 5 composer implementations.
- [ ] Assess & close: **Unify `g`-chord maps** (crm `g m` companies vs shell `g s` settings) if chord nav is kept.
- [ ] Assess & close: **Replace creative's Tab hijack** with `[`/`]` or Alt+arrow category cycling.

### Phase 7 — 6. Full-inventory provenance

- [ ] Assess & close: **F1 (no shared abstraction / no arbitration)** — RESOLVED. `@wa-aas/hotkeys` now exists (`apps/app-shell-app/platform/hotkeys`): single capture-phase window-global registry, scopes shell<app<surface<overlay, chords, mod normalization, WCAG 2.1.4 single-key disable, registry-generated help overlay. ADR: `adr-2026-07-05-keyboard-hotkey-registry.md`. 23 unit tests.
- [ ] Assess & close: **F2 (live double-bindings)** — RESOLVED. Creative builder ⌘K: Toolbar branch removed (QuickAdd owns it). Chat ⌘K: ChatArea registers at `surface` scope so it wins over ChatApp's `app`-scope inbox-search binding while a conversation is open. Finance double-Escape: page-level capture listener deleted.
- [ ] Assess & close: **F3 (missing input guards)** — RESOLVED for all migrated surfaces (registry guards by default incl. contenteditable + IME); shell ⌘B and FullLibrary keep guarded legacy listeners (mirrored components — see residuals).
- [ ] Assess & close: **F4 (documented-but-nonexistent shortcuts)** — RESOLVED. CRM `Ctrl+B` row removed; creative `⌘D` implemented for real; shell/tech `⌘N`/`⌘S` rows removed; creative's two cheat-sheets first reconciled, then replaced by registry-generated help; CRM's hand-written modal replaced by `ShortcutHelpOverlay`. Help UIs can no longer drift (rendered from live registrations).
- [ ] Assess & close: **F5 (dead/orphaned code)** — RESOLVED. tech-app `KeyboardShortcuts.tsx` + `GlobalSearch.tsx` deleted; shell `KeyboardShortcuts.tsx` + `enableKeyboardShortcuts` plumbing deleted; sandbox GlobalSearch ⌘K now shell-scope registry binding.
- [ ] Assess & close: **F6 (Mac ctrl-only bug)** — RESOLVED, and mod+Enter now ALWAYS sends across all composers (with IME guards + corrected a11y hints).
- [ ] Assess & close: **F7 (lifecycle)** — RESOLVED (WorkflowBuilderRuntimePage on surface-scope registrations; chord state machines replaced the nested one-shot listeners).
- [ ] Assess & close: **F8 (Tab hijack)** — creative ComponentPanel migrated to `[`/`]` category cycling (in final verification at time of writing).

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/cross-app-keyboard-shortcut-audit-2026-07-05.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
