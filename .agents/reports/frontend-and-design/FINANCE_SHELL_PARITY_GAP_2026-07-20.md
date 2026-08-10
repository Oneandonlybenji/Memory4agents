# Finance shell parity gap — what finance's sidebar/header/page-templates have that other apps don't

Audit date: 2026-07-20. Read-only survey; no code changed.

## Headline

Finance is **bespoke** (`apps/finance-app/src/app/finance_components/layout.tsx`, 780 lines).
Most of what it does is **already supported by the shared `WorkspaceAppFrame`**
(`apps/app-shell-app/platform/app-shell/src/components/workspace-app-frame.tsx`) — the
other apps use that frame but leave the capabilities unused. CRM
(`apps/crm-app/crm_components/Layout.tsx:430-491`) is the proof: it wires nearly all of them.

So the fix is mostly **passing props**, not porting finance's layout.

## Per-app state

| App | Layout | Grouped/collapsible nav | Persisted collapse | Header actions | Cmd palette (⌘K) | Notifications | Page kit |
|---|---|---|---|---|---|---|---|
| finance | bespoke | ✅ 8 groups, accordion | ❌ (responsive only) | ✅ theme + search + date-range | ✅ | ✅ | ✅ `FinancePageKit` |
| crm | shared frame | ✅ `navSections` | ✅ `collapseStorageKey` | ✅ `renderHeader` | ✅ | — | ✅ `CrmPageKit` |
| projects | bespoke | — | — | ✅ `ProjectsHeader` | ✅ | — | ❌ |
| creative | bespoke | — | — | ✅ `TopBar` | ❌ | ❌ | ❌ |
| tech | shared frame | ❌ flat | ❌ | ⚠️ theme toggle only | ❌ | ❌ | ❌ |
| legal | shared frame | ❌ flat | ❌ | ❌ (floating root toggle) | ❌ | ❌ | ❌ |
| product | shared frame | ❌ flat | ❌ | ❌ (floating root toggle) | ❌ | ❌ | ❌ |
| customer-success | shared frame | ❌ flat | ❌ | ❌ (floating root toggle) | ❌ | ❌ | ❌ |
| game | bespoke | — | — | `GameHeader` | ❌ | ❌ | ❌ |

Not a gap: `GlobalSearchPalette` is mounted in finance, crm, legal, product, success, tech, projects.
`DepartmentChatPanel` is mounted in all 8 department apps. `ShortcutHelpOverlay` is mounted by finance.

## Tier 1 — already supported by the shared frame, just unused

`WorkspaceAppFrameProps` exposes these; **legal / product / customer-success pass none of them,
tech passes only `headerActions`**:

- `navSections` + `sectionAccordion` — grouped, collapsible sidebar sections
  (frame: `workspace-app-frame.tsx:79-81`; finance equivalent: `finance-navigation.ts:158-222`,
  8 groups — Overview / Cash & Treasury / Accounting / Working Capital / Planning / Reporting /
  Payments / Tax; auto-opens the group containing the active route, `layout.tsx:295-306`)
- `collapseStorageKey` — persists collapsed state to localStorage + auto-expands at `desktopLarge`
  (`workspace-app-frame.tsx:110`, `183-199`). Only CRM uses it.
- `footerNavItems` — sidebar footer block (`:92`). Only CRM uses it.
- `headerActions` / `renderHeader` — header right-rail slot (`:83-84`). Only tech + CRM use it.
- `collapseHotkey` — ⌘B collapse (`:97`, `167-176`). Nobody passes it.

Grep confirms: `navSections=` / `sectionAccordion=` / `collapseStorageKey=` / `footerNavItems=`
appear in no app except CRM; `headerActions=` only in `apps/tech-app/src/app/App.tsx:503`.

## Tier 2 — genuinely missing shared infrastructure

1. **Command palette.** Finance (`finance_components/command-palette.tsx`, lazy-loaded,
   ⌘K + Escape via `useHotkey`), CRM, and projects each have their **own** implementation.
   legal / product / success / tech / creative / game have none. There is no shared palette
   primitive — three parallel forks exist.
2. **Page-template kit — depth, not existence.** CORRECTED 2026-07-20: most apps *do* have one,
   they just vary wildly in depth. CRM `CrmPageKit` 24 exports (49 consumers) > creative
   `CreativePageKit` 13 > finance `FinancePageKit` 9 > legal `LegalPageFrame` 6 >
   customer-success `SuccessPageFrame` 1 (monolithic) > product `ProductPageFrame` (thin;
   the `product_components/` copy is a 1-line stub). **project-management, tech, chat and game
   have none** and hand-roll every page. The real gap is that there is no *shared* kit — six
   parallel forks — and no tab bar / action bar / skeleton family outside CRM.
3. **Header notifications panel.** Finance-only (`FinanceHeader.tsx:205-272`) — bell + alert
   list + severity icons + critical count.
4. **Header status/freshness badge.** Finance-only (`FinanceHeader.tsx:128-160`) — snapshot
   date/age with live/stale/offline dot.
5. **Sidebar workspace identity card.** Finance renders workspace name + status
   (`layout.tsx:646-662`); the shared frame has `workspaceName`/`workspaceStatusLabel` but its
   header status span is `hidden` (`workspace-app-frame.tsx:284-295`).
6. **Header theme toggle placement.** Finance/projects/creative/tech put it in the header.
   legal / product / success render a **floating root-level** toggle
   (e.g. `apps/legal-app/src/app/App.tsx:88`) instead — inconsistent placement, not absent.
7. **Route-visibility filtering of nav.** Finance filters nav items by permission session
   (`route-visibility.ts` → `filterAvailableFinanceRoutes`, `layout.tsx:81-89`). No other app does.
8. **Per-navigation observability + short-term memory.** Finance reports
   `navigation.viewed` / `workspace.bootstrapped` / `mode.changed` with rich runtime metadata
   (`layout.tsx:361-478`). legal/product/success report only a bare pathname.

## Where finance is itself behind (CRM leads)

The premise that finance is the high-water mark only half-holds — **CRM has the richest shell.**
Finance's bespoke layout lacks: persisted sidebar collapse (media-query only, no localStorage),
the ⌘B collapse hotkey, a footer nav block, an account/workspace switcher, nav-item badges,
route preload on hover, and a mobile bottom nav — all of which CRM has. project-management is
the only app with sidebar favourites/pinning and in-sidebar search.

## Tier 3 — bespoke divergence

finance, projects, creative, game each hand-roll their own shell. The direction of travel that
already worked is **CRM's**: move onto `WorkspaceAppFrame` and pass `navSections` /
`renderHeader` / `collapseStorageKey`, rather than cloning finance's bespoke layout N times.

## Suggested sequencing

1. ~~Wire `navSections` + `collapseStorageKey` + `headerActions` for legal / product /
   customer-success / tech~~ — **DONE 2026-07-20**, see
   `.agents/Scrolls/checklists/workspace-frame-capability-adoption-checklist-2026-07-20.md`.
2. Promote a shared command palette (finance/crm/projects converge on one).
3. Promote a shared `PageKit` (page / header / actions / grid / filter-bar / kpi-grid) into
   `@wa-aas/ui-kit`, generalized from `FinancePageKit` + `CrmPageKit`.
4. Add optional header slots (status badge, notifications) to the shared frame.
5. Consider migrating projects/creative onto the shared frame.
