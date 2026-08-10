# Cross-App Keyboard Shortcut / Hotkey Audit

**Date:** 2026-07-05
**Scope:** all app surfaces under `apps/**` (app-shell, chat, creative, crm, customer-success, finance, front-end, game, legal, product, project-management, tech). `design_system/base/mirrored-components/**` excluded as build mirrors of app files.
**Method:** 6 parallel read-only sweeps over the 114 keyboard-handling source files, every binding verified at file:line.
**Related open work:** `.agents/knowledge-base/Scrolls/checklists/search-platform-rollout-checklist-2026-06-29.md` — unchecked item "Standardize Cmd/Ctrl+K shortcut + result rendering in the shared component". This audit is direct input to that item.

---

## Executive summary

1. **There is no shared hotkey infrastructure anywhere in the repo.** No `react-hotkeys-hook`, `tinykeys`, `mousetrap`, or equivalent in any package.json; the only related dependency is `cmdk` (command-palette list primitive) in app-shell, tech-app, project-management-app, and `platform/ui`. Every one of the ~35 global shortcut bindings is a hand-rolled `window`/`document` keydown listener in a `useEffect`.
2. **Cmd/Ctrl+K is bound independently at least 8 times with 5 different meanings**, including two *live within-app double-bindings* (creative landing-builder, chat) where one keystroke fires two uncoordinated handlers.
3. **The shell provides no shortcut arbitration to sub-apps.** No registry/bus exists (`registerShortcut`/`shortcutBus` → zero hits). Conflict resolution between shell-level and sub-app listeners is "every mounted window listener fires".
4. **Input-focus guarding is inconsistent and contenteditable is never guarded** — not one listener in the repo checks `isContentEditable` except chat's `ChatArea.tsx`. Several global mod-key shortcuts (shell ⌘B, shell WorkflowBuilder ⌘S/⌘Z, creative Toolbar ⌘S/⌘O/⌘K, PM ⌘K, finance ⌘K) fire while the user is typing.
5. **Help UIs have drifted from reality.** Four shortcuts are documented in help dialogs but implemented nowhere (CRM `Ctrl+B`, creative `⌘D`, shell/tech `⌘N` and `⌘S`); creative ships two cheat-sheets that contradict each other; tech-app's entire shortcuts+help module is orphaned dead code.
6. **The good news:** platform parity is near-uniformly correct (`metaKey || ctrlKey` everywhere, one exception in chat), and listener cleanup is uniformly correct (every listener has a matching `removeEventListener`; one dep-array smell).

---

## 1. Cmd/Ctrl+K — the same key, five meanings

| Surface | Binding site | What ⌘K does | Input guard |
|---|---|---|---|
| app-shell (Dashboard, **live**) | `src/sandbox/sandbox_components/GlobalSearch.tsx:36` | Open global-search dialog | none |
| app-shell (disabled) | `platform/workspace-ui/src/KeyboardShortcuts.tsx:39` | `console.log` stub ("Search") | input/textarea only |
| app-shell (FullLibrary page) | `shell_components/FullLibrary.tsx:575` | Focus in-page search | none |
| chat (workspace shell) | `chat_components/ChatApp.tsx:1464` | Focus inbox search | **none** |
| chat (conversation area) | `chat_components/ChatArea.tsx:1407` | Focus message composer | yes (incl. contenteditable) |
| creative (app shell) | `creative_components/CreativeCommandPalette.tsx:143` | Toggle command palette | none |
| creative (landing builder, page) | `landing-page-builder/page.tsx:172` | Open QuickAdd menu | yes |
| creative (landing builder, toolbar) | `landing-page-builder/components/builder/Toolbar.tsx:71` | Open builder command palette | **none** |
| crm | `crm_components/Layout.tsx:154` | Open command palette | input/textarea/select |
| finance | `finance_components/layout.tsx:458` | Toggle command palette | none |
| project-management | `project_mangement_components/Layout.tsx:434` | Toggle command palette | none |
| tech (orphaned ×2) | `tech_components/KeyboardShortcuts.tsx:39`, `GlobalSearch.tsx:36` | stub / search overlay | partial / none |

**Confirmed live conflicts (one keypress → two handlers):**
- **Creative landing builder:** `page.tsx:172` (QuickAdd) and `Toolbar.tsx:71` (CommandPalette) are both window listeners mounted simultaneously on the builder route — ⌘K opens **both** surfaces. The two in-app cheat-sheets even document ⌘K differently (QuickAdd vs command palette).
- **Chat:** `ChatApp.tsx:1464` (focus inbox search, unconditional `preventDefault`, no guard) and `ChatArea.tsx:1407` (focus composer, guarded) both fire on the same event; behavior depends on mount/registration order.
- **Latent shell↔sub-app collision:** the shell's Dashboard GlobalSearch ⌘K is live; any sub-app rendered under the shell that also binds ⌘K double-triggers. Nothing arbitrates.

---

## 2. Per-app inventory

### app-shell-app
No sub-app-facing shortcut registry. Command-palette infra (`shell_components/command.tsx`, `platform/app-shell/src/components/workspace-command-palette.tsx` — the shared `WorkspaceCommandPalette` consumed by CRM/PM/finance) is **controlled-prop only, binds no key itself**; in-shell it's referenced only by fixtures/stories.

| Combo | Action | Site | Guard | Notes |
|---|---|---|---|---|
| ⌘/Ctrl+K | stub search (console.log) | `platform/workspace-ui/src/KeyboardShortcuts.tsx:39` | input/textarea | **Disabled**: only mount passes `enableKeyboardShortcuts={false}` (`src/sandbox/src/app/App.tsx:603` via `ProgressiveFeatures.tsx:76-80`) |
| `g` then `d/c/p/s` | nav Dashboard/CRM/Projects/Settings | `KeyboardShortcuts.tsx:46-75` | yes | Disabled with the above; nested one-shot listener + 1s timeout |
| `?` / Esc | open/close shortcuts help dialog | `KeyboardShortcuts.tsx:15-16` | **none** (useKeyPress) | Help dialog advertises ⌘N + ⌘S which are **implemented nowhere** |
| ⌘/Ctrl+B | toggle sidebar | `shell_components/sidebar.tsx:98-110` | **none** | Fires mid-typing |
| ⌘/Ctrl+K | focus FullLibrary search; Esc clears | `shell_components/FullLibrary.tsx:575-586` | **none** | |
| ⌘/Ctrl+K, ↑/↓/Enter/Esc | GlobalSearch dialog | `src/sandbox/sandbox_components/GlobalSearch.tsx:36,80-93` | **none** | The **live** shell ⌘K (mounted via DashboardPage); file duplicated 3× |
| ⌘/Ctrl+S / ⌘Z / ⌘⇧Z | save/undo/redo Workflow Builder | `src/app/components/tools/WorkflowBuilderRuntimePage.tsx:1466-1488` | **none** | `useEffect` has **no dependency array** → re-subscribes every render |
| Esc (+Tab trap) | close mobile nav overlay | `platform/app-shell/src/hooks/useMobileNavigationOverlay.ts:55-90` | n/a | clean |
| Esc | close marketing-header mobile menu | `platform/public-ui/src/frontend/FrontendHeader.tsx:181-194` (+3 mirrors) | n/a | |
| any mod+key | **shortcut recorder** (mock settings UI) | `shell_pages/ShortKeyPage.tsx:175-208` | recording-gated | Recorded shortcuts are never actually bound |
| Enter/⌘Enter | composer send | `src/sandbox/src/hooks/useChatComposer.ts:106-124` | component-local | meta+ctrl parity ✓, IME-guarded |

### chat-app

| Combo | Action | Site | Guard |
|---|---|---|---|
| ⌘/Ctrl+K | focus inbox search | `chat_components/ChatApp.tsx:1464-1482` | **none**, unconditional preventDefault |
| ⌘/Ctrl+⇧+C | focus channel search | `ChatApp.tsx:1484-1494` | **none** |
| ⌘/Ctrl+⇧+M | focus team search | `ChatApp.tsx:1496-1500` | **none** |
| Esc | close notifications panel | `ChatApp.tsx:1518-1549` | gated on open |
| ⌘/Ctrl+K | focus + scroll to composer | `chat_components/ChatArea.tsx:1407-1435` | yes — incl. `isContentEditable` (best guard in repo) |
| ⌘/Ctrl+⇧+J | scroll to latest message | `ChatArea.tsx:1427-1430` | yes |
| suggestions ↑/↓/Tab/Enter/Esc; Enter send / **Ctrl+Enter send** | shared composer hook | `src/app/hooks/useMessageComposer.ts:253-300` | component-local | 
| Enter send / ⇧Enter newline | ProjectInboxChatDock `:139`, WatchChatView `:106` | component-local | |
| **⌘/Ctrl+Enter** run, Enter newline | `chat_components/TechCliComposer.tsx:146-151` | component-local | inverse of the shared hook |
| Esc + arrows/Home/End | ActionDropdown menu | `chat_components/ActionDropdown.tsx:117-189` | gated | |

**Mac bug:** `useMessageComposer.ts:293` checks `ctrlKey` only — in non-enter-to-send mode, **Cmd+Enter does not send on Mac**. Every other modifier binding in the repo checks both.
**Unresolved:** inbox composer keydown comes from `useInboxController`, which doesn't resolve to any file in the tree (possibly generated/missing) — key logic uninspectable.
No shortcuts help UI (only a ⌘K `<kbd>` badge, `ChatApp.tsx:5245`).

### creative-app
Two independent command palettes (app-shell-level `CreativeCommandPalette`, landing-builder `CommandPalette`) and **two cheat-sheets that disagree**.

| Combo | Action | Site | Guard |
|---|---|---|---|
| ⌘/Ctrl+K | toggle app command palette | `creative_components/CreativeCommandPalette.tsx:143-149` | **none** |
| Delete/Backspace | delete selected element | `landing-page-builder/page.tsx:136` | yes + `editingTextId` state |
| ⌘Z / ⌘⇧Z | undo/redo | `page.tsx:142-148` | ⌘Z deliberately allowed in inputs |
| ⌘ +/−/0 | zoom in/out/reset | `page.tsx:151-158` | yes |
| `G` / `R` | toggle grid / rulers | `page.tsx:162-170` | yes |
| ⌘/Ctrl+K | open QuickAdd | `page.tsx:172-175` | yes | **double-bound with Toolbar ⌘K** |
| ⌘/Ctrl+/ | open shortcuts help | `page.tsx:177-180` | yes |
| Esc | cascade-close panels → deselect | `page.tsx:182-196` | yes |
| ⌘/Ctrl+K / ⌘S / ⌘O | builder palette / save / open project | `components/builder/Toolbar.tsx:69-87` | **none** — ⌘S fires in text fields |
| ↑/↓/Enter/Esc | builder CommandPalette nav | `CommandPalette.tsx:185-206` | open-gated |
| `/`, Esc, **Tab/⇧Tab**, `1`–`9` | ComponentPanel: focus search / cycle category tabs / quick-add Nth | `ComponentPanel.tsx:505-561` | `isTyping` check | **Hijacks global Tab** for tab cycling — a11y concern |
| ↑/↓/Enter/Space/Del | layers panel nav/select/bulk-delete | `EnhancedLayersPanel.tsx:441-466` | yes |
| Esc/↑↓/Enter | QuickAddMenu | `QuickAddMenu.tsx:100-123` | open-gated |
| ⌘Z/⌘⇧Z, Del/Backspace | email builder undo/redo/delete | `email-builder/EmailBuilder.tsx:291-303` | tagName check |
| Del/Backspace, Space (pan toggle) | marketing workflows canvas | `marketing-content/pages/workflows.tsx:397-411` | **input-only** (misses textarea/contenteditable) |

**Doc drift:** `KeyboardShortcutsDialog.tsx:15` advertises **⌘D duplicate — no listener implements it**; its `?` hint has no `?` listener; it labels ⌘K "command palette" while `KeyboardShortcutsHelp.tsx` labels ⌘K "quick add" — both are "right" because of the double-binding.

### crm-app
**Best structure in the repo:** one global listener in `crm_components/Layout.tsx:143-191` with shortcut targets declared as data (`shortcutKey` in `crm_components/navigation.ts`) — a semi-centralized registry.

| Combo | Action | Site | Guard |
|---|---|---|---|
| ⌘/Ctrl+K | command palette | `Layout.tsx:154` | input/textarea/select (no contenteditable) |
| `?` / Esc | shortcuts help modal | `Layout.tsx:161-167` | yes |
| `g` then `d/c/m/p` | nav Dashboard/Contacts/Companies/Properties | `Layout.tsx:172-184` + `navigation.ts:94-101` | yes |
| ⌘Z/⌘Y/⌘⇧Z, ⌘D, Del, Esc, arrows (nudge, ⇧=5%) | deck editor | `decks/pages/deck-creation.tsx:236-295` | **state-flag only** (`editingElementId`) — other inputs on page unprotected |
| ←/→/Space/Esc | deck preview nav | `deck-creation.tsx:648-651` | element-scoped |
| ⌘Z/⌘Y/⌘⇧Z, Del, Esc | lead-magnet editor | `lead-magnets/pages/lead-magnet-editor.tsx:422-445` | state-flag only |
| Esc, ⌘S, ⌘Z/⌘⇧Z, ⌘+/−/0, Del | workflow builder | `growth/components/WorkflowBuilder/WorkflowBuilder.tsx:5207-5232` | best DOM guard in CRM (Esc blurs fields; only ⌘S/⌘Z pass through) |
| Esc | close invoice editor modal | `invoicing/components/InvoiceEditorModal.tsx:152-158` | modal-scoped |
| ⌘/Ctrl+Enter | save note | `crm-core/components/CrmNotesPanel.tsx:112` | textarea-scoped |

**Doc drift:** help modal advertises **`Ctrl+B` toggle sidebar (`Layout.tsx:659`) — no handler exists anywhere in CRM.** (The real ⌘B sidebar toggle lives in the app-shell.)

### project-management-app

| Combo | Action | Site | Guard |
|---|---|---|---|
| ⌘/Ctrl+K, Esc | toggle/close command palette | `project_mangement_components/Layout.tsx:434-448` | **none** |
| Esc | close AirtableExplorer modal / delete-confirm | `AirtableExplorer.tsx:479-491` | **none** | uncoordinated with Layout's Esc (benign) |
| ⌘Z/⌘⇧Z/⌘Y, arrows (move/pan, ⇧=12px) | collaboration canvas | `ProjectCollaborationCanvas.tsx:122-157` | focus-scoped (`role="application"` div) — good pattern |

No cheat-sheet (only a ⌘K `<kbd>` hint, `Layout.tsx:779`). Plus ~15 component-local Enter/Esc form handlers (BoardView, ListView, TableView, TaskDetailPanel, etc.).

### finance-app

| Combo | Action | Site | Guard |
|---|---|---|---|
| ⌘/Ctrl+K, Esc | toggle/close command palette (shared `WorkspaceCommandPalette`) | `finance_components/layout.tsx:456-466` | **none** |
| Esc | close vendor panel | `vendors/VendorDetailPanel.tsx:66` | none |
| Esc | clear selected bank account | `features/finance/hooks/useBankAccountLibrary.ts:148` **and** `pages/bank-accounts.tsx:112` (document, capture + stopPropagation) | none | **redundant double-binding** of the same concern |
| Enter | submit expense/income modals | `ExpenseModal.tsx:710`, `IncomeModal.tsx:711` | field-scoped |

### tech-app
**Its two richest shortcut files are orphaned — never imported/rendered:**
- `tech_components/KeyboardShortcuts.tsx` — `?` help dialog (the only one in this cluster), ⌘K stub, `g d/c/p/s` chords; help lists **⌘N and ⌘S which are implemented nowhere**.
- `tech_components/GlobalSearch.tsx` — ⌘K search overlay with ↑/↓/Enter/Esc.
Active bindings are composer-local only: `src/hooks/useChatComposer.ts:106-124` (Enter / ⌘Ctrl+Enter send, IME-guarded), `MobileChatInput.tsx:58-66`. These files duplicate app-shell's `platform/workspace-ui` copies — same drift, two places.

### game-app
`src/app/game/useHeldDirectionKeys.ts` — WASD + arrows held-key tracking (keydown+keyup+blur reset, preventDefault, enabled-gated, correct cleanup). Intentionally unguarded (gameplay). Plus a **rebind UI mock** in app-shell's `SettingsMenu.tsx` that never registers real bindings.

### product-app / customer-success-app / legal-app / front-end
**No keyboard shortcuts.** Product has Enter-to-add-tag/comment and roving-tab a11y only; the other three have zero keyboard handling (theme `StorageEvent` listeners are not keyboard).

---

## 3. Convention drift matrix

| Convention | Variants found |
|---|---|
| ⌘K meaning | command palette (crm, finance, PM, creative shell) · global search dialog (app-shell) · focus a search input (chat ChatApp, FullLibrary) · focus composer (chat ChatArea) · QuickAdd + palette simultaneously (creative builder) |
| `g`-chord nav | crm: `g d/c/m/p` (live) · app-shell + tech: `g d/c/p/s` (disabled/orphaned) — different letter maps |
| Send message | Enter sends (chat docks, PM) · Ctrl+Enter only (chat shared hook — Mac broken) · ⌘/Ctrl+Enter (TechCliComposer, tech/app-shell useChatComposer, CRM notes) |
| Undo/redo | ⌘Z + ⌘⇧Z everywhere; CRM + PM also accept ⌘Y; creative does not |
| Shortcuts help | crm: live `?` modal (1 dead entry) · creative: two contradictory dialogs, no `?` binding · app-shell/tech: `?` dialog exists but disabled/orphaned (2 dead entries) · chat/PM/finance: none |
| Input guarding | contenteditable-aware (chat ChatArea only) · tagName checks (crm Layout/WorkflowBuilder, creative page.tsx, email builder) · state flags (crm editors) · input-only (creative workflows) · **none** (shell ⌘B/⌘S/⌘K, chat ChatApp, PM, finance, creative Toolbar/palette) |

## 4. Systemic findings (ranked)

1. **F1 — No shared hotkey abstraction; no shell↔sub-app arbitration.** ~35 independent window/document listeners; the shell exposes no registry, so co-mounted listeners all fire. Root cause of F2/F3.
2. **F2 — Live double-bindings:** creative builder ⌘K (QuickAdd + palette), chat ⌘K (ChatApp vs ChatArea), finance bank-accounts double-Escape.
3. **F3 — Missing input guards on global mod-key shortcuts:** app-shell ⌘B + WorkflowBuilder ⌘S/⌘Z, creative Toolbar ⌘S/⌘O/⌘K + CreativeCommandPalette ⌘K, chat ChatApp ⌘K/⌘⇧C/⌘⇧M, PM ⌘K, finance ⌘K. **contenteditable is guarded exactly once in the entire repo.**
4. **F4 — Documented-but-nonexistent shortcuts:** CRM `Ctrl+B` (Layout.tsx:659), creative `⌘D` (KeyboardShortcutsDialog.tsx:15), shell+tech `⌘N`/`⌘S` (KeyboardShortcuts.tsx:96-97 ×2). Creative's two cheat-sheets contradict each other.
5. **F5 — Dead/duplicated shortcut code:** tech-app `KeyboardShortcuts.tsx` + `GlobalSearch.tsx` orphaned; app-shell's `KeyboardShortcuts` mounted only with `enableKeyboardShortcuts={false}`; `GlobalSearch.tsx` exists in 3 copies; `useKeyPress`/`useChatComposer` duplicated across app-shell and tech-app.
6. **F6 — Platform parity: one real bug.** `useMessageComposer.ts:293` (chat) is ctrl-only → Mac Cmd+Enter doesn't send. Everything else correctly checks `metaKey || ctrlKey`.
7. **F7 — Lifecycle: uniformly clean except** `WorkflowBuilderRuntimePage.tsx:1466-1488` (no dep array → resubscribe every render) and the chord-listener 1s-timeout pattern (mild unmount-mid-chord leak risk, 2 sites).
8. **F8 — A11y:** creative `ComponentPanel.tsx:532-547` hijacks global Tab/⇧Tab for category cycling.

## 5. Recommendations

1. **Build one shared `useHotkey`/registry in the platform layer** (e.g. `platform/workspace-ui` or the ui-kit): single window listener, declarative registration with scopes/priority, built-in guard (INPUT/TEXTAREA/SELECT **+ contenteditable + IME**), `metaKey||ctrlKey` normalization, auto-cleanup. Fold the existing open checklist item (standardize ⌘K in the shared search component) into this — `WorkspaceCommandPalette` already exists and binds no key; give it the canonical ⌘K via the registry.
2. **Fix the three live conflicts** (creative builder ⌘K → pick one target; chat ⌘K → let ChatArea's guarded handler win explicitly; finance double-Escape → keep one).
3. **Fix the Mac send bug** in `useMessageComposer.ts:293` (`ctrlKey` → `metaKey || ctrlKey`).
4. **True-up the help UIs:** remove CRM `Ctrl+B` row (or wire it — the shell already owns ⌘B), remove/implement creative ⌘D, remove shell/tech ⌘N+⌘S rows, collapse creative's two dialogs into one.
5. **Delete or mount the orphans** (tech-app pair; decide the fate of the disabled shell `KeyboardShortcuts`), and de-duplicate `GlobalSearch`/`useKeyPress`/`useChatComposer` copies.
6. **Standardize the send convention** (suggest: Enter sends + ⇧Enter newline, ⌘/Ctrl+Enter always sends as universal fallback) across the 5 composer implementations.
7. **Unify `g`-chord maps** (crm `g m` companies vs shell `g s` settings) if chord nav is kept.
8. **Replace creative's Tab hijack** with `[`/`]` or Alt+arrow category cycling.
9. Add the dep array in `WorkflowBuilderRuntimePage.tsx:1488`.

## 6. Full-inventory provenance

Extraction performed 2026-07-05 by six parallel read-only sweeps (creative, app-shell, crm, project-management, chat, remaining apps). Grep surface: `useHotkeys|hotkey|addEventListener('keydown')|onKeyDown|metaKey|ctrlKey|KeyboardShortcut|accessKey` over `apps/**` (114 files). `StorageEvent.key` matches (theme/memory sync) were verified and excluded as non-keyboard in every app. `accessKey` attributes: zero repo-wide.

---

# ADDENDUM — Post-migration state (2026-07-05, same day)

The findings above triggered a same-day remediation program. Current state (see `.agents/knowledge-base/Scrolls/checklists/keyboard-shortcuts-unification-checklist-2026-07-05.md` for the live burn-down):

**Superseded findings:**
- **F1 (no shared abstraction / no arbitration)** — RESOLVED. `@wa-aas/hotkeys` now exists (`apps/app-shell-app/platform/hotkeys`): single capture-phase window-global registry, scopes shell<app<surface<overlay, chords, mod normalization, WCAG 2.1.4 single-key disable, registry-generated help overlay. ADR: `adr-2026-07-05-keyboard-hotkey-registry.md`. 23 unit tests.
- **F2 (live double-bindings)** — RESOLVED. Creative builder ⌘K: Toolbar branch removed (QuickAdd owns it). Chat ⌘K: ChatArea registers at `surface` scope so it wins over ChatApp's `app`-scope inbox-search binding while a conversation is open. Finance double-Escape: page-level capture listener deleted.
- **F3 (missing input guards)** — RESOLVED for all migrated surfaces (registry guards by default incl. contenteditable + IME); shell ⌘B and FullLibrary keep guarded legacy listeners (mirrored components — see residuals).
- **F4 (documented-but-nonexistent shortcuts)** — RESOLVED. CRM `Ctrl+B` row removed; creative `⌘D` implemented for real; shell/tech `⌘N`/`⌘S` rows removed; creative's two cheat-sheets first reconciled, then replaced by registry-generated help; CRM's hand-written modal replaced by `ShortcutHelpOverlay`. Help UIs can no longer drift (rendered from live registrations).
- **F5 (dead/orphaned code)** — RESOLVED. tech-app `KeyboardShortcuts.tsx` + `GlobalSearch.tsx` deleted; shell `KeyboardShortcuts.tsx` + `enableKeyboardShortcuts` plumbing deleted; sandbox GlobalSearch ⌘K now shell-scope registry binding.
- **F6 (Mac ctrl-only bug)** — RESOLVED, and mod+Enter now ALWAYS sends across all composers (with IME guards + corrected a11y hints).
- **F7 (lifecycle)** — RESOLVED (WorkflowBuilderRuntimePage on surface-scope registrations; chord state machines replaced the nested one-shot listeners).
- **F8 (Tab hijack)** — creative ComponentPanel migrated to `[`/`]` category cycling (in final verification at time of writing).

**New enforcement:** `bun run check:hotkeys` (`scripts/repo/check-hotkeys.mjs`) — ratchet failing on new raw key listeners in `apps/**`; shrink-only legacy list. Guardrail flag: 🟡 MANUAL in `CODE-QUALITY-AND-CI.md` (not yet in ci.yml).

**Residuals (tracked in the checklist):**
- Shell ⌘B stays on `sidebar.tsx`'s (now guarded) legacy listener — ui-kit-mirrored component, blocked on the mirror lane.
- `design_system/base/mirrored-components` copies of sidebar/FullLibrary are stale until the mirror-drift lane regenerates them.
- GlobalSearch/useKeyPress/useChatComposer duplicate-file consolidation deferred.
- Runtime keystroke smoke + full app builds pending a clean environment (this session's env has the known flaky bind mount / incomplete node_modules).
- chat `useInboxController` import resolution — under investigation in the chat migration.
