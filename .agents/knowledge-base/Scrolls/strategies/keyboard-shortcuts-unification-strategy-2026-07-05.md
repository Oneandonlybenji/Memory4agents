# Keyboard Shortcuts Unification Strategy

Last updated: 2026-07-05
Status: proposed strategy (end-state architecture + phased plan)
Owner lane: app-shell platform + per-app frontend teams
Companion checklist: `.agents/knowledge-base/Scrolls/checklists/keyboard-shortcuts-unification-checklist-2026-07-05.md`
Evidence base: `.agents/reports/frontend-and-design/cross-app-keyboard-shortcut-audit-2026-07-05.md` (full per-binding inventory, file:line)
Related lane: `.agents/knowledge-base/Scrolls/strategies/search-platform-strategy-2026-06-29.md` — owns the command-palette *component* and its result rendering. **This strategy owns the key-binding layer** (who listens for ⌘K, guards, scopes, conventions); the search lane owns what opens.

## Goal

Replace ~35 hand-rolled, uncoordinated `window`/`document` keydown listeners across 9 app surfaces with **one platform hotkey registry**: declarative registration, scope-based arbitration (shell → app → surface → overlay), built-in input/IME/contenteditable guards, mod-key normalization, chord support, and a help overlay generated from the registry so documentation can never drift from implementation again.

## Why now — audit findings this must fix (2026-07-05)

- **No shared hotkey abstraction exists.** Zero hotkey libraries in any package.json; only `cmdk` (palette list UI). Every binding is an ad-hoc `useEffect` listener.
- **No shell↔sub-app arbitration.** The shell exposes no registry/bus; all co-mounted window listeners fire on the same keystroke.
- **⌘K bound ~8× with 5 meanings**, including two live in-app double-bindings:
  - creative landing builder: `apps/creative-app/src/app/features/landing-page-builder/page.tsx:172` (QuickAdd) + `.../components/builder/Toolbar.tsx:71` (palette) — one keystroke opens both.
  - chat: `apps/chat-app/chat_components/ChatApp.tsx:1464` (focus inbox search, no guard) + `chat_components/ChatArea.tsx:1407` (focus composer, guarded).
- **Guards inconsistent; contenteditable guarded exactly once repo-wide** (`ChatArea.tsx`). Unguarded globals fire mid-typing: shell ⌘B (`shell_components/sidebar.tsx:98`), shell WorkflowBuilder ⌘S/⌘Z (`src/app/components/tools/WorkflowBuilderRuntimePage.tsx:1466`, also missing dep array), creative Toolbar ⌘S/⌘O/⌘K, chat ⌘K/⌘⇧C/⌘⇧M, PM ⌘K, finance ⌘K.
- **Mac bug:** chat `src/app/hooks/useMessageComposer.ts:293` checks `ctrlKey` only — Cmd+Enter never sends on Mac.
- **Help-UI drift:** CRM advertises `Ctrl+B` with no handler (`crm_components/Layout.tsx:659`); creative advertises `⌘D` never implemented (`KeyboardShortcutsDialog.tsx:15`) and ships two contradictory cheat-sheets; shell/tech help lists `⌘N`/`⌘S` never implemented (`KeyboardShortcuts.tsx:96-97` ×2).
- **Dead/duplicated code:** tech-app `KeyboardShortcuts.tsx` + `GlobalSearch.tsx` orphaned; shell `KeyboardShortcuts` mounted only with `enableKeyboardShortcuts={false}` (`src/sandbox/src/app/App.tsx:603`); `GlobalSearch`/`useKeyPress`/`useChatComposer` duplicated across shell and tech.
- **Convention drift:** three Enter-to-send conventions; two different `g`-chord letter maps (CRM `g d/c/m/p` live vs shell/tech `g d/c/p/s` dead); creative `ComponentPanel.tsx:532-547` hijacks global Tab.

## Best practices this strategy encodes

1. **One listener, many registrations.** A single capture-phase window keydown per document, dispatching to a registry — never N independent listeners racing (the VS Code / Linear model).
2. **Scope stack, innermost wins.** Scopes: `shell` < `app` < `surface` (editor/canvas) < `overlay` (modal/palette). Exactly one handler consumes an event; overlays automatically mask outer scopes. Esc always targets the topmost layer only.
3. **Editable-context guard by default.** Skip when target is INPUT/TEXTAREA/SELECT, `isContentEditable`, or during IME composition (`event.isComposing`). Mod-combos may opt in per-binding (e.g. ⌘Z/⌘S inside an editor surface) — an explicit `allowInInputs` flag, not a copy-pasted tagName check.
4. **`mod` normalization.** Bindings declare `mod+k`; the registry maps mod → `metaKey` (macOS) / `ctrlKey` (win/linux) and the UI renders ⌘/Ctrl accordingly. No more hand-written `metaKey || ctrlKey` (and no more ctrl-only Mac bugs).
5. **`preventDefault` only on handle; respect `defaultPrevented`.** Never swallow keys nobody consumed.
6. **Don't fight the browser/OS.** Never bind ⌘N, ⌘T, ⌘W, ⌘Q. ⌘S is acceptable only inside an editor surface scope. (Removes the fictional ⌘N/⌘S help rows for free.)
7. **WCAG 2.1.4 (Character Key Shortcuts).** Single-key shortcuts (`?`, `G`, `R`, `/`, `1–9`, g-chords) must be user-disableable via a setting the registry honors globally. Never hijack Tab/⇧Tab (fix creative ComponentPanel).
8. **Chords are registry features**, not nested one-shot listeners with timeouts (current fragile pattern in `platform/workspace-ui/src/KeyboardShortcuts.tsx:46-75` and CRM Layout). One repo-wide `g` letter map.
9. **Help is generated, not written.** The `?` overlay renders live registrations (label, combo, scope). Drift like CRM's dead `Ctrl+B` row becomes structurally impossible.
10. **Registry is the guardrail.** New raw `window.addEventListener("keydown")` in `apps/**` is a reviewable regression once migration lands (check-script + guardrail flag).

## End-state architecture

### Layer 1 — `@wa-aas/hotkeys` (platform package)

Placement: `apps/app-shell-app/platform/` (peer of `platform/workspace-ui`; React+DOM code, so NOT `libraries/` which stays runtime-pure — confirm via ADR). API sketch:

```ts
useHotkey({
  combo: 'mod+k' | 'g d' | '?',      // chords as space-separated sequences
  handler, label,                     // label feeds the generated help overlay
  scope?: 'shell'|'app'|'surface'|'overlay',   // default 'app'
  allowInInputs?: boolean,            // default false; guards input/textarea/select/contenteditable/IME
  enabled?: boolean,
})
<HotkeyScope scope="surface">…</HotkeyScope>   // provider that pushes/pops the scope stack
useHotkeyRegistry()                    // live registrations → help overlay, settings page
<ShortcutHelpOverlay />                // shared ?-triggered cheat-sheet, registry-driven
```

Internals: one capture-phase listener per document; scope stack via context; chord state machine with timeout; `mod` normalization + display helper (`formatCombo` → "⌘K"/"Ctrl+K"); user settings (disable single-key shortcuts) read from shared app settings.

### Layer 2 — Shell-owned global bindings

The shell registers at `shell` scope: **⌘K** (opens the shared `WorkspaceCommandPalette` — the canonical binding the search-platform lane needs), **⌘B** (sidebar), **`?`** (help overlay), unified **g-chords**. Sub-apps get `app`/`surface` scope; the registry arbitrates instead of first-listener-wins. The disabled `ProgressiveFeatures`/`KeyboardShortcuts` path and the sandbox `GlobalSearch` ⌘K are retired in favor of these registrations.

### Layer 3 — App migrations onto the registry

Each app deletes its window listeners and re-registers declaratively. Editor surfaces (deck editor, lead-magnet editor, landing builder, workflow builders, canvases) become `surface` scopes so ⌘Z/⌘S/Delete are masked correctly and guarded uniformly. Composers keep component-local `onKeyDown` (correct as-is) but standardize on one shared composer keymap.

## Standard shortcut map (repo conventions)

| Combo | Meaning (everywhere) | Notes |
|---|---|---|
| `mod+K` | Open command palette (`WorkspaceCommandPalette`) | The ONLY meaning. Search-focus/QuickAdd get different keys or palette entries |
| `mod+B` | Toggle sidebar | Shell-owned; CRM's help row now truthful |
| `?` | Shortcut help overlay (registry-generated) | Single-key → honors WCAG disable setting |
| `g` then `d/c/p/s/m/…` | Go-to navigation | ONE letter map, ADR-decided (resolve CRM `g m`=companies vs shell `g s`=settings) |
| `mod+Z` / `mod+shift+Z` (+`mod+Y` alias) | Undo / redo | Editor `surface` scope, `allowInInputs: true` |
| `mod+S` | Save | Editor `surface` scope only, never shell-global |
| `Esc` | Close topmost layer only | Layer stack, no more parallel Esc listeners |
| `Enter` send, `shift+Enter` newline; `mod+Enter` always sends | Composer convention | Fixes 3-way drift; `mod` fixes the Mac ctrl-only bug |

## Phased plan (see checklist for burn-down)

- **Phase 0 — Bug fixes now, no infra needed.** Mac Cmd+Enter; remove 4 dead help rows; creative + chat ⌘K double-binding interim fixes; finance double-Esc; WorkflowBuilder dep array; delete tech-app orphans.
- **Phase 1 — Build `@wa-aas/hotkeys`.** ADR (placement, scope model, g-map, WCAG setting), package, tests, `ShortcutHelpOverlay`.
- **Phase 2 — Shell adoption + arbitration.** Shell registers ⌘K/⌘B/?/g-chords; retire disabled/duplicate shell shortcut code; document sub-app contract in the app-shell README.
- **Phase 3 — App migrations.** Order: CRM (closest to the pattern — its `navigation.ts` `shortcutKey` data becomes registrations), chat, creative (largest; kills the double-⌘K properly), PM, finance. Game/product/CS/legal/front-end: no-op or trivial.
- **Phase 4 — Conventions + a11y.** Composer keymap rollout; unified g-map; replace creative Tab hijack with `[`/`]`; WCAG 2.1.4 setting wired.
- **Phase 5 — Guardrails + docs.** `check:hotkeys` script (flag raw keydown listeners in `apps/**` outside the package); guardrail entry with 🟢/🟡/🔴 flag; README updates; refresh audit report to "post-migration" state.

## Risks / notes

- **Boundary check:** hotkeys package must respect `launch/boundaries.yml` (apps must not import services; subapps must not import each other). Platform placement under app-shell keeps it importable by all app surfaces like `@wa-aas/ui-kit` — verify exact package wiring during ADR.
- **Mirrored-components drift:** `design_system/base/mirrored-components/**` mirrors will lag until regenerated; run the mirror sync after migrations (see `ui-kit-mirror-drift-cleanup-checklist-2026-06-30.md` lane).
- **Search-lane coupling:** Phase 2's shell ⌘K satisfies the search checklist item "Standardize Cmd/Ctrl+K shortcut + result rendering in the shared component" (binding half). Coordinate so neither lane double-implements.
- **Unresolved import:** chat `useInboxController` (composer keydown source) doesn't resolve to a file in the tree — resolve before migrating chat.
