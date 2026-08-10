---
status: active
source-report: .agents/reports/frontend-and-design/COMPONENT_INVENTORY_2026-06-18.md
source-basename: COMPONENT_INVENTORY_2026-06-18.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/COMPONENT_INVENTORY_2026_06_18_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# COMPONENT_INVENTORY_2026_06_18 — execution checklist

Source report: `COMPONENT_INVENTORY_2026-06-18.md` (`.agents/reports/frontend-and-design/COMPONENT_INVENTORY_2026-06-18.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Component Inventory — Apps + Design System — sections: TL;DR; Part 1 — Design System; Part 2 — Apps; Part 3 — Findings.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/COMPONENT_INVENTORY_2026-06-18.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — TL;DR

- [ ] Assess & close: **~8,200 component files** live under `apps/**`, but the vast majority are **pass-through re-exports** of the design system (each subapp/template ships its own `ui/` folder that just `export * from "@wa-aas/ui-kit/primitives"`) or Figma-generated `imports/`. Hand-authored, meaningful components number in the low thousands.
- [ ] Assess & close: The design system is a **layered, governed kit**: `design_system/base` (tokens + catalog only) → `@wa-aas/ui-kit` (60 primitives + 19 app-shell components + ~214 host-dependent features) → `@wa-aas/ui` (subpath re-export mirror apps actually import).
- [ ] Assess & close: **Adoption is excellent**: no app re-implements core primitives (Button/Card/Dialog). All authenticated apps import from `@wa-aas/ui-kit` / `@wa-aas/ui`. `front-end` is the only intentional non-consumer (public marketing layer).
- [ ] Assess & close: **Main cleanup signals**: CRM `crm_components/` is duplicated at root and under `src/app/`; sandbox/template apps proliferate duplicated `ui/` boilerplate; `app-shell-app` keeps a local `platform/ui` mirror alongside `ui-kit`.

### Phase 3 — Part 1 — Design System

- [ ] Assess & close: **Token sources** (DTCG JSON in `tokens/JSON/`): `core` (durations/easing/springs/motion), `colors`, `brand-palette`, `semantic`, `component`.
- [ ] Assess & close: **Generated CSS** (`tokens/CSS/`): primitives, semantic light/dark themes, foundations (fonts/vars), component overrides, global (animations/reset), utilities (flex/grid/layout/visibility), integrations (tailwind bridge), Figma-generated.
- [ ] Assess & close: **Entry points**: `style.css` (full), `tokens.css` (subset).
- [ ] Assess & close: **`library-catalog.json`** — governed intake catalog with promotion states (`reference-only` → `approved-candidate` → `installed-adapter` → `deprecated`). Installed adapters include **Radix UI** (24 packages), CVA/clsx/tailwind-merge, cmdk, Motion, Recharts, TanStack Table/Virtual, Floating UI, SVGR. Approved candidates: Visx, Lottie, Rive, React Aria, dnd-kit. Policy: no direct app imports; design-system-adapter-only; heavy libs (animation/editor/media/chart/dnd) lazy.

### Phase 4 — Part 2 — Apps

- [ ] Assess & close: **`shell_components` (77)** — the primitive source mirrored into ui-kit: button, input, form, card, sidebar, dialog, table, chart, calendar, date-picker… plus theme tooling (ThemeConfiguration, ColorPalette, TypographySystem) and workspace loaders.
- [ ] Assess & close: **`platform/workspace-ui` (115)** — workspace shell: Header/Footer/Sidebar, ErrorBoundary, PerformanceMonitor, NotificationDrawer, DataTableWithPagination, VirtualList, ~14 entity modals, KPI/dashboard cards, live presence/cursors, onboarding/offboarding.
- [ ] Assess & close: **`platform/app-shell/components` (15)** — framework: workspace-app-frame, route-loading-*, stable-loading-fallback, command palette, sidebar, loader bar.

### Phase 5 — Part 3 — Findings

- [ ] Assess & close: **Strong DS compliance.** No rogue primitive re-implementations across any app — Button/Card/Dialog always come from the kit. Adoption is consistent (ui-kit or the `@wa-aas/ui` mirror).
- [ ] Assess & close: **Count inflation from pass-throughs.** game-app/tech-app/chat-app/customer-success counts are dominated by generated `ui/` re-export folders and Figma `imports/`, not authored UI. The hand-authored surface is far smaller.
- [ ] Assess & close: **Duplication to resolve:**
- [ ] Assess & close: `crm-app`: `crm_components/` exists at both root and `src/app/` (28 files each) — looks like an unfinished move.
- [ ] Assess & close: Sandbox/template apps (tech, chat, game) each carry a full duplicated `ui/` base — candidate for a shared template base.
- [ ] Assess & close: `app-shell-app/platform/ui` (77) mirrors `shell_components` (77) — intentional distribution layer, but worth confirming the mirror stays generated, not hand-edited.
- [ ] Assess & close: **customer-success-app is two things**: a thin shell app + 6 standalone marketing sites under `Active/*`. The marketing sites are the bulk of its file count and are largely independent of the shell DS. (See memory: standalone-sites-broken-css-import.)
- [ ] Assess & close: **Heaviest authored UI**: creative-app (landing-page builder) and app-shell-app (workspace infra) are where the real component complexity lives.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/COMPONENT_INVENTORY_2026-06-18.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
