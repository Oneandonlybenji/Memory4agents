# Component Inventory — Apps + Design System

> Generated 2026-06-18. Snapshot of React components across `apps/**` and the design-system surfaces.
> Counts are `.tsx` files excluding `node_modules`, `*.test.tsx`, `*.stories.tsx`. "Components" here = component files, not exported symbols.

## TL;DR

- **~8,200 component files** live under `apps/**`, but the vast majority are **pass-through re-exports** of the design system (each subapp/template ships its own `ui/` folder that just `export * from "@wa-aas/ui-kit/primitives"`) or Figma-generated `imports/`. Hand-authored, meaningful components number in the low thousands.
- The design system is a **layered, governed kit**: `design_system/base` (tokens + catalog only) → `@wa-aas/ui-kit` (60 primitives + 19 app-shell components + ~214 host-dependent features) → `@wa-aas/ui` (subpath re-export mirror apps actually import).
- **Adoption is excellent**: no app re-implements core primitives (Button/Card/Dialog). All authenticated apps import from `@wa-aas/ui-kit` / `@wa-aas/ui`. `front-end` is the only intentional non-consumer (public marketing layer).
- **Main cleanup signals**: CRM `crm_components/` is duplicated at root and under `src/app/`; sandbox/template apps proliferate duplicated `ui/` boilerplate; `app-shell-app` keeps a local `platform/ui` mirror alongside `ui-kit`.

---

## Part 1 — Design System

### 1a. `design_system/base` — tokens & catalog only (`@wa-aas/design-system-base`)
Token / catalog / documentation surface. **No runtime component code** — ships CSS only.

- **Token sources** (DTCG JSON in `tokens/JSON/`): `core` (durations/easing/springs/motion), `colors`, `brand-palette`, `semantic`, `component`.
- **Generated CSS** (`tokens/CSS/`): primitives, semantic light/dark themes, foundations (fonts/vars), component overrides, global (animations/reset), utilities (flex/grid/layout/visibility), integrations (tailwind bridge), Figma-generated.
- **Entry points**: `style.css` (full), `tokens.css` (subset).
- **`library-catalog.json`** — governed intake catalog with promotion states (`reference-only` → `approved-candidate` → `installed-adapter` → `deprecated`). Installed adapters include **Radix UI** (24 packages), CVA/clsx/tailwind-merge, cmdk, Motion, Recharts, TanStack Table/Virtual, Floating UI, SVGR. Approved candidates: Visx, Lottie, Rive, React Aria, dnd-kit. Policy: no direct app imports; design-system-adapter-only; heavy libs (animation/editor/media/chart/dnd) lazy.

### 1b. `@wa-aas/ui-kit` (`design_system/base/mirrored-components`) — canonical kit
Auto-generated index (`tooling/generate-kit.mjs`). Three tiers:

**Reusable primitives — 60 flat exports** (`shell_components/index`, safe to import anywhere):
Accordion, AlertDialog, AspectRatio, AssetSlots, Avatar, Badge, Breadcrumb, Button, Calendar, Card, Carousel, Chart, Checkbox, Collapsible, Command, ContextMenu, DatePicker, Dialog, Drawer, DropdownMenu, HoverCard, ImageTooltips, ImageWithFallback, Input, InputOtp, Label, LaunchpadBrand, Menubar, MiniAreaChart, MiniDonut, Modal, Motion, NavigationMenu, Pagination, Popover, Progress, RadioGroup, Select, Separator, Sheet, Sidebar, Skeleton, Slider, Spinner, Switch, Table, Tabs, Textarea, Toggle, ToggleGroup, Tooltip, … (form/resizable/scroll-area/sonner/use-mobile utilities).

**App-shell reusable — 19 namespaced exports**: `AppShellWorkspaceSidebar`, `AppShellWorkspaceCommandPalette`, `AppShellWorkspaceAppFrame`, `AppShellWorkspaceLoaderBar`, `AppShellWorkspaceLoadingCard`, `AppShellWorkspaceFrameVariants`, `AppShellRoute*` (loading state/config/panels/data/support/types — 7), `AppShellStableLoadingFallback`, `AppShellAppShellTooltip`, …

**Host-dependent feature tier — ~214 exports** behind `@wa-aas/ui-kit/features` (need build-time host aliases). Grouped by domain: app-shell routes/auth (~50), backend admin (~15), checkout payment panels (6), game/VR controllers (9), frontend/CMS (6), chat voice + CRM panels (~15), creative landing-page builder + sales/marketing (~80), CRM workflow/calendar (~15).

**Consumption:**
```ts
import { Button, Card } from '@wa-aas/ui-kit';              // primitives (flat)
import { AppShellWorkspaceSidebar } from '@wa-aas/ui-kit';  // app-shell (namespaced)
import { BuilderCanvas } from '@wa-aas/ui-kit/features';     // host-dependent
```

### 1c. `@wa-aas/ui` (`apps/app-shell-app/platform/ui`) — distribution mirror
Re-export surface apps consume. `src` symlinks to `../../shell_components`. **60 subpath exports** mirroring primitives 1:1 (`@wa-aas/ui/button`, `@wa-aas/ui/dialog`, …) plus `@wa-aas/ui/tokens.css`. Optional lazy motion peer deps (gsap, lottie-web, rive, react-spring, auto-animate, lenis, anime, use-gesture). Contract tests verify every export resolves.

**Layer order:** token JSON → generated CSS → Radix+utility primitives → motion adapters → app-shell reusable wrappers → feature tier (alias-gated) → `@wa-aas/ui` mirror.

---

## Part 2 — Apps

| App | Component files | Main component homes | DS consumption | Notes |
|---|---:|---|---|---|
| **app-shell-app** | 2,087 | `shell_components` (77), `platform/workspace-ui` (115), `platform/ui` (77 mirror), `platform/app-shell/components` (15), `shell_pages` (86), `platform/public-ui` (40) | ui-kit + sharedTheme; **self-hosts** primitive mirror | The hub. Hosts the kit + workspace infra + public/marketing pages. |
| **customer-success-app** | 1,620 | `src/app/customer_succes_components` (~27 main) + **6 standalone marketing sites** under `Active/*` (~1,580) | `@wa-aas/ui` (28 files) in main app | Bulk is standalone Next sites (leadcarvan, wa-aas, bookwithbenji, yourhvacinfo, yoursolarinfo, oneandonlybenji) — separate from shell. |
| **creative-app** | 1,495 | 17 feature modules under `src/app/features/*`, `creative_components` (51 shared) | `@wa-aas/ui` (229 imports — heaviest) | Landing-page-builder dominates (42 cmpts: Canvas, ElementRenderer, DesignTokensPanel, LayersPanel…). Sales (21), marketing-content (14), roadmap (11). |
| **game-app** | 1,385 | per-game `src/components` (~206 hand-authored), `ui/` pass-throughs (~1,106), Figma `imports/` (73) | ui-kit primitives via pass-through | 4 core games + many interactive experiences. Only 2 custom UI prims (tarot mystic/ornate buttons). |
| **chat-app** | 589 | `chat_components` (59+4), `chat_pages` (14), `src/features/crm` (27); ~462 in mobile-device sandbox apps | ui-kit primitives, direct imports | Main app 127 hand-authored. CRM entity cards/drawers + AI voice module. |
| **tech-app** | 486 | `tech_components` (39), `src/app`/`contexts` (~10); ~432 in sandbox data-viz apps | ui-kit (201 imports) | Feature tabs + data tables. ~8 data-viz sandbox templates each ship 46 dup'd `ui/`. |
| **crm-app** | 198 | `crm_components` (28) **+ duplicated** `src/app/crm_components` (28), `src/features/*` (113 across 13 areas) | ui-kit (109 imports) | Best feature separation (Growth, Documents, People, Research, Decks…). **Root/src duplication.** |
| **product-app** | 120 | `product_pages` (34), `product_components/offer-management` (21), offer-creation (14), tracking (4) | ui-kit + app-shell frame; no local prims | Clean feature-module consumer. |
| **project-management-app** | 83 | `project_mangement_components` (38), `projects_pages` (23), workflows (7), operations (5) | ui-kit + `@wa-aas/ui/dialog` + content/contracts | View abstractions: Board/Calendar/List/Table/Timeline + realtime context. |
| **finance-app** | 73 | `finance_components` (21), `finance_pages` (10), sandbox-finance (19) | ui-kit (245 imports — high density) | Modal-heavy (BankAccount/Bill/Card/Expense/Income/Invoice). |
| **legal-app** | 19 | `legal_components` (3), `src/features/legal/pages` (6), `src/app` (7) | ui-kit (49 imports) | Smallest production app, focused. |
| **front-end** | 4 | `src/app` (layout, page, catch-all, PublicRoute) | **None (intentional)** | Pure public marketing/routing layer; custom CSS. |

### Highlighted app-shell-app component areas
- **`shell_components` (77)** — the primitive source mirrored into ui-kit: button, input, form, card, sidebar, dialog, table, chart, calendar, date-picker… plus theme tooling (ThemeConfiguration, ColorPalette, TypographySystem) and workspace loaders.
- **`platform/workspace-ui` (115)** — workspace shell: Header/Footer/Sidebar, ErrorBoundary, PerformanceMonitor, NotificationDrawer, DataTableWithPagination, VirtualList, ~14 entity modals, KPI/dashboard cards, live presence/cursors, onboarding/offboarding.
- **`platform/app-shell/components` (15)** — framework: workspace-app-frame, route-loading-*, stable-loading-fallback, command palette, sidebar, loader bar.

---

## Part 3 — Findings

1. **Strong DS compliance.** No rogue primitive re-implementations across any app — Button/Card/Dialog always come from the kit. Adoption is consistent (ui-kit or the `@wa-aas/ui` mirror).
2. **Count inflation from pass-throughs.** game-app/tech-app/chat-app/customer-success counts are dominated by generated `ui/` re-export folders and Figma `imports/`, not authored UI. The hand-authored surface is far smaller.
3. **Duplication to resolve:**
   - `crm-app`: `crm_components/` exists at both root and `src/app/` (28 files each) — looks like an unfinished move.
   - Sandbox/template apps (tech, chat, game) each carry a full duplicated `ui/` base — candidate for a shared template base.
   - `app-shell-app/platform/ui` (77) mirrors `shell_components` (77) — intentional distribution layer, but worth confirming the mirror stays generated, not hand-edited.
4. **customer-success-app is two things**: a thin shell app + 6 standalone marketing sites under `Active/*`. The marketing sites are the bulk of its file count and are largely independent of the shell DS. (See memory: standalone-sites-broken-css-import.)
5. **Heaviest authored UI**: creative-app (landing-page builder) and app-shell-app (workspace infra) are where the real component complexity lives.

---

*Method: 5 parallel read-only sweeps over `design_system/**` and `apps/**`. Per-app key-component lists are representative (top ~10–40 by area), not exhaustive enumerations.*
