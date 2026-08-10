# Design-System Component Inventory — In vs. Outside the Design System

**Date:** 2026-06-19
**Generated from:** repo's own component-audit generators (see Refresh commands below), not hand-counting.

## TL;DR

- **569** first-party reusable UI components across 11 app surfaces.
- **402 are design-system-backed (71%)** — `159 consumed` (import a DS package) + `243 promoted` (a copy already exists in the `@wa-aas/ui-kit` mirror).
- **167 are hand-rolled (29%)** — local components with **no design-system backing**. These are the "outside the design system" set / promotion backlog.
- Separately: **664 app surfaces** (pages/routes/framework files) — destinations, not DS candidates.

> Note: CRM, Customer Success, Game, Project Management, and Tech report 0 because they consume the design system through re-export barrels/bridges (compat shims, excluded by the classifier), not because they have no UI.

---

## What "the design system" is in this repo

The authoritative docs (the markdowns that describe components + the design system):

| Doc | Path | What it says |
| --- | --- | --- |
| Design System Base | `design_system/base/README.md` | `@wa-aas/design-system-base` = CSS/token foundation. React components are owned by `@wa-aas/ui` (`libraries/platform/ui`), backed by `apps/app-shell-app/shell_components`. |
| ui-kit package | `design_system/base/mirrored-components/README.md` | `@wa-aas/ui-kit` = generated consumable package. Canonical source authored in `apps/app-shell-app/shell_components/`; `generate-kit.mjs` mirrors it. Reusable primitives on root, host-coupled features on `/features`. |
| Component coverage | `libraries/platform/ui/COMPONENT_COVERAGE.md` + `component-coverage.json` | Coverage manifest (stories, a11y, visual themes) for the shared UI package. |
| App component checklists | `design_system/APP_COMPONENT_CHECKLISTS.md` (+ `design_system/checklists/app-components/*.md`) | Per-app component & UI source inventory. |
| Duplicate report | `design_system/APP_COMPONENT_DUPLICATES.md` | Exact/near-duplicate components across apps. |
| Overlap & gap audit | `design_system/base/COMPONENT_OVERLAP_AND_GAP_GOAL_AUDIT.md` | Overlap goals vs. gaps. |
| **Mirror matrix** | `.agents/reports/frontend-and-design/COMPONENT_MIRROR_MATRIX.md` | **The in/out classification this report summarizes.** |

**Boundary classes** used by the matrix:
- **consumed** — component imports a shared DS package → already pulling from the design system.
- **promoted** — component path already exists in the `@wa-aas/ui-kit` mirror → in the DS *supply* (app still keeps a local copy).
- **handrolled** — neither → **local component, not in the design system** (promotion candidate).

---

## INSIDE the design system (the catalog / supply)

**Canonical primitive source — `apps/app-shell-app/shell_components/` (79 `.tsx`):**
accordion, alert, alert-dialog, aspect-ratio, asset-slots, avatar, badge, breadcrumb, button, calendar, card, carousel, chart, checkbox, collapsible, command, context-menu, custom-modal, date-picker, dialog, drawer, dropdown-menu, form, hover-card, input, input-otp, label, menubar, modal, motion, navigation-menu, pagination, popover, progress, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, sonner, spinner, switch, table, tabs, textarea, toggle, toggle-group, tooltip — plus app-shell chrome (AccountSwitcher, ComponentShowcase, FullLibrary, IconLibrary, AvatarLibrary, ColorPalette, SpacingSystem, TypographySystem, ThemeSettings/Configuration, ViewportsGuide, AccessibilityGuide, WorkspaceWelcomeCard, lazy-chart, mini-area-chart, mini-donut, workspace-loader-bar, workspace-loading-card, workspace-shell-loading, …).

**Packaged for consumption — `@wa-aas/ui-kit` (`design_system/base/mirrored-components/`):**
- Root barrel (`index.ts`): reusable tier — flat primitives + namespaced app-shell components.
- Features barrel (`features.ts`): **219 exports** — host-coupled feature components (chat, CRM, creative, tech).
- Mirror canonical anchor: **365** `.ts/.tsx` paths.

**Platform UI packages** also counted as DS supply: `@wa-aas/ui` (`libraries/platform/ui`), `@wa-aas/app-shell`, `@wa-aas/workspace-ui`, `@wa-aas/public-ui`.

---

## OUTSIDE the design system (hand-rolled, 167 total)

Per-app adoption (reusable components only):

| App | Components | consumed | promoted | **handrolled (outside)** | DS-backed % | App surfaces |
| --- | --- | --- | --- | --- | --- | --- |
| Creative (`creative-app`) | 197 | 61 | 66 | **70** | 64% | 57 |
| Chat (`chat-app`) | 88 | 19 | 24 | **45** | 49% | 23 |
| Product (`product-app`) | 53 | 23 | 0 | **30** | 43% | 64 |
| App Shell (`app-shell-app`) | 201 | 35 | 153 | **13** | 94% | 476 |
| Finance (`finance-app`) | 24 | 16 | 0 | **8** | 67% | 32 |
| Legal (`legal-app`) | 6 | 5 | 0 | **1** | 83% | 12 |
| CRM / Customer Success / Game / Project Mgmt / Tech | 0 | 0 | 0 | 0 | — | 0 (consume via bridge shims) |
| **All apps** | **569** | **159** | **243** | **167** | **71%** | **664** |

The full per-file list of every hand-rolled (outside-DS) component is in
`.agents/reports/frontend-and-design/COMPONENT_MIRROR_MATRIX.md` (§ "Per-app handrolled components"). Highlights:

- **Creative (70)** — biggest backlog: `audience-builder/*` (AttributePickers, EstimatePanel, VennDiagram, OverlapAnalysisPanel…), `campaign-detail/*`, `creative_components/*` (CreativeCardGrid, CreativeListTable, CreativePreview…), `wizard-steps/*`, plus Figma-plugin `ImageWithFallback` copies.
- **Chat (45)** — almost the entire `chat_components/*` tree (ChatArea, MessageBubble, InboxPanel, ContactInfoPanel, EmojiPicker, SlideOutPanel, Skeletons…).
- **Product (30)** — `offer-management/*` managers (BrandsManager, ProductsManager, CampaignManager, ContentCalendar, Calendar* views…) and `tracking-app/*` (metric-card, page-header, sidebar).
- **App Shell (13)** — mostly sandbox/onboarding contexts (AblyContext, ThemeContext, MicroApp* kit) — local by design.
- **Finance (8)** — date-range + workspace context/toast bridges.
- **Legal (1)** — `legal-toast.tsx`.

---

## Caveats

1. **Import-based classifier** — a thin app wrapper that delegates to a DS-backed local component still reads as `handrolled`; it can't see transitive backing.
2. **Bridge apps show 0** — CRM/Customer Success/Game/Project Mgmt/Tech re-export from a real root via barrels (excluded as compat shims), so their UI isn't double-counted, not absent.
3. **Excluded trees** — `sandbox-apps/`, `templates/`, `roadmap/`, `game/game/`, `desktop/`, email templates, `app-shell-app/platform/` compat copies, and `node_modules`/build dirs.
4. The matrix classifies by DS backing, **not cross-app duplication**. The highest-value next step is clustering hand-rolled components by name/shape across apps (a Modal/Card/DataTable reimplemented in several apps) to rank promotion targets — see `APP_COMPONENT_DUPLICATES.md`.

## Refresh commands

```bash
node design_system/scripts/generate-app-component-mirror-matrix.mjs   # the in/out matrix
node design_system/scripts/generate-app-component-checklists.mjs       # per-app inventory
node design_system/scripts/generate-app-component-duplicates.mjs       # cross-app duplicates
node design_system/base/mirrored-components/tooling/check-drift.mjs --strict  # ORPHAN/GAP vs ui-kit mirror
```
