# WA-AAS Cross-App Hotkey Index

Date: 2026-07-16

Status: source inventory complete; live keystroke smoke not run. Re-verified 2026-07-24: the raw-listener ratchet (`scripts/repo/check-hotkeys.mjs`) now fails — see the Verification table and drift ledger item 7 below.

Companion artifacts:

- [Execution checklist](../../../Scrolls/checklists/app-hotkey-index-2026-07-16.md)
- [Hotkey package README](../../../../apps/app-shell-app/platform/hotkeys/README.md)
- [Keyboard hotkey registry ADR](../../../Scrolls/architecture/adrs/adr-2026-07-05-keyboard-hotkey-registry.md)
- [Earlier July 5 audit](../../../reports/frontend-and-design/cross-app-keyboard-shortcut-audit-2026-07-05.md)

## Purpose and proof boundary

This index covers every logical `type: app` surface in [`module-catalog.yml`](../../../../module-catalog.yml). The catalog has 16 app records and 15 logical surfaces after treating `crm-tool` and `crm` as aliases for the same `apps/crm-app` owner.

The inventory separates:

- **Registered hotkeys:** discrete shortcuts routed through `@wa-aas/hotkeys`.
- **Legacy global listeners:** application-wide raw keyboard listeners still allowed by the hotkey ratchet.
- **Contextual controls:** keys handled only while a composer, canvas, tablist, menu, or overlay has focus.
- **Dormant or planned entries:** source exists, but the binding is disabled, unmounted, mock-only, or not implemented yet.

Static handlers, registrations, mounts, and tests prove source wiring only. They do not prove current browser, Electron, authentication, route delivery, or OS behavior.

## Notation and dispatch rules

- `mod` means Command on Apple platforms and Ctrl on Windows/Linux.
- Chords such as `g d` mean press `G`, then `D`, within the registry's 1.2-second chord window.
- Registry precedence is `shell < app < surface < overlay`. The highest active scope wins; the most recent registration breaks ties.
- Any enabled overlay registration masks every lower scope, even when the lower scope uses a different combo.
- Registry shortcuts skip input, textarea, select, contenteditable, and IME composition by default. A binding must explicitly opt in with `allowInInputs`.
- The user can disable unmodified character shortcuts, including `?`, `/`, `G`, `R`, digits, and `g` chords, through `wa-aas:hotkeys:disable-single-key`.
- Standard browser text editing, native button activation, and generic focus traps are not promoted to app hotkeys in this index.

Source: [`registry.ts`](../../../../apps/app-shell-app/platform/hotkeys/src/registry.ts), [`combo.ts`](../../../../apps/app-shell-app/platform/hotkeys/src/combo.ts), and [`react.tsx`](../../../../apps/app-shell-app/platform/hotkeys/src/react.tsx).

## App coverage matrix

| Logical app | Catalog path | Dedicated registry | Contextual keyboard behavior | Discoverable shortcut help | Current source state |
| --- | --- | --- | --- | --- | --- |
| App Shell / Sandbox | `apps/app-shell-app` | Yes | Mobile navigation, component library search, shortcut recorder | No active root help overlay | Active plus legacy/dormant drift |
| Public front end compatibility app | `apps/front-end/src/app` | No | None found | No | No implemented hotkeys |
| WA-AAS public Astro/Next surface | `sites/wa-aas/src` | No | Shared header mobile-menu Escape | No | Contextual only |
| Mobile companion | `apps/app-shell-app/mobile-app/src/app` | No | None found | No | No implemented hotkeys |
| Desktop media organizer | `apps/desktop` | No | None found | No | Shortcut implementation is planned only |
| Chat | `apps/chat-app` | Yes | Composer send, suggestion navigation, menus | `?` | Active source wiring |
| Creative | `apps/creative-app` | Yes | Builder palette/menu navigation | Builder dialog via `mod+/` | Source exists; landing-builder mirror delivery is unresolved |
| CRM (`crm-tool` / `crm`) | `apps/crm-app` | Yes | Editors, notes, mobile overlays | `?` | Active source wiring |
| Customer Success | `apps/customer-success-app` | Shared overlay only | Mobile navigation | No | Department-chat Escape only |
| Finance | `apps/finance-app` | Yes | Panels, mobile navigation | `?` | Active source wiring |
| Legal | `apps/legal-app` | Shared overlay only | Mobile navigation | No | Department-chat Escape only |
| Product | `apps/product-app` | Shared overlay only | Route tablists, forms, mobile navigation | No | Contextual plus department-chat Escape |
| Project Management | `apps/project-management-app` | Yes | Collaboration canvas, forms, mobile navigation | `?` | Active source wiring |
| Tech | `apps/tech-app` | No app-wide registry bindings | Composer send, mobile input, generic focus utilities | No | Contextual only |
| Game | `apps/game-app` | No discrete registry bindings | Held WASD/arrow movement | No | Held-key gameplay is intentionally exempt |

## Registered and global shortcuts

### App Shell / Sandbox

| Combo | Scope/type | Action | Availability | Source |
| --- | --- | --- | --- | --- |
| `mod+k` | `shell` registry | Open federated global search | Enabled only after an authenticated search session resolves | [`global-search-palette.tsx`](../../../../apps/app-shell-app/platform/app-shell/src/components/global-search-palette.tsx) mounted by [`src/app/layout.tsx`](../../../../apps/app-shell-app/src/app/layout.tsx) |
| `mod+b` | Legacy raw listener | Toggle the Sandbox sidebar | Mounted through the Sandbox `SidebarProvider`; not registry-arbitrated | [`shell_components/sidebar.tsx`](../../../../apps/app-shell-app/shell_components/sidebar.tsx), [`SandboxSpaLayout.tsx`](../../../../apps/app-shell-app/src/sandbox/sandbox_components/SandboxSpaLayout.tsx) |
| `mod+s` | `app` registry | Save workflow draft | Workflow Builder runtime only | [`WorkflowBuilderRuntimePage.tsx`](../../../../apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx) |
| `mod+z` | `app` registry | Undo workflow change | Workflow Builder runtime only | same source |
| `mod+shift+z` | `app` registry | Redo workflow change | Workflow Builder runtime only | same source |

Current caveats:

- The root mounts global search but no `ShortcutHelpOverlay`, so App Shell has no active registry-generated `?` directory.
- The Workflow Builder uses `scope: "app"`; the package contract and ADR reserve `mod+s` for editor `surface` scope.
- `FullLibrary.tsx` still has a legacy `mod+k` focus-search listener and Escape-to-clear behavior, but its only direct consumer, `ComponentShowcase`, is not referenced by a current route. Treat it as unproven legacy source, not a live app-wide binding.
- `/sandbox/tools/short-key` records arbitrary key combinations only while recording. Its five seeded shortcuts are local mock data and are never globally registered or executed.

### Chat

| Combo | Scope | Action | Condition/source |
| --- | --- | --- | --- |
| `mod+k` | `app` | Focus inbox search | [`ChatApp.tsx`](../../../../apps/chat-app/chat_components/ChatApp.tsx) |
| `mod+shift+c` | `app` | Focus channel search | same source |
| `mod+shift+m` | `app` | Focus team search | same source |
| `mod+k` | `surface` | Focus and reveal the message composer | [`ChatArea.tsx`](../../../../apps/chat-app/chat_components/ChatArea.tsx); wins over inbox search while the conversation surface is mounted |
| `mod+shift+j` | `surface` | Jump to latest message | same source |
| `Escape` | `overlay` | Close notifications and restore trigger focus | Enabled only while notifications are open in `ChatApp.tsx` |
| `?` | `app` | Open the generated shortcut directory | `ShortcutHelpOverlay` mounted by `ChatApp.tsx` |
| `Escape` | `overlay` | Close shortcut directory | Enabled only while help is open |

### Creative

#### App and editor surfaces

| Surface | Combo(s) | Scope | Action | Source |
| --- | --- | --- | --- | --- |
| Creative shell | `mod+k` | `app` | Toggle Creative command palette | [`CreativeCommandPalette.tsx`](../../../../apps/creative-app/creative_components/CreativeCommandPalette.tsx) |
| Email builder | `mod+z`, `mod+shift+z` | `surface` | Undo, redo | [`EmailBuilder.tsx`](../../../../apps/creative-app/src/app/features/email-builder/EmailBuilder.tsx) |
| Email builder | `Delete`, `Backspace` | `surface` | Delete selected block | same source |
| Marketing workflow canvas | `Delete`, `Backspace` | `surface` | Delete selected node | [`workflows.tsx`](../../../../apps/creative-app/src/app/features/marketing-content/pages/workflows.tsx) |
| Marketing workflow canvas | `Space` | `surface` | Toggle pan tool | same source |

#### Landing-page builder

| Combo(s) | Scope | Action | Source owner |
| --- | --- | --- | --- |
| `Delete`, `Backspace` | `surface` | Delete selected element | [`page.tsx`](../../../../apps/creative-app/src/app/features/landing-page-builder/page.tsx) |
| `mod+z`, `mod+shift+z` | `surface` | Undo, redo | same source |
| `mod++`/`mod+=`, `mod+-`, `mod+0` | `surface` | Zoom in, zoom out, reset zoom | same source |
| `G`, `R` | `surface` | Toggle grid, toggle rulers | same source |
| `mod+k` | `surface` | Open Quick Add | same source; wins over Creative app palette |
| `mod+d` | `surface` | Duplicate selected element | same source |
| `mod+/` | `surface` | Open generated hotkey dialog | same source plus [`HotkeyShortcutsDialog.tsx`](../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/HotkeyShortcutsDialog.tsx) |
| `Escape` | `surface` | Close Quick Add, templates, help, side panels, or clear selection in priority order | `page.tsx` |
| `/` | `surface` | Focus component search | [`ComponentPanel.tsx`](../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/ComponentPanel.tsx) |
| `[` / `]` | `surface` | Previous/next component category | same source |
| `1` through `9` | `surface` | Add the matching filtered component | same source, registered imperatively |
| `ArrowUp` / `ArrowDown` | `surface` | Move layer focus | [`EnhancedLayersPanel.tsx`](../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/EnhancedLayersPanel.tsx) |
| `Enter` / `Space` | `surface` | Select focused layer | same source |
| `Delete` / `Backspace` | `surface` | Delete a true multi-selection | same source; enabled only for more than one selected layer |
| `mod+s` | `surface` | Save project | [`Toolbar.tsx`](../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/Toolbar.tsx) |
| `mod+o` | `surface` | Open project list | same source |
| `Escape` | `overlay` | Close Quick Add or builder command palette | [`QuickAddMenu.tsx`](../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/QuickAddMenu.tsx), [`CommandPalette.tsx`](../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/CommandPalette.tsx) |

Delivery warning: `page.tsx` imports most builder siblings through `@wa-aas/ui-kit/apps/creative-app/...`. The current `design_system/base/mirrored-components/apps/creative-app/...` tree does not contain the matching `HotkeyShortcutsDialog` or the source hotkey registrations. These bindings are source-owned but should not be presented as runtime-proven until the mirror is resynced and the route builds.

### CRM

#### Workspace navigation

| Combo | Scope | Action | Source |
| --- | --- | --- | --- |
| `mod+k` | `app` | Open CRM command palette | [`Layout.tsx`](../../../../apps/crm-app/crm_components/Layout.tsx) |
| `g d` | `app` chord | Go to Dashboard | `Layout.tsx` plus [`navigation.ts`](../../../../apps/crm-app/crm_components/navigation.ts) |
| `g c` | `app` chord | Go to Contacts | same sources |
| `g m` | `app` chord | Go to Companies | same sources |
| `g p` | `app` chord | Go to Properties | same sources |
| `mod+b` | `app` | Collapse or expand CRM navigation | `Layout.tsx` passes the binding into [`workspace-app-frame.tsx`](../../../../apps/app-shell-app/platform/app-shell/src/components/workspace-app-frame.tsx) |
| `?` | `app` | Open generated shortcut directory | `ShortcutHelpOverlay` mounted by `Layout.tsx` |
| `Escape` | `overlay` | Close shortcut directory | Enabled only while help is open |

#### CRM editors and overlays

| Surface | Combo(s) | Scope | Action | Source |
| --- | --- | --- | --- | --- |
| Deck editor | `mod+z`, `mod+y`, `mod+shift+z` | `surface` | Undo/redo | [`deck-creation.tsx`](../../../../apps/crm-app/src/features/decks/pages/deck-creation.tsx) |
| Deck editor | `mod+d`, `Delete`, `Backspace`, `Escape` | `surface` | Duplicate, delete, deselect/close | same source |
| Deck editor | Arrow keys, optionally Shift | `surface` | Change slide or nudge selected element | same source |
| Workflow builder | `Escape`, `mod+s`, `mod+z`, `mod+shift+z` | `surface` | Blur/deselect/close, save, undo, redo | [`WorkflowBuilder.tsx`](../../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx) |
| Workflow builder | `mod++`/`mod+=`, `mod+-`, `mod+0` | `surface` | Zoom in/out/to fit | same source |
| Workflow builder | `Delete`, `Backspace` | `surface` | Delete selected step | same source |
| Lead-magnet editor | `mod+z`, `mod+y`, `mod+shift+z` | `surface` | Undo/redo | [`lead-magnet-editor.tsx`](../../../../apps/crm-app/src/features/lead-magnets/pages/lead-magnet-editor.tsx) |
| Lead-magnet editor | `Delete`, `Backspace`, `Escape` | `surface` | Delete block, deselect/close | same source |
| Invoice editor | `Escape` | `overlay` | Close editor | [`InvoiceEditorModal.tsx`](../../../../apps/crm-app/src/features/invoicing/components/InvoiceEditorModal.tsx) |
| Notes composer | `mod+Enter` | Focused textarea | Save note | [`CrmNotesPanel.tsx`](../../../../apps/crm-app/src/features/crm-core/components/CrmNotesPanel.tsx) |

CRM also mounts the shared department chat Escape binding described below.

### Finance

| Combo | Scope | Action | Source |
| --- | --- | --- | --- |
| `mod+k` | `app` | Open or toggle Finance command palette | [`layout.tsx`](../../../../apps/finance-app/src/app/finance_components/layout.tsx) |
| `mod+k` | `overlay` | Close command palette while focus is inside it | Enabled only while palette is open in `layout.tsx` |
| `Escape` | `overlay` | Close command palette | Enabled only while palette is open |
| `?` | `app` | Open generated shortcut directory | `ShortcutHelpOverlay` mounted by `layout.tsx` |
| `Escape` | `overlay` | Close vendor details | [`VendorDetailPanel.tsx`](../../../../apps/finance-app/src/app/finance_components/vendors/VendorDetailPanel.tsx) |
| `Escape` | `overlay` | Close merchant details | [`MerchantDetailPanel.tsx`](../../../../apps/finance-app/src/app/finance_components/MerchantDetailPanel.tsx) |
| `Escape` | `overlay` | Close selected bank-account details | [`useBankAccountLibrary.ts`](../../../../apps/finance-app/src/features/finance/hooks/useBankAccountLibrary.ts) |

Finance also mounts the shared department chat Escape binding described below.

### Project Management

| Combo | Scope | Action | Source |
| --- | --- | --- | --- |
| `mod+k` | `app` | Open or toggle Projects command palette | [`Layout.tsx`](../../../../apps/project-management-app/src/app/project_mangement_components/Layout.tsx) |
| `mod+k` | `overlay` | Close command palette while focus is inside it | Enabled only while palette is open in `Layout.tsx` |
| `Escape` | `overlay` | Close command palette | Enabled only while palette is open |
| `?` | `app` | Open generated shortcut directory | `ShortcutHelpOverlay` mounted by `Layout.tsx` |
| `Escape` | `overlay` | Close Airtable record form or delete confirmation | [`AirtableExplorer.tsx`](../../../../apps/project-management-app/src/app/project_mangement_components/AirtableExplorer.tsx) |

Projects also mounts the shared department chat Escape binding described below.

### Shared department chat

CRM, Customer Success, Finance, Legal, Product, and Project Management mount `DepartmentChatPanel`. When the panel is open it registers:

| Combo | Scope | Action | Source |
| --- | --- | --- | --- |
| `Escape` | `overlay` | Close department chat | [`DepartmentChatPanel.tsx`](../../../../apps/app-shell-app/platform/department-chat/src/DepartmentChatPanel.tsx) |

Because an enabled overlay masks lower scopes, opening department chat temporarily suppresses every app/surface shortcut until the panel closes.

## Contextual keyboard controls

These are focus- or state-scoped controls, not app-wide hotkeys.

| App/surface | Keys | Behavior | Source |
| --- | --- | --- | --- |
| App Shell, CRM, Creative, Customer Success, Finance, Legal, Product, Projects | `Escape`, `Tab`, `Shift+Tab` | Close mobile navigation and cycle focus within the open navigation overlay | [`useMobileNavigationOverlay.ts`](../../../../apps/app-shell-app/platform/app-shell/src/hooks/useMobileNavigationOverlay.ts) and its consumers |
| WA-AAS public site | `Escape` | Close the shared public mobile menu and return focus to its trigger | [`FrontendHeader.tsx`](../../../../apps/app-shell-app/platform/public-ui/src/frontend/FrontendHeader.tsx) consumed through `@wa-aas/public-ui` |
| Chat composers | `Enter`, `Shift+Enter`, `mod+Enter` | Send/newline behavior; `mod+Enter` always sends, with IME guards | [`useMessageComposer.ts`](../../../../apps/chat-app/src/app/hooks/useMessageComposer.ts), [`ProjectInboxChatDock.tsx`](../../../../apps/chat-app/chat_components/ProjectInboxChatDock.tsx), [`WatchChatView.tsx`](../../../../apps/chat-app/chat_components/WatchChatView.tsx) |
| Chat Tech CLI composer | `mod+Enter` | Run command; plain Enter remains a newline | [`TechCliComposer.tsx`](../../../../apps/chat-app/chat_components/TechCliComposer.tsx) |
| Chat suggestion/menu surfaces | Arrows, `Tab`, `Enter`, `Escape`, `Home`, `End` | Navigate/accept suggestions and menu items | `useMessageComposer.ts`, [`ActionDropdown.tsx`](../../../../apps/chat-app/chat_components/ActionDropdown.tsx) |
| Creative builder overlays | Arrow keys, `Enter` | Navigate and choose Quick Add or command-palette results | `QuickAddMenu.tsx`, `CommandPalette.tsx` |
| Product route tablists | Arrow keys, `Home`, `End` | Roving selection/focus across route-backed tabs | [`useRouteTabState.ts`](../../../../apps/product-app/src/app/hooks/useRouteTabState.ts) used by Offer Creation, Offer Management, and Tracking workspaces |
| Project collaboration canvas | `mod+z`, `mod+shift+z`, `mod+y` | Undo/redo while the canvas has focus | [`ProjectCollaborationCanvas.tsx`](../../../../apps/project-management-app/src/app/project_mangement_components/ProjectCollaborationCanvas.tsx) |
| Project collaboration canvas | Arrow keys; Shift changes step from 4px to 12px | Move selected objects or pan when nothing is selected | same source |
| Tech partner chat | `Enter`, `Shift+Enter`, `mod+Enter` | Send/newline behavior with IME guard | [`useChatComposer.ts`](../../../../apps/tech-app/src/hooks/useChatComposer.ts) |
| Tech mobile chat input | `Enter`, `Escape` | Send or hide the mobile keyboard | [`MobileChatInput.tsx`](../../../../apps/tech-app/tech_components/MobileChatInput.tsx) |
| Game capture surface | WASD or arrow keys, held | Continuous directional movement until keyup/blur | [`useHeldDirectionKeys.ts`](../../../../apps/game-app/src/app/game/useHeldDirectionKeys.ts) |
| CRM header "New" menu | `Escape` | Close the create-destination dropdown | [`CrmHeader.tsx`](../../../../apps/crm-app/crm_components/CrmHeader.tsx); found on the 2026-07-24 re-verification pass, see drift ledger item 7 |

## Dormant, mock-only, and planned entries

| Surface | Source state | Do not treat as implemented behavior |
| --- | --- | --- |
| App Shell `KeyboardShortcuts` | [`KeyboardShortcuts.tsx`](../../../../apps/app-shell-app/platform/workspace-ui/src/KeyboardShortcuts.tsx) declares `?`, Escape, and `g d/c/p/s`; the only `ProgressiveFeatures` consumer passes `enableKeyboardShortcuts={false}` | The shortcuts are dormant and no root help overlay replaces them |
| App Shell `FullLibrary` | Legacy `mod+k`/Escape listener remains, but `ComponentShowcase` has no current route consumer | Mount/runtime not proven |
| App Shell Short Key Controller | `/sandbox/tools/short-key` captures a combination during recording and displays five seeded sample automations | Samples are not registered; “execute” logs/toasts instead of running the script |
| Desktop media organizer | The current Electron main/renderer source contains no accelerator, global shortcut, registry binding, or keyboard handler | The Phase 2 checklist still plans select-all, search, rename, move, inspector, undo, settings, and import/scan shortcuts |
| Public front-end compatibility app | `apps/front-end/src/app` contains a simple compatibility renderer with no keyboard handler | Do not inherit the canonical WA-AAS site's shared-header Escape behavior into this app |
| Mobile companion | No keyboard handler or registry binding found under the catalog path | No implemented hotkeys |

## Current conflict and drift ledger

1. **`mod+k` is intentionally scope-dependent, not globally uniform.** Shell search loses to app palettes; Chat conversation focus and Creative Quick Add use `surface` scope and beat their app-level `mod+k` registrations.
2. **Shell shortcut help has regressed.** The July 5 checklist says the shell mounts `ShortcutHelpOverlay` and retired `KeyboardShortcuts`; current source instead keeps the disabled progressive component and has no shell help mount.
3. **App Shell Workflow Builder scope violates the documented contract.** `mod+s`, undo, and redo are registered at `app` scope, while the ADR/README require editor-only `surface` scope for `mod+s`.
4. **Creative source and delivery mirror are split.** Source declares the landing-builder bindings and imports a generated directory dialog, but the UI-kit mirror consumed by the route is not synchronized.
5. **Legacy listeners remain.** `scripts/repo/check-hotkeys.mjs` still allowlists 11 raw-listener files for shell/public header, shortcut recorders, menu navigation, focus hooks, and Tech utilities. The ratchet passes because these entries are explicit; passing does not mean the legacy list is empty.
6. **Help coverage is uneven.** Chat, CRM, Finance, and Projects mount `ShortcutHelpOverlay`; Creative has a builder directory; App Shell, Customer Success, Legal, Product, Tech, Game, public, mobile, and desktop surfaces do not expose an app-wide directory.
7. **Raw-listener ratchet has regressed since original authoring (found on 2026-07-24 re-verification).** `bun --no-install scripts/repo/check-hotkeys.mjs` now exits non-zero with two files carrying raw `addEventListener("keydown", ...)` calls that are on neither the `EXEMPT` nor `LEGACY` allowlist in the script:
   - [`CrmHeader.tsx`](../../../../apps/crm-app/crm_components/CrmHeader.tsx) — the `CrmHeaderNewMenu` dropdown closes on `Escape` via a `document.addEventListener("keydown", handleKey)` local effect. This is new contextual behavior not previously captured in this index's CRM section.
   - [`ProjectCollaborationCanvas.tsx`](../../../../apps/project-management-app/src/app/project_mangement_components/ProjectCollaborationCanvas.tsx) — the arrow-key pan/nudge behavior already documented in the Contextual keyboard controls table (`ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`, Shift steps 4px→12px) is wired through `canvas.addEventListener("keydown", handleKeyDown)` on the canvas element rather than the `@wa-aas/hotkeys` registry or an allowlisted legacy entry. The documented *behavior* was already accurate; only the ratchet-compliance status was stale.

   Neither file is a live/browser proof gap — this is a static-source drift finding only. Fixing the ratchet (registry migration or a deliberate `EXEMPT`/`LEGACY` allowlist addition) is scoped to the keyboard-shortcuts-unification checklist, not this index.

## Verification

| Check | Result |
| --- | --- |
| Catalog reconciliation | 16 `type: app` records → 15 logical surfaces after CRM alias dedupe |
| Dedicated registry consumers | App Shell, Chat, Creative, CRM, Finance, Projects |
| Raw-listener ratchet | `bun --no-install scripts/repo/check-hotkeys.mjs` → FAILED as of 2026-07-24 (see drift ledger item 7); passed `check:hotkeys OK` at original 2026-07-16/17 authoring |
| Shared registry design | One capture-phase window dispatcher; scope, editable-target, IME, chord, and single-key-disable logic inspected |
| No-shortcut surfaces | Public compatibility front end, mobile companion, and desktop source scanned with no matching implemented bindings |
| Runtime keystroke proof | Not run; this index must not be used as live/browser/Electron proof |
